from pathlib import Path
import json,subprocess as sp,hashlib
from PIL import Image,ImageDraw
b=Path(__file__).parent
sheet=Image.new('RGB',(840,8*256),'#101922')
for row,(key,x) in enumerate(json.loads((b/'sources.json').read_text()).items()):
 p=x['source']
 if hashlib.sha256(Path(p).read_bytes()).hexdigest()!=x['sha256']:raise ValueError(p)
 duration=float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p]))
 for col,t in enumerate([1,6,12,18,duration-5,duration-1.2]):
  f=round(t*30)
  file=b/f'{key}-{f}.jpg'
  if not file.exists():sp.run(['ffmpeg','-loglevel','error','-ss',str(f/30),'-i',p,'-frames:v','1','-vf','scale=360:640','-q:v','2',str(file)],check=True)
  sheet.paste(Image.open(file).resize((135,240)),(140*col,256*row))
  ImageDraw.Draw(sheet).text((140*col,256*row+240),f'{key}   {f}f   {f/30:.2f}s')
 if key in ('014','012','017') and not (b/f'{key}.mp4').exists():sp.run(['ffmpeg','-loglevel','error','-ss','6','-i',p,'-t','3','-an','-vf','scale=360:640',str(b/f'{key}.mp4')],check=True)
sheet.save(b/'benchmarks.jpg',quality=92)
