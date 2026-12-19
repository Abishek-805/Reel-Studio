from PIL import Image, ImageDraw,ImageFont
from pathlib import Path
p=Path(__file__).parent
def grid(rows,cols,size,dest):
 w,h=size
 sheet=Image.new('RGB',(cols*w,((len(rows)+cols-1)//cols)*(h+32)),'#101c2c')
 d=ImageDraw.Draw(sheet)
 for i,(file,title) in enumerate(rows):
  x,y=i%cols*w,i//cols*(h+32)
  img=Image.open(file);img.thumbnail((w-4,h))
  sheet.paste(img,(x,y))
  d.text((x+5,y+h+3),title,fill='#ffca65',font=ImageFont.truetype('arial.ttf',14))
 sheet.save(p/dest,quality=93)
def shot(f):return p/'frames'/f'frame-{f:04}.jpg'
grid([(shot(f),f'{f/30:.2f} s') for f in [0,34,149,150,184,192,231,326,375,498,550,749]],4,(171,300),'board.jpg')
rows=[(shot(34),'Pepper / contact'),(shot(150),'Actor / grip'),(shot(184),'Jaw / attachment'),(shot(231),'Actor / wince'),(shot(326),'Channel / binding'),(shot(375),'Channel / ions'),(shot(550),'Signal / cutaway'),(shot(749),'Actor / recovery')]
for key,title in [('017-30','017 Kitchen / glass'),('017-360','017 Organic pores'),('014-180','014 Liquid / glass'),('012-540','012 Elastic strands'),('010-180','010 Kernel cutaway'),('016-180','016 Expression'),('016-540','016 Anatomy'),('017-750','017 Pepper')]:
 rows.append((p.parent/(key+'.jpg'),title))
grid(rows,4,(195,340),'catalogue.jpg')

