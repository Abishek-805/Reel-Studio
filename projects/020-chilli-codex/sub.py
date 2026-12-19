from pathlib import Path
import json
p=Path('projects/020-chilli-codex')
r=p/'renders'
w=json.load(open('video-engine/src/projects/020-chilli-codex/words.json'))
def stamp(t):return '00:00:%02d,%03d'%divmod(int(t),1000)
c=[];i=0
for n in [4,3,3,5,5,5,2,5,4,5,3,3,4,4,4,5,4,4,3,4]:
 if i>=len(w):break
 j=min(i+n,len(w))
 for k in range(i,j):
  if w[k]['text'][-1] in '.?!,':j=k+1;break
 c.append((w[i]['startMs'],w[j-1]['endMs'],''.join(x['text'] for x in w[i:j]).strip()));i=j
while i<len(w):
 g=w[i:i+4];c.append((g[0]['startMs'],g[-1]['endMs'],''.join(x['text'] for x in g).strip()));i+=4
for id in ['Follow','YouTube']:
 a=c+([(28080,29150,'Stay curious.'),(29340,30470,'Subscribe for more.')] if id=='YouTube' else [])
 (r/(id+'.srt')).write_text(''.join(f'{k+1}\n{stamp(t)} --> {stamp(u)}\n{line}\n\n' for k,(t,u,line) in enumerate(a)))
 (r/(id+'.txt')).write_text(' '.join(x[2] for x in a))
print([x[2] for x in c])

