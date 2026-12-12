"""Run one local calibration worker and sample process RSS and device-wide VRAM."""
import json, subprocess, sys, time
from pathlib import Path
import psutil

out=Path(sys.argv[1])
start=time.monotonic()
worker=subprocess.Popen(sys.argv[2:])
rss=[]
gpu=[]
while worker.poll() is None:
    try:
        root=psutil.Process(worker.pid)
        rss.append(sum(p.memory_info().rss for p in [root,*root.children(recursive=True)]))
        gpu.append(int(subprocess.check_output(['nvidia-smi','--query-gpu=memory.used','--format=csv,noheader,nounits']).splitlines()[0]))
    except (psutil.Error, OSError, ValueError, subprocess.SubprocessError):
        pass
    time.sleep(.4)
out.write_text(json.dumps(dict(seconds=round(time.monotonic()-start,2),exit=worker.returncode,
    sampled_tree_rss_mib=round(max(rss)/1048576) if rss else None,
    sampled_device_used_mib=max(gpu,default=None),samples=len(rss)),indent=2))
sys.exit(worker.returncode)
