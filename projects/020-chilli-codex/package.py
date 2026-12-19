from pathlib import Path
import json,zipfile,hashlib,subprocess
p=Path('projects/020-chilli-codex');r=p/'renders'
(r/'quality-report.md').write_text("""# Chilli ice cream | Comparison cut 020
Both masters are 918 frames at 30 fps. 1080 x 1920 H.264 with 48 kHz AAC. YouTube measured -15.6 LUFS and -2.7 dBTP. Follow measured -15.4 LUFS and -3.4 dBTP.
## Review
- Opening 0-4.6s. Cold scoop and warmth marks pose the question. A glossy pepper enters. Flakes settle on the scoop.
- Reaction 5.3-9.7s. Studio 016 shop and character redrawn in part for this performance. The spoon reaches the mouth. The eyes close and cheek warms. The mouth fills the frame.
- Mechanism 9.7-20.3s. Heat opens the channel. The pepper interior reveals the chemical. The same gate opens on contact. Schematic shapes do not model molecular structure.
- Payoff 20.4-28s. The signal reaches the brain. A matching spoon returns. Snowflakes and heat waves share the same shot.
- Closing 28-30.6s. Separate engagement cards. Subscribe speech on YouTube only. Approved StudioMaster integrity checked. Sampled both cuts at one-second intervals. Both thumbnail layouts and centered square, 4:5 and 3:4 Instagram crops inspected. Square crop omits the small wordmark.
- One natural-speed Aiden pass, seed 1895. Local Whisper recovered the script with chili/chilli and Chili's/chillies spelling differences. Pauses up to 0.86s flagged between phrases. Vocal identity, performance and mix by ear remain unverified. No aggregate creative score or owner approval claimed. No publication.
""",encoding='utf8')
for id in ['YouTube','Follow']:
 info=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,sample_rate,duration,r_frame_rate','-of','json',str(r/(id+'.mp4'))]))
 assert info['streams'][0]['nb_frames']=='918'
 assert (r/(id+'.txt')).read_text().lower().split()==((p/'script.txt').read_text()+(' Stay curious. Subscribe for more.' if id=='YouTube' else '')).lower().split()
 (r/(id+'-qc.json')).write_text(json.dumps(info,indent=2))
z=p/'Chilli-Codex.zip'
with zipfile.ZipFile(z,'w',8) as a:
 for f in [*r.iterdir(),p/'script.txt',p/'research.md']:
  if f.is_file() and not f.stem.isdigit():a.write(f,f.name)
with zipfile.ZipFile(z) as a:assert a.testzip() is None;print(len(a.namelist()),z.stat().st_size)
q=Path('production/production-queue.json');d=json.loads(q.read_text(encoding='utf-8-sig'));next(x for x in d['projects'] if x['projectId']=='020').update(status='Awaiting approval',approvalStatus='Independent full comparison. Listening and owner review pending.');q.write_text(json.dumps(d,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
