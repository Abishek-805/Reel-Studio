from pathlib import Path as P
import hashlib,json,sys
base=P('production/portable/acceptance')
def sha(f):
 with f.open('rb') as stream:return hashlib.file_digest(stream,'sha256').hexdigest()
dest=base/'critical.json'
if '--verify' in sys.argv:
 bad=[k for k,h in json.loads(dest.read_bytes()).items() if not P(k).is_file() or sha(P(k))!=h]
 print('Critical mismatches',bad)
 sys.exit(bool(bad))
refs=json.loads(P('production/portable/sources.json').read_bytes())
rows=json.loads(P('production/production-queue.json').read_bytes())['projects']
refs['001']={'source':'exports/001-crocodile-hidden-abilities-v2.mp4'}
refs['002']={'source':'projects/002-octopus-three-hearts/renders/review-v3.mp4'}
for k,x in refs.items():
 f=P(x['source'])
 actual=sha(f)
 if actual!=x.get('sha256',actual):raise ValueError(f)
 x.update(sha256=actual,upload=next(r['youtubeUrl'] for r in rows if r['projectId']==k),match='proxy, original upload file unconfirmed')
(base/'provenance.json').write_text(json.dumps(refs,indent=2))
files={P(x['source']) for x in refs.values()}
for name in ['assets/models','assets/audio/studio','exports','.cache/qvoice','video-engine/src','scripts/studio_tools','production/portable','assets/sound-effects','assets/music']:
 files.update(f for f in P(name).rglob('*') if f.is_file() and f.suffix not in ['.pyc','.log'] and f!=dest)
files.update(P(x) for x in ['AGENTS.md','START-HERE.md','production/voice-profile.json','video-engine/package-lock.json','projects/010-popcorn/qwen-audition/aiden.wav'])
dest.write_text(json.dumps({f.as_posix():sha(f) for f in sorted(files)},indent=1))
print(len(files))
