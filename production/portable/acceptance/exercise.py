from fixture import *
import math,wave
v=P('video-engine')
a=v/'public/acceptance'
a.mkdir(exist_ok=True)
w=json.loads((p/'raw.json').read_bytes())['words']
with wave.open(str(p/'audio/dry.wav')) as h:n=math.ceil(h.getnframes()*30/h.getframerate())+84
words=[dict(text=' '+x['word'],startMs=round(x['start']*1000),endMs=round(x['end']*1000),timestampMs=None,confidence=None) for x in w]
timing=dict(actual=[0,round(w[8]['start']*30),n-78,n],story=[0,120,300,342])
save('timing.json',timing)
s=(v/'src/projects/017-bread-rising/Film.tsx').read_text(encoding='utf8').replace('../../components/','./components/').replace('bread-v1/','acceptance/')
s=s.replace("import words from './words.json';","const words="+json.dumps(words)+';').replace("import timing from './timing.json';","const timing="+json.dumps(timing)+';')
entry=v/'src/Acceptance.tsx'
entry.write_text(s+f"""
import {{registerRoot,Composition}} from 'remotion';
registerRoot(()=> <>{{[Bread010,Bread010Follow].map((component,i)=><Composition key={{i}} id={{i?'Follow':'YouTube'}} component={{component}} durationInFrames={{{n}}} fps={{30}} width={{1080}} height={{1920}}/>)}}</>);
""",encoding='utf8')
if not (p/'base.wav').exists():run(py,'scripts/sound_design.py','--narration',p/'audio/dry.wav','--duration',n/30,'--cues',p/'sfx_cues.json','--out',p/'base.wav')
def stamp(ms):return '00:00:%02d,%03d'%divmod(ms,1000)
for name in ['YouTube','Follow']:
 yt=name=='YouTube'
 out=p/(name+'.mp4')
 script=p/(name+'.txt')
 extra='Stay curious. Subscribe for more.'
 script.write_text((p/'script.txt').read_text()+(' '+extra if yt else ''))
 cues=[(words[i]['startMs'],words[i+3]['endMs'],''.join(z['text'] for z in words[i:i+4]).strip()) for i in range(0,len(words),4)]
 if yt:cues.append((round((n-78)*1000/30),round(n*1000/30),extra))
 out.with_suffix('.srt').write_text(''.join(f'{i+1}\n{stamp(x)} --> {stamp(y)}\n{t}\n\n' for i,(x,y,t) in enumerate(cues)))
 if not out.exists():
  run(py,'scripts/studio_tools/engagement.py',p/'base.wav',a/(name+'.wav'),n,*([] if yt else ['--follow']))
  run('node','node_modules/@remotion/cli/remotion-cli.js','render','src/Acceptance.tsx',name,out.resolve(),'--concurrency=2','--overwrite=false','--log=error')
 if not (p/(name+'-qc')).exists():
  try:run(py,'scripts/studio_tools/short.py','qc',out,script,p/(name+'-qc'))
  except sp.CalledProcessError:print('Inspect QC',name)
(p/'publishing.md').touch()
run(py,'scripts/studio_tools/thumbnails.py',p,p/'YouTube.mp4',p/'publishing.md',p)

