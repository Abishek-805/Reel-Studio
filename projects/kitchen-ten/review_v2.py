from batch import *
from PIL import Image
import cv2,zipfile
i=int(sys.argv[1])-1;p=ps[i];v=p/'v2';r=v/'renders'
film=read(Path('video-engine/src/projects/kitchen-ten/films.json'))[i]
def output(*args):return sp.check_output(list(map(str,args)))
def digest(f):return hashlib.sha256(output('ffmpeg','-v','error','-i',f,'-map','0:a','-c','copy','-f','adts','-')).hexdigest()
proof=v/'proof'
first=[159,28,555,6][i]
ref=['016-brain-freeze/v2/delivery','016-brain-freeze/v2/delivery','014-soda/renders','017-bread-rising/renders'][i]
refp=Path('projects',ref,'YouTube.mp4')
if not refp.exists():refp=next(Path('projects').glob(ref[:3]+'*/**/YouTube.mp4'))
run('ffmpeg','-loglevel','error','-y','-ss',str([.14,.12,11,0][i]),'-i',refp,'-ss',str(first/30),'-i',r/'YouTube.mp4','-t','2.2','-filter_complex','[0:v]scale=360:640[l];[1:v]scale=360:640[r];[l][r]hstack','-an','-c:v','libx264','-threads','2',v/'motion.mp4')
im=Image.new('RGB',(1120,780),'#071829')
for j,name in enumerate(['YouTube','Follow']):
 f=r/(name+'.mp4')
 info=json.loads(output('ffprobe','-v','error','-show_entries','stream=codec_name,width,height,r_frame_rate,duration,nb_frames,sample_rate','-of','json',f))
 a,b=info['streams']
 assert [a[k] for k in ['width','height','r_frame_rate','codec_name']]==[1080,1920,'30/1','h264'] and int(a['nb_frames'])==film['n']+78
 assert b['sample_rate']=='48000' and b['codec_name']=='aac' and abs(float(a['duration'])-float(b['duration']))<.06
 assert digest(f)==digest(p/'renders'/f.name)
 loud=read(p/'renders'/(name+'-qc.json'))['loudness']
 assert -17<=float(loud['input_i'])<=-15 and float(loud['input_tp'])<=-1
 save(r/(name+'-qc.json'),dict(probe=info,unchanged_AAC=digest(f),original_measurement=loud))
 print(name,a['duration'],loud['input_i'],loud['input_tp'])
 cap=cv2.VideoCapture(str(f));frames=[0]+read(Path('video-engine/src/projects',p.name+'-v2/poses.json'))+[film['n']+37,film['n']+77]
 for k,fno in enumerate(frames[:13]+frames[-2:] if not j else frames[-2:]):
  cap.set(1,fno);ok,pix=cap.read();assert ok
  if j:k+=15
  im.paste(Image.fromarray(pix[:,:,::-1]).resize((112,199)),(112*(k%10),199*(k//10)))
 cap.release()
for k,n in enumerate(['thumbnail-youtube','cover-vertical','cover-instagram-safe','cover-instagram-safe','cover-instagram-safe','cover-instagram-safe']):
 a=Image.open(r/(n+'.png'));assert a.size==((1280,720) if not k else (1080,1920))
 if k>=3:
  h=[1080,1350,1440][k-3];a=a.crop((0,960-h//2,1080,960+h//2))
 a.thumbnail((180,320));im.paste(a,(184*k,419))
im.save(v/'checks.jpg',quality=92)
t=read(v/'thumbnail.json');f=r/'publishing.md'
f.write_text(f.read_text(encoding='utf8').split('## Artwork')[0]+'## Artwork\n\n'+' '.join(t['lines'])+' — '+t['reason']+' '+t['crop_note']+' Frame '+str(t['frame'])+'.\n',encoding='utf8')
save(v/'manifest.json',dict(renderSource='video-engine/src/projects/'+p.name+'-v2',voice=read(p/'audio/aiden.json'),approval='Awaiting owner review',script=(p/'script.txt').as_posix(),comparison='compare.jpg',motion='motion.mp4'))
if (v/'review.md').exists():
 with zipfile.ZipFile(v/(p.name+'-v2.zip'),'w',8) as z:
  for f in [*r.iterdir(),p/'script.txt',v/'manifest.json',v/'compare.jpg',v/'motion.mp4',v/'checks.jpg',v/'review.md']:z.write(f,f.name)
 with zipfile.ZipFile(v/(p.name+'-v2.zip')) as z:assert z.testzip()==None

