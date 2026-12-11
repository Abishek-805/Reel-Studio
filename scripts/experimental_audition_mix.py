"""Two-pass loudness matched complete takes, raw verification required first."""
import argparse
import json
from pathlib import Path
import re
import subprocess
import wave

ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser()
parser.add_argument('config',type=Path)
args=parser.parse_args()
config=json.loads(args.config.read_text(encoding='utf-8'))
out=ROOT/config['output']
out.parent.mkdir(parents=True,exist_ok=True)
tracks=[]
with wave.open(str(out),'wb') as joined:
    joined.setnchannels(1);joined.setsampwidth(2);joined.setframerate(48000)
    position=0.0
    for index,take in enumerate(config['takes']):
        verification=json.loads((ROOT/take['verification']).read_text())['completeness']
        if verification['coverage']<.85 or verification['max_missing_run']>=3:
            raise RuntimeError(f"Unverified/incomplete take: {take['name']}")
        source=ROOT/take['file']
        analysis=subprocess.run(['ffmpeg','-nostdin','-hide_banner','-i',str(source),
            '-af','loudnorm=I=-16:TP=-2:LRA=20:print_format=json','-f','null','NUL'],capture_output=True,text=True,check=True)
        stats=json.loads(re.findall(r'\{[^{}]+\}',analysis.stderr)[-1])
        normal=out.parent/f'audition-normalized-{index:02d}.wav'
        settings=(f"loudnorm=I=-16:TP=-2:LRA=20:measured_I={stats['input_i']}:"
            f"measured_TP={stats['input_tp']}:measured_LRA={stats['input_lra']}:"
            f"measured_thresh={stats['input_thresh']}:offset={stats['target_offset']}:linear=true")
        subprocess.run(['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y','-i',str(source),
            '-af',settings,'-ar','48000','-ac','1','-c:a','pcm_s16le',str(normal)],check=True)
        with wave.open(str(normal),'rb') as audio:
            duration=audio.getnframes()/audio.getframerate()
            joined.writeframes(audio.readframes(audio.getnframes()))
        tracks.append({**take,'start_seconds':position,'end_seconds':position+duration,
                       'normalization':stats,'human_review':'required; no automatic maturity/expression score'})
        position+=duration
        if index<len(config['takes'])-1:
            joined.writeframes(bytes(48000*2));position+=1
out.with_suffix('.json').write_text(json.dumps({'target_lufs':-16,'true_peak_target_db':-2,
    'gap_seconds':1,'tracks':tracks},indent=2),encoding='utf-8')
print(out)
