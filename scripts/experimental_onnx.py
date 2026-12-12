"""Opt-in CUDA session placement for existing Chatterbox, with ORT profiles.

Production script is unchanged. A CUDA-listed provider is not proof all nodes run
there: inspect the per-session profiling output before reporting acceleration.
"""
import argparse
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import sys
import time
import onnxruntime as ort

ROOT = Path(__file__).resolve().parent.parent
os.environ['HF_HUB_OFFLINE']='1'
os.environ['TRANSFORMERS_OFFLINE']='1'
parser = argparse.ArgumentParser()
parser.add_argument('--out-dir', type=Path, required=True)
parser.add_argument('--text', default="Watch its claw. The snap sends a jet of water racing forward.")
parser.add_argument('--inspect-only', action='store_true')
parser.add_argument('--file', type=Path)
parser.add_argument('--direction-json',type=Path)
parser.add_argument('--cpu', action='store_true')
parser.add_argument('--cpu-sessions', default='')
parser.add_argument('--preserve-pauses', action='store_true')
parser.add_argument('--no-profile', action='store_true',help='Production-style timing after node placement has been verified')
args = parser.parse_args()
args.out_dir.mkdir(parents=True, exist_ok=True)
ort.preload_dlls(directory=str(ROOT/'tools/ComfyUI/.venv/Lib/site-packages/torch/lib'))
original = ort.InferenceSession
sessions = []


def create_session(path, options=None, **kwargs):
    options = options or ort.SessionOptions()
    options.enable_profiling = not args.no_profile
    options.profile_file_prefix = str(args.out_dir / Path(path).stem)
    start = time.perf_counter()
    record = {'model': str(path)}
    try:
        cpu = args.cpu or any(name and name in Path(path).stem for name in args.cpu_sessions.split(','))
        session = original(path, options, providers=[('CUDAExecutionProvider',
            {'gpu_mem_limit': 1600*1024*1024, 'arena_extend_strategy': 'kSameAsRequested'}),
            'CPUExecutionProvider'] if not cpu else ['CPUExecutionProvider'])
        record['providers'] = session.get_providers()
    except Exception as exc:
        record['cuda_error'] = str(exc)
        session = original(path, options, providers=['CPUExecutionProvider'])
        record['providers'] = session.get_providers()
    record['load_seconds'] = time.perf_counter()-start
    sessions.append((session, record))
    return session


ort.InferenceSession = create_session
spec = importlib.util.spec_from_file_location('baseline', ROOT/'scripts/chatterbox_tts.py')
baseline = importlib.util.module_from_spec(spec)
spec.loader.exec_module(baseline)
started = time.perf_counter()
try:
    if args.inspect_only:
        engine = baseline.ChatterboxEngine()
        engine._load()
    else:
        # Direction, model and speaker changes must invalidate the synthesis cache.
        baseline.CACHE_DIR = args.out_dir/'cache'
        if args.direction_json:
            profile = ROOT/'production/voice-profile.json'
            direction = json.loads(args.direction_json.read_text(encoding="utf-8"))
            if direction.get("voice","chatterbox_michael") != "chatterbox_michael":
                raise SystemExit("This adapter requires the Michael profile")
            if hashlib.sha256(baseline.DEFAULT_REF_WAV.read_bytes()).hexdigest() != json.loads(profile.read_text())["reference_sha256"]:
                raise SystemExit("Michael reference does not match profile")
            baseline.CACHE_DIR /= hashlib.sha256(profile.read_bytes()+args.direction_json.read_bytes()).hexdigest()
        text=args.file.read_text(encoding='utf-8') if args.file else args.text
        sys.argv = ['experimental_onnx', '--out', str(args.out_dir/'take.wav'), text]
        if args.direction_json:
            sys.argv[-1:] = ['--direction-json', str(args.direction_json)]
        if args.preserve_pauses:
            sys.argv.append('--no-trim')
        baseline.main()
finally:
    records = []
    for session, record in sessions:
        profile = session.end_profiling() if not args.no_profile else None
        if profile:
            record['profile'] = profile
            events = json.loads(Path(profile).read_text())
            counts = {}
            for event in events:
                provider = event.get('args', {}).get('provider')
                if provider:
                    counts[provider] = counts.get(provider, 0)+1
            record['executed_node_events'] = counts
        records.append(record)
    (args.out_dir/'sessions.json').write_text(json.dumps({'seconds':time.perf_counter()-started,'profiling_enabled':not args.no_profile,
        'sessions':records}, indent=2), encoding='utf-8')
