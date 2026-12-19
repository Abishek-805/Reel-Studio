from batch import *
from PIL import Image
import csv
films=read(Path('video-engine/src/projects/kitchen-ten/films.json'))
rows=[]
sheet=Image.new('RGB',(900,1600))
for i,(film,p) in enumerate(zip(films,ps)):
 r=p/'renders'
 if not (p/'proof/Follow.jpg').exists():continue
 row=[p.name,round((film['n']+78)/30,2)]
 for k,id in enumerate(('YouTube','Follow')):
  sheetfile=p/'proof'/(id+'.jpg')
  im=Image.open(sheetfile)
  secs=[min(round((a+b)/60),int(film['n']/30)-1) for a,b in zip(film['starts'],film['starts'][1:])]
  if k==0:secs+=[int(film['n']/30)+1]
  else:secs=[4,int(film['n']/30)+1]
  for j,t in enumerate(secs):
   x=t%8*90;y=t//8*160
   sheet.paste(im.crop((x,y,x+90,y+160)),((k*8+j)*90,i*160))
  txt=(r/(id+'.txt')).read_text()
  def normalize(s):return re.findall('[a-z]+',s.lower().replace("'",""))
  assert normalize(txt)==normalize((p/'script.txt').read_text()+(' Stay curious. Subscribe for more.' if k==0 else '')),p
  ts=re.findall(r'00:00:(\d\d),(\d+)',(r/(id+'.srt')).read_text())
  times=[int(a)*1000+int(b) for a,b in ts]
  assert times==sorted(times) and times[-1]<(film['n']+78)*1000/30,p
  loud=read(r/(id+'-qc.json'))['loudness']
  row.extend([loud['input_i'],loud['input_tp']])
 rows.append(row)
sheet.save(root/'Finals.jpg',quality=92)
with open(root/'Measurements.csv','w',newline='') as f:
 w=csv.writer(f);w.writerow(['Episode','Seconds','YouTube LUFS','YouTube dBTP','Follow LUFS','Follow dBTP']);w.writerows(rows)
print(len(rows))
