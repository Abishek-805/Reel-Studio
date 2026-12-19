from batch import *
from PIL import Image,ImageDraw,ImageFont
import cv2
i=int(sys.argv[1])-1
p=ps[i];v=p/'v2';proof=v/'proof'
paths={16:'016-brain-freeze/v2/delivery',20:'020-chilli-codex/renders',17:'017-bread-rising/renders',14:'014-soda/renders',10:'010-popcorn/renders'}
captures={}
def snap(id,t):
 if id not in captures:
  a=Path('projects')/paths[id]/'YouTube.mp4'
  if not a.exists():a=next(Path('projects').glob(str(id).zfill(3)+'*/**/YouTube.mp4'))
  captures[id]=cv2.VideoCapture(str(a))
 cap=captures[id];cap.set(1,round(t*30));ok,im=cap.read();assert ok,(id,t)
 return Image.fromarray(im[:,:,::-1])
rows=[
[(20,3,36,'Hero'),(17,1,124,'Counter'),(16,.35,162,'Character'),(16,1.2,184,'Bite'),(20,18.6,579,'Sensor'),(20,26,770,'Return')],
[(20,3,15,'Hero'),(16,1,57,'Contact'),(16,2.5,121,'Reaction'),(17,7,287,'Pockets'),(10,16,606,'Rupture'),(16,4,813,'Return')],
[(17,1,29,'Counter'),(14,3,89,'Vessel'),(14,8,257,'Attachment'),(14,14,544,'Rise'),(14,17,621,'Surface'),(17,1,798,'Return')],
[(17,1,12,'Counter'),(14,3,43,'Vessel'),(17,2,262,'Salt'),(20,14.15,411,'Comparison'),(14,14,631,'Force'),(17,1,771,'Float')]][i]
font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',15)
def sheet(rows,dest):
 a=Image.new('RGB',(3*384,2*367),'#091b2f');draw=ImageDraw.Draw(a)
 for k,(id,t,f,tag) in enumerate(rows):
  x=(k%3)*384;y=k//3*367
  for j,(im,caption) in enumerate([(snap(id,t),f'{id:03}  {t:.2f}s'),(Image.open(proof/f'{f}.png'),f'{p.name[:3]}  {f/30:.2f}s')]):
   a.paste(im.resize((180,320)),(x+187*j,y+41))
   draw.text((x+187*j,y+21),caption,font=font,fill='white')
  draw.text((x,y),tag,font=font,fill='#ffbc42')
 a.save(v/dest,quality=94)
sheet(rows,'compare.jpg')
poses=[[162,178,184,190,212,695],[15,57,121,541,606,662],[89,257,544,604,621,691],[12,43,88,529,631,755]][i]
ref,start=[(16,.33),(16,.26),(14,11),(14,4)][i]
sheet([(ref,start+k*.35,f,'Motion '+str(k+1)) for k,f in enumerate(poses)],'motion.jpg')


