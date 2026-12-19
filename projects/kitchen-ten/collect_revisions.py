from batch import *
import zipfile
from PIL import Image
selected=[]
for k,p in enumerate(ps):
 v=p/'v2'
 recent=(v/(p.name+'-v2.zip')).exists()
 selected.append(recent)
r=read(Path('production/production-queue.json'))
for p,new in zip(ps,selected):
 if not new:continue
 x=next(c for c in r['projects'] if c.get('folder')==p.as_posix())
 x.update(status='Awaiting approval',currentVersion='v2',approvalStatus='Separate revision, owner listening and visual approval pending.',proofPath=(p/'v2/compare.jpg').as_posix())
save(Path('production/production-queue.json'),r)
gallery=(root/'Watch.html').read_text(encoding='utf8')
archive=(root/'Review.html').read_text(encoding='utf8')
for p,new in zip(ps,selected):
 if new:gallery=gallery.replace('"'+p.name+'"','"'+p.name+'/v2"')
(root/'Watch-revisions.html').write_text(gallery,encoding='utf8')
with zipfile.ZipFile(root/'Kitchen-review-2.zip','w',zipfile.ZIP_STORED) as z:
 z.writestr('Review.html',archive)
 z.write(root/'Measurements.csv','Measurements.csv')
 for i,(p,new) in enumerate(zip(ps,selected)):
  d=p/'v2' if new else p
  for f in [*(d/'renders').iterdir(),p/'DIRECTOR.md',p/'script.txt',p/'claim-verification.md',d/'review.md',d/'compare.jpg',d/'motion.mp4',d/'checks.jpg']:
   if f.is_file():z.write(f,p.name+'/'+f.name)
with zipfile.ZipFile(root/'Kitchen-review-2.zip') as z:
 assert z.testzip()==None
 for p in ps:
  for name in ('YouTube.mp4','Follow.mp4','thumbnail-youtube.png','cover-instagram-safe.png','cover-vertical.png','Follow.srt','YouTube.srt','publishing.md'):
   assert p.name+'/'+name in z.namelist()
 print('V2',selected,len(z.namelist()))

