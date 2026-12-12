"""Local evidence only. No emotion inference or upload."""
import argparse
import json
import subprocess
from pathlib import Path

import numpy as np


def signal(path):
    pcm = subprocess.check_output(["ffmpeg","-v","error","-i",str(path),"-ac","1",
                                   "-ar","16000","-f","f32le","-"])
    x = np.frombuffer(pcm, dtype="<f4")
    if len(x)<1600 or not np.isfinite(x).all() or np.max(abs(x))<.001:
        raise ValueError("Invalid or silent audio")
    return x


def contour(x):
    # 50 ms analysis window, 10 ms step. Normalized autocorrelation for voiced frames.
    frames = np.lib.stride_tricks.sliding_window_view(x,800)[::160]
    rms = 20*np.log10(np.maximum(1e-7,np.mean(frames**2,axis=1)**.5))
    pitch = np.full(len(frames),np.nan)
    for i in np.where(rms>max(-52,np.percentile(rms,90)-29))[0]:
        v = frames[i]-frames[i].mean()
        ac = np.correlate(v,v,"full")[799:]
        if ac[0]<1e-7:
            continue
        peaks = np.where((ac[44:267]>ac[43:266]) & (ac[44:267]>=ac[45:268]))[0]+44
        if len(peaks) and max(ac[peaks])>.38*ac[0]:
            lag=next(k for k in peaks if ac[k]>=.92*max(ac[peaks]))
            pitch[i]=16000/lag
    return np.arange(len(frames))*.01+.025, pitch, rms


def review(path, raw, cues):
    x=signal(path)
    t,f0,db=contour(x)
    if not np.isfinite(f0).any():
        raise ValueError("No measurable voiced frames")
    def median(mask):
        v=f0[mask & np.isfinite(f0)]
        return round(float(np.median(v)),1) if len(v)>=3 else None
    beats=[]
    flags=[]
    falling=0
    for i,c in enumerate(cues):
        a,b=c["start_s"],c["end_s"]
        if not 0<=a<b<=len(x)/16000+.15:
            raise ValueError("Cue outside audio")
        mask=(t>=a)&(t<b)
        last=median(mask & (t>=b-.21))
        prev=median(mask & (t>=b-.49) & (t<b-.21))
        delta=round(float(12*np.log2(last/prev)),1) if last and prev else None
        falling=falling+1 if delta is not None and delta < -1 else 0
        gap=round(cues[i+1]["start_s"]-b,3) if i+1<len(cues) else None
        accents=[]
        for w in raw["raw_words"]:
            if a<=w["start"]<b and w["word"].strip(" .,?!").lower() in [s.lower() for s in c["emphasize"]]:
                part=(t>=w["start"])&(t<w["end"])
                if part.any():
                    accents.append(dict(word=w["word"],start=w["start"],hz=median(part),
                        relative_dB=round(float(np.percentile(db[part],80)-np.percentile(db[mask],80)),1)))
        beats.append(dict(start_s=a,end_s=b,intent=c["emotion"],median_hz=median(mask),
            voiced_end_change_semitones=delta,gap_s=gap,accents=accents,
            active_dBFS=round(float(np.percentile(db[mask],80)),1)))
        def note(obs,goal,fix):
            flags.append(dict(start_s=a,end_s=b,observed=obs,desired=goal,severity="review",
                              confidence="acoustic proxy",fix=fix))
        if gap and gap>c["pause_after"]+.55:
            note(f"Gap {gap}s","Connected delivery","Inspect join and shorten added silence if audible")
        if falling>=3:
            note("Three or more descending tails","Varied phrasing","Review the previous three passages together")
        if c["text"].endswith("?") and delta is not None and delta<-3:
            note("Descending question","Intentional question contour","Check if the question reads naturally before rewriting")
    return dict(audio=str(path),duration_s=round(len(x)/16000,3),
                f0_p10_50_90_hz=np.nanpercentile(f0,[10,50,90]).round(1).tolist(),
                beats=beats,observations=flags,acoustics="pass",listening="unverified",
                pending=["curiosity","confidence","surprise","emotion match","natural transitions",
                         "pronunciation","identity consistency","acting","mix balance"])


if __name__=="__main__":
    cli=argparse.ArgumentParser()
    for key in ("audio","raw","direction","out"):
        cli.add_argument(key,type=Path)
    args=cli.parse_args()
    data=review(args.audio,json.loads(args.raw.read_text(encoding="utf8")),
                json.loads(args.direction.read_text(encoding="utf8"))["cues"])
    args.out.write_text(json.dumps(data,indent=2,allow_nan=False),encoding="utf8")
    print(data["f0_p10_50_90_hz"],data["observations"])
