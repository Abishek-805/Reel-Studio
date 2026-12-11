"""Original underwater mix: restrained score, reveal ducking, collapse-led impact."""
from pathlib import Path
import subprocess
import numpy as np
from sound_design import synth_ambient_bed, synth_claw_snap, synth_whoosh, write_wav_mono, SAMPLE_RATE

ROOT=Path(__file__).resolve().parent.parent
out=ROOT/'experiments/cinematic-v1/artifacts'
duration=13.4
time=np.arange(int(duration*SAMPLE_RATE))/SAMPLE_RATE
score=synth_ambient_bed(duration,mood='curiosity')
duck=np.ones(len(score),dtype=np.float32)
for impact in [1.68,12.86]:
    duck*=np.interp(time,[0,impact-.35,impact-.08,impact+.06,impact+.35,duration],[1,1,.22,.22,1,1])
write_wav_mono(out/'opening-score.wav',score*duck)
rng=np.random.default_rng(60301)
noise=rng.normal(0,.12,len(time)).astype(np.float32)
write_wav_mono(out/'opening-water.wav',noise)
write_wav_mono(out/'opening-impact.wav',synth_claw_snap())
write_wav_mono(out/'opening-jet.wav',synth_whoosh())
filters=[
 '[0:a]atrim=1:14.26,asetpts=PTS-STARTPTS,highpass=f=75,equalizer=f=2600:t=q:w=1:g=1,acompressor=threshold=0.12:ratio=1.6:attack=12:release=120,loudnorm=I=-16:TP=-2:LRA=11,apad=whole_dur=13.4[vo]',
 '[1:a]volume=0.11[score]',
 '[2:a]lowpass=f=800,highpass=f=110,volume=0.12[water]',
 '[3:a]adelay=1680:all=1,volume=0.18[hit1]',
 '[4:a]adelay=12860:all=1,volume=0.16[hit2]',
 '[5:a]adelay=5550:all=1,volume=0.055[jet]',
 '[vo][score][water][hit1][hit2][jet]amix=inputs=6:normalize=0:duration=first,volume=1.1dB,alimiter=limit=0.84:level=false,afade=t=out:st=13.25:d=0.15[mix]']
command=['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y']
for file in [out/'qwen-ryan.wav',out/'opening-score.wav',out/'opening-water.wav',out/'opening-impact.wav',out/'opening-impact.wav',out/'opening-jet.wav']:
    command+=['-i',str(file)]
command+=['-filter_complex',';'.join(filters),'-map','[mix]','-t','13.4','-ar','48000','-ac','2','-c:a','pcm_s16le',str(ROOT/'video-engine/public/pistol-shrimp-cinematic-experimental/opening.wav')]
subprocess.run(command,check=True)
