from pathlib import Path as P
import sys,json,hashlib,subprocess as sp,tempfile,copy
from PIL import Image,ImageChops,ImageStat
sys.path.insert(0,'scripts/studio_tools')
from portable import validate,read
b=P(__file__).parent
def sha(p):
    with open(p,'rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
profile=read(P('production/voice-profile.json'))
for p,h in {**profile['files'],profile['reference']:profile['reference_sha256']}.items():
    if sha(p)!=h:raise ValueError(p)
print('Aiden files match')
folder=P('projects/019-chilli-illusion')
board=folder/'proof/storyboard.json'
validate(folder,board,600,False)
with tempfile.TemporaryDirectory() as tmp:
    for field,value in [('component','nothing.tsx#Actor'),('startSec',1),('benchmark','018'),('claim_ids',['C99']),('material','')]:
        data=read(board)
        data['scenes'][0][field]=value
        test=P(tmp)/'invalid.json'
        test.write_text(json.dumps(data))
        try:validate(folder,test,600,False)
        except ValueError:continue
        raise ValueError('Invalid input accepted '+field)
print('Valid proof plus 5 negative cases passed')
sheet=Image.new('RGB',(1080,640))
results={}
for i,key in enumerate(['010-30','010-1002','017-30','017-864','014-30','014-180']):
    old=Image.open(b/(key+'.jpg')).convert('RGB')
    new=Image.open(b/('current-'+key+'.png')).convert('RGB')
    if old.size!=new.size:raise ValueError(key)
    results[key]=round(sum(ImageStat.Stat(ImageChops.difference(old,new)).mean)/3,2)
    for row,img in enumerate([old,new]):sheet.paste(img.resize((180,320)),(180*i,320*row))
sheet.save(b/'regression.jpg',quality=93)
print(results)
(b/'differences.json').write_text(json.dumps(results,indent=2))
if max(results.values())>12:raise ValueError('Investigate image drift')

