"""Inspect encoded foreground margins, e.g. VIDEO --frames 49 80 --band 300 1220 --color blue."""
import argparse,json,subprocess
import numpy as np

def screen(frame,color,margin,minimum,contrast):
    channels=frame.astype(np.int16)
    ch=['red','green','blue'].index(color)
    foreground=channels[:,:,ch]
    mask=(foreground>=minimum)&(foreground-np.max(np.delete(channels,ch,axis=2),axis=2)>=contrast)
    cols=np.flatnonzero(mask.sum(axis=0)>=3)
    if not cols.size:return None
    a,b=int(cols[0]),int(frame.shape[1]-cols[-1]-1)
    return dict(left=a,right=b,review=min(a,b)<margin)

def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('video')
    cli.add_argument('--frames',type=int,nargs=2,required=True)
    cli.add_argument('--band',type=int,nargs=2,default=[0,1920])
    cli.add_argument('--color',choices=['red','green','blue'],required=True)
    cli.add_argument('--margin',type=int,default=18)
    cli.add_argument('--minimum',type=int,default=87)
    cli.add_argument('--contrast',type=int,default=33)
    a=cli.parse_args()
    start,end=a.frames
    top,bottom=a.band
    if not (0<=start<=end and 0<=top<bottom<=1920 and 0<a.margin<540):cli.error('Invalid range')
    cmd=['ffmpeg','-v','error','-i',a.video,'-vf',f'trim=start_frame={start}:end_frame={end+1},scale=1080:1920,format=rgb24,crop=1080:{bottom-top}:0:{top}','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','-']
    frames={}
    with subprocess.Popen(cmd,stdout=subprocess.PIPE) as proc:
        for f in range(start,end+1):
            raw=proc.stdout.read(1080*(bottom-top)*3)
            if len(raw)!=1080*(bottom-top)*3:raise ValueError('Incomplete video')
            frames[f]=screen(np.frombuffer(raw,np.uint8).reshape(-1,1080,3),a.color,a.margin,a.minimum,a.contrast)
        if proc.wait():raise RuntimeError('Decoder failed')
    flagged=[f for f,r in frames.items() if r and r['review']]
    print(json.dumps(dict(frames=frames,review=flagged,undetected=[f for f,r in frames.items() if not r])))
    if not any(frames.values()):raise SystemExit('No foreground detected. Review bounds and mask.')
    if flagged:raise SystemExit('Review edge contacts before delivery.')
if __name__=='__main__':main()
