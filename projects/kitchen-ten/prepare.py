from batch import *
import math,difflib
v=Path('video-engine/src/projects/kitchen-ten')
films=[]
def ts(n):
 n=round(n)
 return '00:00:%02d,%03d'%divmod(n,1000)
for i,p in enumerate(ps):
 a=p/'audio';r=p/'renders';d=read(a/'raw.json');w=d['words']
 dc=read(p/'narration-direction.json');cs=dc['cues']
 text=(p/'script.txt').read_text()
 norm=lambda t:re.findall('[a-z]+',t.lower().replace("'",""))
 print(p,' '.join(x for x in difflib.ndiff(norm(text),norm(' '.join(x['word'] for x in d['raw_words']))) if x[0]!=' '),d['duration'],w[-1]['end'],flush=True)
 assert len(text.split())==len(w),(p,len(w),len(text.split()))
 n=math.ceil(d['duration']*30)+9
 starts=[];j=0;board=[];sounds=[]
 lines=(p/'DIRECTOR.md').read_text(encoding='utf8')
 verbs=re.findall('Sound cue . (.*)',lines)
 for k,c in enumerate(cs):
  start=round(w[j]['start']*30) if k else 0
  end=j+len(c['text'].split())
  starts.append(start)
  c.update(start_s=w[j]['start'],end_s=w[end-1]['end'])
  emphasis=c['emphasize'][0].lower()
  pos=next((x for x in w[j:end] if emphasis in x['word'].lower()),w[j])
  hit=round(pos['start']*30)
  board.append(dict(action=c['purpose'],accentFrame=hit,accentWord=emphasis,alignedFrames=[start,n],words=[j,end],sound=verbs[k]))
  if k:board[k-1]['alignedFrames'][1]=start
  j=end
  for l,h in enumerate([start+3,hit]):
   if l and abs(hit-start)<9:continue
   cue='soft_tap' if not l else 'ripple_ping'
   if not l and k in [2,5]:cue='whoosh'
   if i==1 and k in [0,4,5]:cue='soft_tap'
   sounds.append(dict(id=f'cue{k}-{l}',frame=h,type=cue,volume=.064 if cue=='whoosh' else .078))
 for beat,field in [{0:'wind'}, {0:'popcorn',4:'popcorn',5:'popcorn'}, {0:'drop',5:'drop'}, {0:'drop',4:'splash'}, {0:'splash',6:'drop'}, {0:'drop',6:'drop'}, {0:'drop'}, {0:'sweep',2:'drop'}, {1:'drop',6:'sweep'}, {0:'splash',1:'gear'}][i].items():
  sounds.append(dict(id='field'+str(beat),frame=starts[beat]+6,type='field.'+field,volume=.12,offset=0,length=.48))
 save(p/'storyboard.json',board);save(p/'narration-direction.json',dc);save(p/'sfx_cues.json',sounds)
 cards=[];subs=[]
 for b in board:
  j,z=b['words']
  while j<z:
   end=min(j+5,z)
   if end==z-1:end-=1
   for x in range(j+1,end):
    if w[x]['word'].endswith(('.','?',',')) and x!=z-2:end=x+1;break
   parts=w[j:end]
   subs.append((parts[0]['start']*1000,parts[-1]['end']*1000,' '.join(t['word'].strip() for t in parts)))
   for k,t in enumerate(parts):cards.append(dict(text=' '+t['word'].strip(),startMs=round(t['start']*1000),endMs=round(t['end']*1000),timestampMs=None,confidence=None,pageBreakAfter=k==len(parts)-1))
   j=end
 for platform in ['YouTube','Follow']:
  e=n*1000/30
  sub=subs+([(e+80,e+1150,'Stay curious.'),(e+1340,e+2470,'Subscribe for more.')] if platform=='YouTube' else [])
  (r/(platform+'.srt')).write_text(''.join(f'{j+1}\n{ts(t)} --> {ts(u)}\n{s}\n\n' for j,(t,u,s) in enumerate(sub)))
  (r/(platform+'.txt')).write_text(' '.join(t[2] for t in sub))
 hook=re.search(r'\*\*([^*]+)\*\* on two lines',lines)[1].split(' / ')
 target=[0,2,4,0,1,0,1,0,6,6][i]
 focus=starts[target]+int((board[target]['alignedFrames'][1]-starts[target])*[.46,.5,.51,.89,.58,.58,.86,.53,.79,.65][i])
 save(p/'thumbnail.json',dict(lines=hook,reason=lines.split('on two lines. ')[1].split(' Use the same')[0],frame=focus,focus=[498,790],scale=.94,vertical=dict(scale=.9,reason='Hero above the headline with centre crop room.'),instagram=dict(scale=.83),alternate_texts=['HOW IT WORKS'],crop_note='Keep the centre on square and portrait crops. Use the indicated frame for Shorts.'))
 (r/'publishing.md').write_text(lines.split('## Publishing draft')[-1]+'\n\n## Sources\n'+(p/'claim-verification.md').read_text(encoding='utf8')+'\nUnknownEnergy original vector art, synthetic local Aiden, studio music and CC0 engagement effects.\n',encoding='utf8')
 films.append(dict(folder=p.name,n=n,starts=starts+[n],words=cards,cover=focus))
save(v/'films.json',films)
if 'mix' in sys.argv:
 for i,(film,p) in enumerate(zip(films,ps)):
  a=Path('video-engine/public')/p.name;a.mkdir(exist_ok=True)
  n=film['n']+78
  if (a/'Follow.wav').exists():continue
  py('scripts/sound_design.py','--narration',p/'audio/dry.wav','--duration',n/30,'--mood','playful' if i in [1,2,7,9] else 'curiosity','--cues',p/'sfx_cues.json','--out',a/'base.wav')
  for name in ('YouTube','Follow'):py('scripts/studio_tools/engagement.py',a/'base.wav',a/(name+'.wav'),n,*(['--follow'] if name=='Follow' else []))
