from batch import *
from PIL import Image
mode=sys.argv[1]
for j in [0,5]:
 sheet=Image.new('RGB',(7*128,5*228))
 for i,p in enumerate(ps[j:j+5]):
  for k in range(7):
   f=p/'proof'/f'{k}.png'
   if mode=='covers':
    if k>4:continue
    f=p/'renders'/(['thumbnail-youtube','cover-vertical','cover-instagram-safe','cover-instagram-safe','cover-instagram-safe'][k]+'.png')
   if f.exists():
    im=Image.open(f)
    if mode=='covers' and k>=3:
     h=[1080,1350][k-3]
     im=im.crop((0,960-h//2,1080,960+h//2))
    im.thumbnail((128,228));sheet.paste(im,(k*128,i*228))
 if mode=='covers':sheet=sheet.crop((0,0,640,1140))
 sheet.save(root/(mode+str(j)+'.jpg'),quality=90)
