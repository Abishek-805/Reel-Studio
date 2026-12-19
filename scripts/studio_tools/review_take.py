"""From studio root use .venv/Scripts/python.exe -B scripts/studio_tools/review_take.py PROJECT"""
import sys,re,json,hashlib,subprocess
from pathlib import Path
p=Path(sys.argv[1]).resolve()
def read(path):return json.loads((p/path).read_text(encoding='utf-8-sig'))
def digest(path):return hashlib.sha256((p/path).read_bytes()).hexdigest()
def tokens(s):return re.findall(r"[a-z0-9]+",s.lower().replace("’","").replace("'",""))
receipt=read('audio/aiden.json')
if receipt['voice_hash']!=digest('audio/dry.wav') or receipt['script_hash']!=digest('script.txt'):raise SystemExit('Hold: changed recording or script')
d=read('narration-direction.json')
raw=read('audio/raw.json')['raw_words']
i=0
for c in d['cues']:
 start=i
 goal=tokens(c['text'])
 actual=[]
 while i<len(raw) and len(actual)<len(goal):
  actual+=tokens(raw[i]['word'])
  i+=1
 if not goal or actual!=goal:raise SystemExit('Hold: inspect recognition at '+str(start))
 c.update(start_s=raw[start]['start'],end_s=raw[i-1]['end'])
 print(c['start_s'],c['end_s'],c['text'])
if i!=len(raw):raise SystemExit('Hold: extra speech')
out=p/'listening-review'
out.mkdir(exist_ok=True)
timed=out/'timed.json'
timed.write_text(json.dumps(d,indent=2),encoding='utf8')
subprocess.run([sys.executable,'-B','scripts/studio_tools/performance.py',p/'audio/dry.wav',p/'audio/raw.json',timed,out/'performance.json'],check=True)
form=out/(receipt['voice_hash']+'.md')
if not form.exists():
 form.write_text('# Listening review — HOLD\n\nRecording SHA-256 '+receipt['voice_hash']+'\n\n'+''.join('- '+q+' — pending\n' for q in ['Popcorn and Raisins identity comparison','First listen without images','Stress, phrasing and pronunciation by timestamp','Drop in projection or speaker change','Final syllable and CTA transition','Explicit owner selection and date','Separate platform mix review'])+'\n'+''.join(f"- {c['start_s']} to {c['end_s']} s · {c['emotion']} · {c['visual_sync']} · {c['text']}\n" for c in d['cues']),encoding='utf8')
print('Measurements only. Owner selection required.')
