"""Sequential, process-isolated experimental stages; never kills user applications.

Usage: python scripts/experimental_runner.py experiments/cinematic-v1/stages.json
Commands are argument arrays, never shell strings. GPU memory is total device usage,
including desktop applications; sampling can miss brief peaks. CPU fallbacks must be
explicit, and run only after a recognized CUDA/OOM failure or insufficient headroom.
"""
from __future__ import annotations
import argparse
import json
import os
from pathlib import Path
import subprocess
import time
from datetime import datetime, timezone
try:
    import psutil
except ImportError:
    psutil = None

ROOT = Path(__file__).resolve().parent.parent


def gpu_memory():
    result = subprocess.run(['nvidia-smi', '--query-gpu=memory.used,memory.total',
                             '--format=csv,noheader,nounits', '--id=0'],
                            capture_output=True, text=True, timeout=10)
    if result.returncode:
        raise RuntimeError(result.stderr.strip())
    used, total = map(int, result.stdout.strip().split(','))
    return {'used_mib': used, 'total_mib': total, 'free_mib': total-used}


def stop_owned_worker(process):
    """Windows venv launchers spawn Python children; stop only this owned tree."""
    if psutil is None:
        process.terminate()
        process.wait(timeout=15)
        return
    try:
        root = psutil.Process(process.pid)
        owned = [*root.children(recursive=True), root]
    except psutil.NoSuchProcess:
        return
    for item in reversed(owned):
        try: item.terminate()
        except psutil.NoSuchProcess: pass
    _, alive = psutil.wait_procs(owned, timeout=10)
    for item in alive:
        try: item.kill()
        except psutil.NoSuchProcess: pass


def execute(command, log, timeout, cwd=None, memory_reserve_mib=768):
    started = time.perf_counter()
    samples = []
    ram_samples = []
    timed_out = False
    memory_guard = False
    with log.open('w', encoding='utf-8') as output:
        process = subprocess.Popen(command, cwd=cwd or ROOT, stdout=output,
                                   stderr=subprocess.STDOUT, shell=False)
        try:
            while process.poll() is None:
                if psutil is not None:
                    try:
                        worker = psutil.Process(process.pid)
                        ram_samples.append(sum(p.memory_info().rss for p in
                            [worker, *worker.children(recursive=True)] if p.is_running()))
                    except psutil.Error:
                        pass
                    if psutil.virtual_memory().available/1048576 < memory_reserve_mib:
                        memory_guard = True
                        output.write('\nCUDA/OOM resource guard: system RAM reserve exhausted.\n')
                        output.flush()
                        stop_owned_worker(process)
                        break
                try:
                    samples.append(gpu_memory()['used_mib'])
                except (RuntimeError, OSError, subprocess.TimeoutExpired):
                    pass
                if time.perf_counter()-started > timeout:
                    timed_out = True
                    stop_owned_worker(process)
                    break
                time.sleep(0.5)
            try:
                code = process.wait(timeout=15)
            except subprocess.TimeoutExpired:
                process.kill()
                code = process.wait()
        except BaseException:
            stop_owned_worker(process)
            raise
    return {'command': command, 'returncode': code, 'timed_out': timed_out,
            'memory_guard_triggered': memory_guard,
            'seconds': round(time.perf_counter()-started, 3),
            'sampled_peak_worker_tree_ram_mib': round(max(ram_samples)/1048576, 1) if ram_samples else None,
            'sampled_peak_device_mib': max(samples, default=None), 'log': str(log)}


def run(config_path):
    config = json.loads(config_path.read_text(encoding='utf-8-sig'))
    out = ROOT / config['output']
    out.mkdir(parents=True, exist_ok=True)
    lock = ROOT / '.cache/experimental-gpu.lock'
    lock.parent.mkdir(exist_ok=True)
    fd = os.open(lock, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
    os.write(fd, str(os.getpid()).encode())
    records = []
    try:
        for index, stage in enumerate(config['stages']):
            before = None
            command = stage['command']
            fallback_reason = None
            if stage.get('gpu'):
                try:
                    before = gpu_memory()
                    if before['free_mib'] < stage['minimum_free_mib']:
                        fallback_reason = 'insufficient free VRAM'
                except (RuntimeError, OSError, subprocess.TimeoutExpired) as exc:
                    fallback_reason = str(exc)
                if fallback_reason:
                    if not stage.get('cpu_fallback'):
                        raise RuntimeError(f"{stage['name']}: {fallback_reason}")
                    command = stage['cpu_fallback']
            record = {'name': stage['name'], 'before': before,
                      'fallback_reason': fallback_reason,
                      'started_utc': datetime.now(timezone.utc).isoformat()}
            cwd = ROOT / stage.get('cwd', '.')
            ram_required = stage.get('cpu_minimum_free_ram_mib',stage.get('minimum_free_ram_mib',0)) if fallback_reason else stage.get('minimum_free_ram_mib',0)
            if psutil is not None and psutil.virtual_memory().available/1048576 < ram_required:
                raise RuntimeError(f"{stage['name']}: insufficient available system RAM")
            result = execute(command, out/f'{index:02d}.log', stage.get('timeout_seconds', 900), cwd=cwd,
                             memory_reserve_mib=stage.get('memory_reserve_mib',768))
            record['attempts'] = [result]
            if result['returncode'] and not result.get('timed_out') and not fallback_reason and stage.get('cpu_fallback'):
                error = Path(result['log']).read_text(encoding='utf-8', errors='replace').lower().replace('\x00', '')
                if any(token in error for token in ['out of memory', 'cuda error', 'cudaexecutionprovider', 'unsupported cuda', 'cudnn', 'cublas', 'notimplemented', 'resource guard']):
                    record['fallback_reason'] = 'recognized GPU failure; see first attempt log'
                    if psutil is not None and psutil.virtual_memory().available/1048576 < stage.get('cpu_minimum_free_ram_mib',0):
                        record['fallback_reason'] = 'CPU fallback skipped: insufficient available system RAM'
                        records.append(record)
                        (out/'results.json').write_text(json.dumps(records, indent=2), encoding='utf-8')
                        raise RuntimeError(record['fallback_reason'])
                    record['attempts'].append(execute(stage['cpu_fallback'], out/f'{index:02d}-cpu.log', stage.get('timeout_seconds', 900), cwd=cwd,
                        memory_reserve_mib=stage.get('memory_reserve_mib',768)))
            try:
                record['after'] = gpu_memory()
            except (RuntimeError, OSError, subprocess.TimeoutExpired) as exc:
                record['after'] = {'error': str(exc)}
            records.append(record)
            (out/'results.json').write_text(json.dumps(records, indent=2), encoding='utf-8')
            if record['attempts'][-1]['returncode']:
                raise RuntimeError(f"Stage failed: {stage['name']}; inspect logs")
    finally:
        os.close(fd)
        lock.unlink()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('config', type=Path)
    run(parser.parse_args().config)
