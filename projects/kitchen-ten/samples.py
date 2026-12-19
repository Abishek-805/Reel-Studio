from batch import *
for p in ps:
 a=p/'proof/take'
 a.mkdir(exist_ok=True)
 d=read(p/'narration-direction.json')
 d['cues']=d['cues'][:2]
 save(a/'narration-direction.json',d)
 (a/'script.txt').write_text(' '.join(c['text'] for c in d['cues']))
 h=read(p/'first-watch.json');h['script_hash']=hashlib.sha256((a/'script.txt').read_bytes()).hexdigest()
 save(a/'first-watch.json',h)
 py('scripts/voice_pipeline.py','aiden',a)
