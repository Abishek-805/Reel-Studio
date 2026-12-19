from pathlib import Path as P
import sys,json,hashlib,copy
sys.path.insert(0,'scripts/studio_tools')
from portable import validate
from motion_evidence import check
p=P('production/portable/acceptance')
folder=P('projects/019-chilli-illusion')
board=json.loads((folder/'proof/storyboard.json').read_bytes())
shots=board['scenes']
shots.append(dict(shots[1],sceneId='payoff',startSec=20,endSec=25,startFrame=600,endFrame=750,before='wince',after='recovery',action='release tension',expected='cold pepper, real alarm',claim_ids=['C4'],narration="It sets off your body's heat alarm!",accentWord='alarm',accentFrame=682))
for s,events in zip(shots,[[(34,'contact'),(46,'settled')],[(34,'teeth meet'),(42,'bitten edge'),(81,'wince')],[(26,'bind'),(49,'open'),(75,'influx')],[(48,'relay'),(100,'brain')],[(80,'eyes reopen')]]):
 s['camera']='gentle push after frame 58'
 s['keys']=[dict(frame=s['startFrame']+i,pose=name,easeToNext='eased') for i,name in [(0,s['before']),*events,(149,s['after'])]]
file=p/'storyboard.json'
file.write_text(json.dumps(board,indent=2))
validate(folder,file,750,False)
if (p/'chilli-v2.mp4').exists():
 result=check(file,p/'chilli-v2.mp4',p/'frames')
 for x in result['shots']:print(x['scene'],x['flags'])

