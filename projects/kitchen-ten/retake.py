from batch import *
for i in [6,4]:
 p=ps[i];a=p/'take2';a.mkdir(exist_ok=True)
 for name in ['first-watch.json','script.txt']:shutil.copyfile(p/name,a/name)
 d=read(p/'narration-direction.json')
 for c in d['cues']:c.pop('start_s',None);c.pop('end_s',None)
 d['instruction']="Tell a curious friend a kitchen science story in a warm, mature, confident American voice. Keep your phrases connected with short pauses, and sound fascinated. "+("Clearly articulate the pull and capillary action. Smile on the reveal." if i==6 else "Let the cube bounce on up it comes. Give the last line a playful lift.")
 save(a/'narration-direction.json',d)
 py('scripts/voice_pipeline.py','aiden',a)
 py('scripts/experimental_whisper.py','--device','cuda','--audio',a/'audio/dry.wav','--script',a/'script.txt','--out',a/'audio/raw.json')
 x=read(a/'audio/raw.json')
 print(x['duration'],' '.join(t['word'] for t in x['raw_words']),flush=True)

