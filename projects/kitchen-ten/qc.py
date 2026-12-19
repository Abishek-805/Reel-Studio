from batch import *
import zipfile
from PIL import Image
films=read(Path('video-engine/src/projects/kitchen-ten/films.json'))
for i,(film,p) in enumerate(zip(films,ps)):
 r=p/'renders';n=film['n']+78
 if not (r/'Follow.mp4').exists():continue
 for id in ['YouTube','Follow']:
  mov=r/(id+'.mp4')
  report=r/(id+'-qc.json')
  if report.exists():continue
  probe=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,sample_rate,duration,r_frame_rate','-of','json',mov]))
  video,audio=probe['streams']
  print(p,id,video['nb_frames'],flush=True)
  assert (video['width'],video['height'],video['codec_name'],video['r_frame_rate'],int(video['nb_frames']))==(1080,1920,'h264','30/1',n)
  assert audio['codec_name']=='aac' and audio['sample_rate']=='48000' and abs(float(audio['duration'])-n/30)<.06
  log=sp.run(['ffmpeg','-v','info','-i',mov,'-vn','-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,check=True).stderr.decode(errors='replace')
  stats=json.loads(log[log.rindex('{'):log.rindex('}')+1])
  print(stats['input_i'],stats['input_tp'],flush=True)
  assert float(stats['input_tp'])<=-1
  probe.update(loudness=stats,listening='pending',owner='pending')
  run('ffmpeg','-loglevel','error','-xerror','-threads','2','-i',mov,'-vf','fps=1,scale=90:160,tile=8x5','-frames:v','1','-y',p/'proof'/(id+'.jpg'))
  save(report,probe)
 if 'zip' not in sys.argv:continue
 for name in ['thumbnail-youtube','cover-vertical','cover-instagram-safe']:
  assert Image.open(r/(name+'.png')).size==((1280,720) if name=='thumbnail-youtube' else (1080,1920))
 t=read(p/'thumbnail.json');note=(r/'publishing.md').read_text(encoding='utf8').split('## Artwork')[0]
 (r/'publishing.md').write_text(note+'## Artwork\n\n'+' '.join(t['lines'])+' — '+t['reason']+' '+t['crop_note']+' Frame '+str(t['frame'])+'.\n',encoding='utf8')
 (r/'quality-report.md').write_text('# '+p.name+'\n\n'+str(n)+' frames at 30 fps. Both 1080 x 1920 H.264 / AAC masters decoded. See QC JSON for encoded loudness and peak. Studio voice Aiden, natural speed. Subjective comparison against Popcorn and owner approval remain open. No upload.\n\n'+('Paper towel uses “these forces” to avoid ambiguous pronunciation. Whisper returned a duplicate ten words in 0.12 seconds after the closing line. This was treated as a transcription artefact.' if i==6 else ''),encoding='utf8')
if 'zip' not in sys.argv:sys.exit()
with zipfile.ZipFile(root/'Kitchen-10.zip','w',zipfile.ZIP_STORED) as z:
 z.write(root/'Review.html','Review.html')
 z.write(root/'Measurements.csv','Measurements.csv')
 z.write(root/'Finals.jpg','Finals.jpg')
 for p in ps:
  assert (p/'renders/quality-report.md').exists()
  for f in [*(p/'renders').iterdir(),p/'DIRECTOR.md',p/'script.txt',p/'claim-verification.md']:
   z.write(f,p.name+'/'+f.name)
with zipfile.ZipFile(root/'Kitchen-10.zip') as z:assert z.testzip()==None;print(len(z.namelist()))
q=Path('production/production-queue.json');x=read(q)
for f in x['projects']:
 if f.get('folder') in [p.as_posix() for p in ps]:f.update(status='Awaiting approval',approvalStatus='Full review copies rendered. Listening and owner decision pending.')
save(q,x)
