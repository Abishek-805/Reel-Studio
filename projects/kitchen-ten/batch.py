from pathlib import Path
import json,sys,subprocess as sp,os,shutil,re,hashlib
os.environ['HF_HUB_OFFLINE']='1'
root=Path('projects/kitchen-ten')
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def save(p,d):p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
def run(*a):sp.run([str(x) for x in a],check=True)
def py(*a):run(sys.executable,*a)
sources=sorted([s.parent for pack in ('next-five','shorts-06-10') for s in Path('production',pack).glob('*/DIRECTOR.md')])
ps=[Path('projects',str(21+i).zfill(3)+s.name[2:]) for i,s in enumerate(sources)]
if __name__=='__main__':
 for i,(s,p) in enumerate(zip(sources,ps)):
  if str(i+1) not in sys.argv[2:] and len(sys.argv)>2:continue
  print(p,flush=True)
  if sys.argv[1]=='prep':
   p.mkdir(exist_ok=False)
   for name in ('audio','renders','proof'): (p/name).mkdir()
   for f in s.iterdir():
    if f.is_file():shutil.copyfile(f,p/f.name)
   py('scripts/studio_tools/short.py','plan',p)
   sys.path.insert(0,'scripts/studio_tools')
   from ming import review
   review(p)
   q=Path('production/production-queue.json');d=read(q)
   d['projects'].append(dict(projectId=p.name[:3],slug=p.name[4:],title=(p/'DIRECTOR.md').read_text(encoding='utf8').splitlines()[0].split('· ')[1],folder=p.as_posix(),currentVersion='v1',status='Scripting',publicationStatus='Unpublished',exportPath=None))
   d['nextProjectId']=22+i;save(q,d)
  elif sys.argv[1]=='voice':
   try:
    if not (p/'audio/dry.wav').exists():py('scripts/voice_pipeline.py','aiden',p)
    if not (p/'audio/raw.json').exists():py('scripts/experimental_whisper.py','--device','cuda','--audio',p/'audio/dry.wav','--script',p/'script.txt','--out',p/'audio/raw.json')
   except Exception as e:print(e,flush=True)
