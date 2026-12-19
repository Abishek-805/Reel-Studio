from PIL import Image
from pathlib import Path
p=Path('projects/020-chilli-codex/renders')
m=Image.new('RGB',(750,420))
for i,n in enumerate(['thumbnail-youtube','thumbnail-alt','cover-vertical','cover-instagram-safe']):
 a=Image.open(p/(n+'.png'));print(n,a.size)
 if i<2:m.paste(a.resize((320,180)),(0,180*i))
 else:m.paste(a.resize((180,320)),(323+182*(i-2),0))
for i,h in enumerate([1080,1350,1440]):
 m.paste(a.crop((0,960-h//2,1080,960+h//2)).resize((75,int(h*75/1080))),(324+i*90,320))
m.save(p.parent/'covers.jpg',quality=95)
