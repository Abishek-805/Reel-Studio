from batch import *
for i,name in [(4,'take2'),(6,'take3')]:
 p=ps[i];s=p/name;t=p/'original';t.mkdir()
 for f in ['audio','first-watch.json','narration-direction.json','script.txt','DIRECTOR.md']:
  if not (s/f).exists():continue
  if f=='audio':
   shutil.copytree(p/f,t/f)
   shutil.copytree(s/f,p/f,dirs_exist_ok=True)
  else:shutil.copyfile(p/f,t/f);shutil.copyfile(s/f,p/f)
q=Path('production/production-queue.json');x=read(q)
for f in x['projects']:
 if f.get('folder') in [p.as_posix() for p in ps]:f['status']='Animation'
save(q,x)
