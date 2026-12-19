import json,pathlib,shutil
from pathlib import Path
p=Path('projects/020-chilli-codex')
v=Path('video-engine/src/projects')/p.name
def dump(f,x): f.write_text(json.dumps(x,indent=2))
d=json.load(open(p/'audio/raw.json'))
w=[w for s in d['segments'] for w in s['words']]
a=json.load(open(p/'narration-direction.json'))
shots=['Chilled spoon rises','Crushed pepper scatters','Bite then wince','Zoom to lip','Sensory ending and heat gate','Cut pepper releases chemical','Same gate opens again','Signal travels to brain','Return to the same scoop']
i=0;board=[]
for c,shot in zip(a['cues'],shots):
 j=i+len(c['text'].split()); c.update(start_s=w[i]['start'],end_s=w[j-1]['end']);board.append(dict(startFrame=round(c['start_s']*30),action=shot,line=c['text']));i=j
dump(p/'storyboard.json',board);dump(p/'narration-direction.json',a)
dump(v/'words.json',[dict(text=' '+x['word'].strip(),startMs=round(x['start']*1000),endMs=round(x['end']*1000),timestampMs=None,confidence=None) for x in w])
dump(p/'sfx_cues.json',[dict(id='ch'+str(f),frame=f,type=t,volume=g) for f,t,g in [(12,'whoosh',.07),(49,'ripple_ping',.08),(102,'soft_tap',.1),(119,'soft_tap',.065),(202,'soft_tap',.1),(229,'ripple_ping',.07),(266,'whoosh',.09),(324,'ripple_ping',.065),(393,'soft_tap',.09),(432,'whoosh',.085),(487,'ripple_ping',.09),(544,'soft_tap',.1),(618,'whoosh',.065),(669,'ripple_ping',.08),(775,'soft_tap',.08)]])
q=Path('production/production-queue.json');data=json.load(open(q,encoding='utf-8-sig'));data.update(updatedAt='2026-12-16',nextProjectId=max(data['nextProjectId'],21));data['projects'].append(dict(projectId='020',slug='chilli-codex',title='How Can Ice Cream Burn Your Tongue?',status='Animation',currentVersion='v1',folder=str(p.as_posix()),publicationStatus='Unpublished',exportPath=None));dump(q,data)
