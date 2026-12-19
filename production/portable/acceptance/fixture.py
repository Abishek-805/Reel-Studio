from pathlib import Path as P
import json,subprocess as sp,time,os,hashlib
p=P('production/portable/acceptance')
src=P('projects/017-bread-rising')
def save(name,obj): (p/name).write_text(json.dumps(obj,indent=2))
def run(*args):
 t=time.monotonic()
 cmd=list(map(str,args))
 result=sp.run(cmd,cwd='video-engine' if cmd[0]=='node' else None,env=dict(os.environ,HF_HUB_OFFLINE='1',TRANSFORMERS_OFFLINE='1'))
 with (p/'commands.log').open('a') as f: print(round(time.monotonic()-t,1),result.returncode,sp.list2cmdline(cmd),file=f)
 result.check_returncode()
py='.venv/Scripts/python.exe'
if __name__=='__main__':
 d=json.loads((src/'narration-direction.json').read_bytes())
 d['cues']=d['cues'][:2]
 save('narration-direction.json',d)
 script=' '.join(c['text'] for c in d['cues'])
 (p/'script.txt').write_text(script)
 save('first-watch.json',dict(script_hash=hashlib.sha256((p/'script.txt').read_bytes()).hexdigest(),alternate='What makes this dough swell? Yeast feeds on sugar and releases gas.',decision='Use the original living mystery to compare against Bread.',answers=dict(opening='Dough expands in glass.',subject='Living yeast in dough.',flow='Growth leads inside the dough.',terms='Carbon dioxide appears as gas.',time='Two clauses plus ending.',continuity='Match dough and pores.',answer='Yeast releases gas.')))
 save('sfx_cues.json',json.loads((src/'sfx_cues.json').read_bytes())[:2])
 save('thumbnail.json',json.loads((src/'thumbnail.json').read_bytes()))
 run(py,'scripts/voice_pipeline.py','aiden',p)
 run(py,'scripts/experimental_whisper.py','--device','cpu','--audio',p/'audio/dry.wav','--script',p/'script.txt','--out',p/'raw.json')

