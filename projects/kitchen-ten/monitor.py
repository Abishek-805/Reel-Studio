from batch import *
import time
for p in ps:
 f=p/'renders/Follow.mp4'
 while not f.exists():
  log=(root/'render.log').read_text(encoding='utf8',errors='replace')
  if 'Error:' in log:sys.exit(1)
  time.sleep(5)
 time.sleep(3)
 py(root/'qc.py')
 print('Checked',p.name,flush=True)
