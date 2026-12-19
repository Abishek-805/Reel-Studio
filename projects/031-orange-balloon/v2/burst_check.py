"""Track saturated blue foreground at the frame edges during the opening rupture."""
import argparse, subprocess, json
import numpy as np

def edges(rgb,margin=18):
    r,g,b=rgb.astype(np.int16).transpose(2,0,1)
    mask=(b>86)&(b-r>55)&(b-g>32)
    cols=np.flatnonzero(mask.sum(axis=0)>=3)
    if not len(cols):return None
    return (int(cols[0]),int(mask.shape[1]-1-cols[-1]),bool(cols[0]<margin or cols[-1]>=mask.shape[1]-margin))

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('video')
    p.add_argument('--first',type=int,default=49)
    p.add_argument('--last',type=int,default=80)
    args=p.parse_args()
    a=np.zeros((10,1080,3),dtype=np.uint8)
    a[1:6,0:4,2]=180
    assert edges(a)[2] and edges(a[:,::-1])[2] and not edges(np.roll(a,200,axis=1))[2]
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',args.video,'-vf',f'trim=start_frame={args.first}:end_frame={args.last+1},crop=1080:920:0:300','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','-'])
    frames=np.frombuffer(raw,np.uint8).reshape(args.last-args.first+1,920,1080,3)
    result={i+args.first:edges(frame) for i,frame in enumerate(frames)}
    if not any(result.values()):raise ValueError('No foreground detected. Review mask.')
    print(json.dumps(dict(left_right_warning=result,review=[i for i,r in result.items() if r and r[2]])))
