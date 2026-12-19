from pathlib import Path as P
import hashlib,json,sys
dest=P('production/portable/backup.json')
def files():
 for d in ['assets','video-engine/public','exports','.cache/qvoice','projects','production','.agents/skills','scripts','video-engine/src','templates']:
  for f in P(d).rglob('*'):
   if f.is_file() and not f.is_symlink() and '__pycache__' not in f.parts and f!=dest and f.suffix.lower() not in {'.env','.key','.pem','.pyc'}:
    yield f
def inventory():
 for f in files():
  yield f.as_posix(),f.stat().st_size
if '--verify' in sys.argv:
 expected=json.loads(dest.read_text())
 diff={k:v for k,v in expected.items() if not P(k).is_file() or P(k).stat().st_size!=v}
 print('Missing or size mismatch',len(diff),list(diff)[:15])
 sys.exit(bool(diff))
data=dict(inventory())
print(len(data),'files',round(sum(data.values())/2**30,2),'GiB')
with dest.open('x') as out:json.dump(data,out,indent=1)
