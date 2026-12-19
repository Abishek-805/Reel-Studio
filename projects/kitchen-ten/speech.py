from batch import *
sys.path.insert(0,'scripts/studio_tools')
from aiden import balance
from contract import digest,key
cfg=read(Path('production/voice-profile.json'))
for p in ps:
 a=p/'audio'
 d=read(p/'narration-direction.json')
 if (a/'dry.wav').exists():continue
 for gpu in ([True,False] if p==ps[0] else [fast]):
  try:
   file=a/('gpu.wav' if gpu else 'cpu.wav')
   cmd=['.cache/qvoice/win/speech.exe','tts',next(x for x in cfg['files'] if x.endswith('.gguf')),'--device','Vulkan0' if gpu else 'cpu','--voice','aiden','--language','en','--instructions',d['instruction'],'--seed','1895','-v','-o',str(file),(p/'script.txt').read_text()]
   print(p,gpu,flush=True)
   sp.run(cmd,check=True,timeout=65 if gpu else 240)
   balance(file,a/'dry.wav')
   fast=gpu
   save(a/'aiden.json',dict(cache_key=key(cfg,d),script_hash=digest(p/'script.txt'),voice_hash=digest(a/'dry.wav')))
   save(a/'device.json',dict(device=cmd[4],seed=1895))
   break
  except Exception as e:print(e,flush=True);fast=False
