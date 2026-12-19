"""Local CustomVoice. One connected, fixed-speaker request per project version."""
import subprocess
import tempfile
import numpy as np
from contract import ROOT, read, record, key, digest, check_voice, plan, require
from ming import review


def inspect_native(source):
    x = np.frombuffer(subprocess.check_output([
        'ffmpeg','-v','error','-i',source,'-ar','24000','-ac','1','-f','f32le','-'
    ]), np.float32)
    require(len(x) >= 24000 and np.isfinite(x).all() and np.max(abs(x)) > .01, 'Invalid take')
    energy = np.mean(x[:len(x)//2400*2400].reshape(-1,2400)**2, axis=1)
    parts=np.array_split(energy,3)
    levels=[round(float(10*np.log10(np.percentile(s,80)+1e-10)),2) for s in parts]
    return x,energy,dict(nativeSHA256=digest(source),active_dbfs_by_third=levels,
                         review_tail=levels[0]-levels[-1]>6,listening='pending')


def balance(source, output):
    x,energy,report=inspect_native(source)
    if source.name=='native.wav':
        record(source.parent/'native-review.json',report)
    active = np.array([np.percentile(energy[max(0,i-28):i+29],80) for i in range(len(energy))])
    correction = np.clip(-16-10*np.log10(active+1e-9),-6,11)
    smooth = np.convolve(np.pad(correction,14,mode='edge'),np.ones(29)/29,'valid')
    y = x*10**(np.interp(np.arange(len(x))/2400,np.arange(len(smooth)),smooth)/20)
    subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-',
                    '-af','alimiter=limit=0.86:level=0:latency=1',output],
                   input=y.astype('f4').tobytes(),check=True)


def produce(folder):
    folder = folder.resolve()
    from director import gate
    gate(folder)
    cfg = read(ROOT/'production/voice-profile.json')
    direction = read(folder/'narration-direction.json')
    review(folder)
    plan(folder)
    check_voice(cfg,direction)
    require(cfg.get('speaker')=='aiden','Wrong production profile')
    script = folder/'script.txt'
    audio = folder/'audio'
    audio.mkdir(exist_ok=True)
    dry, receipt = audio/'dry.wav', audio/'aiden.json'
    meta = dict(cache_key=key(cfg,direction),script_hash=digest(script))
    if dry.exists():
        require(read(receipt)==dict(meta,voice_hash=digest(dry)),'Version changed take')
        print('Verified Aiden take',dry)
        return
    model = ROOT/next(k for k in cfg['files'] if k.endswith('.gguf'))
    exe = ROOT/'.cache/qvoice/win/speech.exe'
    spoken=' '.join(script.read_text(encoding='utf-8-sig').split())
    with tempfile.TemporaryDirectory(dir=audio) as tmp:
        raw = audio/'native.wav'
        require(not raw.exists(),'Version the existing raw take')
        subprocess.run([exe,'tts',model,'--device','Vulkan0','--voice','aiden','--language','en',
                        '--instructions',direction['instruction'],'--seed',str(cfg['seed']),'-v',
                        '-o',raw,spoken],cwd=exe.parent,check=True)
        candidate = type(folder)(tmp)/'balanced.wav'
        balance(raw,candidate)
        candidate.rename(dry)
        record(receipt,dict(meta,voice_hash=digest(dry)))
