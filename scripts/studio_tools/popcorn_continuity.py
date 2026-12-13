"""Popcorn continuity pilot. Run locally with the studio Python from repository root."""
from pathlib import Path
import subprocess as sp
import sys, os, shutil, wave
from ming import review
from contract import check_voice, key, digest, record, read, plan

p = Path('projects/010-popcorn')
v = p/'v8'
audio = v/'audio'
anchor = p/'audition-original/popcorn-100.wav'
cfg = read(Path('production/voice-profile.json'))
d = read(p/'narration-direction.json')
review(p)
plan(p)
check_voice(cfg, d)
words = (p/'script.txt').read_text().split()
assert words[:35] == (anchor.parent/'script.txt').read_text().split()
assert digest(anchor) == '52c2f6756a6d0c3dbbb23ca0b7884095e79fa573e0a749e70f4b801ba4a83f03'
audio.mkdir(parents=True,exist_ok=False)
for name in ['script.txt','first-watch.json','claim-verification.md','research.md','assets-manifest.json']:
    shutil.copy(p/name,v/name)
d['instruction'] = 'Reuse approved opening verbatim. Continue from sample 3 with calibration direction.'
d['cues'][0].update(mode='fixed-opening',reference_sha256=digest(anchor))
d['cues'][3].update(mode='FREEFORM',raw_text=True,reference_sha256=digest(anchor))
d["instruction"] = cfg["calibration_instruction"]
d["cues"][6].update(passage_instruction="Explain the last step slowly and clearly, with a warm smile. Give the last line room to land.",mode="FREEFORM",raw_text=True,reference_sha256=digest(anchor))
record(v/'narration-direction.json',d)
review(v)
plan(v)
cache = Path('.cache/ming-local')
runtime = cache/('Ming-3.0-tts-'+cfg['runtime_revision'])
env = dict(os.environ,HF_HUB_OFFLINE='1',PYTHONUTF8='1')
segments = []
for lo,hi in [(35,62),(62,91)]:
    tail = audio/f'passage-{lo}.wav'
    if tail.exists():
        raise FileExistsError('Preserve existing take')
    instruction = d["instruction"] if lo == 35 else d["cues"][6]["passage_instruction"]
    sp.run([cache/'venv/Scripts/python.exe',runtime/'infer.py','--model_path',cache/'weights',
            '--output',tail,'--text',' '.join(words[lo:hi]),'--task','FREEFORM','--instruction',instruction,'--instruction_schema','en','--raw_text',
            '--seed','1895','--prompt_wav_path',anchor,'--prompt_text',' '.join(words[:35]),
            '--use_spk_emb','--max_decode_steps','400','--temperature','0','--cfg','2','--sigma','0.25'],
           check=True,env=env)
    import numpy as np
    # Estimate active speech level over four seconds, smoothing across one second either side.
    x = np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',tail,'-ar','24000','-ac','1','-f','f32le','-']),np.float32)
    a = np.mean(x[:len(x)//2400*2400].reshape(-1,2400)**2,1)
    g = np.array([np.percentile(a[max(0,i-20):i+21],80) for i in range(len(a))])
    db = np.clip(-15.5-10*np.log10(g+1e-9),-6,13)
    db = np.convolve(np.pad(db,10,mode='edge'),np.ones(21)/21,'valid')
    y = x*10**(np.interp(np.arange(len(x))/2400,np.arange(len(db)),db)/20)
    pcm = sp.check_output(['ffmpeg','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-',
                           '-af','alimiter=limit=0.88:level=0:latency=1','-f','s16le','-'],input=y.astype('f4').tobytes())
    segments.append(pcm)
pcm = b''.join(segments)
with wave.open(str(anchor)) as src, wave.open(str(audio/'dry.wav'),'wb') as dest:
    assert (src.getframerate(),src.getnchannels(),src.getsampwidth()) == (24000,1,2)
    dest.setparams(src.getparams())
    dest.writeframes(src.readframes(src.getnframes()))
    dest.writeframes(pcm)
record(audio/'ming.json',dict(cache_key=key(cfg,d),script_hash=digest(v/'script.txt'),voice_hash=digest(audio/'dry.wav')))
sp.run([sys.executable,'scripts/experimental_whisper.py','--device','cuda','--audio',audio/'dry.wav',
        '--script',v/'script.txt','--out',audio/'raw.json'],check=True,env=env)
