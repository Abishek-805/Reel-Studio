"""Guardrail tests: serial execution, headroom fallback, failure and lock cleanup."""
import json
from pathlib import Path
import tempfile
import unittest
import sys
from types import SimpleNamespace
from unittest.mock import patch
import experimental_runner as runner


class RunnerTests(unittest.TestCase):
    def test_timeout_does_not_start_duplicate_cpu_fallback(self):
        with tempfile.TemporaryDirectory() as temp:
            root=Path(temp); log=root/'error.log';log.write_text('CUDA error in an earlier diagnostic')
            config=root/'stages.json';config.write_text(json.dumps({'output':'logs','stages':[{'name':'timeout','command':['gpu'],'cpu_fallback':['cpu']}]}))
            with patch.object(runner,'ROOT',root), patch.object(runner,'gpu_memory',return_value={}), patch.object(runner,'execute',return_value={'returncode':1,'timed_out':True,'log':str(log)}) as execute:
                with self.assertRaises(RuntimeError): runner.run(config)
                self.assertEqual(execute.call_count,1)

    @unittest.skipIf(runner.psutil is None, 'psutil required for memory guard')
    def test_memory_reserve_stops_owned_worker(self):
        with tempfile.TemporaryDirectory() as temp:
            with patch.object(runner,'gpu_memory',return_value={'used_mib':0}), patch.object(runner.psutil,'virtual_memory',return_value=SimpleNamespace(available=1)):
                result=runner.execute([sys.executable,'-c','import time; time.sleep(60)'],Path(temp)/'test.log',10)
            self.assertTrue(result['memory_guard_triggered'])
            self.assertFalse(result['timed_out'])

    @unittest.skipIf(runner.psutil is None, 'psutil required for process-tree check')
    def test_timeout_stops_owned_child(self):
        with tempfile.TemporaryDirectory() as temp:
            pid_file=Path(temp)/'child.pid'
            code="import subprocess,sys,time; from pathlib import Path; child=subprocess.Popen([sys.executable,'-c','import time; time.sleep(60)']); Path(sys.argv[1]).write_text(str(child.pid)); time.sleep(60)"
            with patch.object(runner,'gpu_memory',return_value={'used_mib':0}):
                result=runner.execute([sys.executable,'-c',code,str(pid_file)],Path(temp)/'test.log',1)
            self.assertTrue(result['timed_out'])
            if pid_file.exists():
                self.assertFalse(runner.psutil.pid_exists(int(pid_file.read_text())))

    def test_headroom_uses_explicit_cpu_fallback(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            config = root/'stages.json'
            config.write_text(json.dumps({'output':'logs','stages':[
                {'name':'test','gpu':True,'minimum_free_mib':2000,
                 'command':['gpu-command'],'cpu_fallback':['cpu-command']}]}))
            with patch.object(runner,'ROOT',root), patch.object(runner,'gpu_memory',return_value={'free_mib':100}), patch.object(runner,'execute',return_value={'returncode':0}) as execute:
                runner.run(config)
                self.assertEqual(execute.call_args.args[0], ['cpu-command'])
                self.assertFalse((root/'.cache/experimental-gpu.lock').exists())

    def test_failure_stops_remaining_stages_and_cleans_lock(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            config = root/'stages.json'
            config.write_text(json.dumps({'output':'logs','stages':[
                {'name':'first','command':['fail']},
                {'name':'must-not-run','command':['next']}]}))
            with patch.object(runner,'ROOT',root), patch.object(runner,'gpu_memory',return_value={}), patch.object(runner,'execute',return_value={'returncode':1}) as execute:
                with self.assertRaises(RuntimeError): runner.run(config)
                self.assertEqual(execute.call_count,1)
                self.assertFalse((root/'.cache/experimental-gpu.lock').exists())

    def test_existing_lock_prevents_start(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root/'.cache').mkdir()
            (root/'.cache/experimental-gpu.lock').write_text('other worker')
            config = root/'stages.json'
            config.write_text(json.dumps({'output':'logs','stages':[]}))
            with patch.object(runner,'ROOT',root):
                with self.assertRaises(FileExistsError): runner.run(config)


if __name__ == '__main__': unittest.main()
