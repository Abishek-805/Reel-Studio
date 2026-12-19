from batch import *
p=ps[6];a=p/'take3';a.mkdir()
for n in ['script.txt','narration-direction.json','DIRECTOR.md']:
 (a/n).write_text((p/n).read_text(encoding='utf8').replace('the pull can draw','these forces can draw'),encoding='utf8')
h=read(p/'first-watch.json');h['script_hash']=hashlib.sha256((a/'script.txt').read_bytes()).hexdigest()
save(a/'first-watch.json',h)
py('scripts/voice_pipeline.py','aiden',a)
py('scripts/experimental_whisper.py','--device','cuda','--audio',a/'audio/dry.wav','--script',a/'script.txt','--out',a/'audio/raw.json')
print(' '.join(w['word'] for w in read(a/'audio/raw.json')['raw_words']))
