"""Run with system Python. Compare sampled motion before and after global affine compensation."""
import cv2 as cv, numpy as np,sys,json,hashlib
from pathlib import Path
def measure(a,b):
    pts=cv.goodFeaturesToTrack(a,350,.01,5)
    raw=float(cv.absdiff(a,b).mean())
    if pts is None or len(pts)<8:return raw,None
    target,ok,_=cv.calcOpticalFlowPyrLK(a,b,pts,None)
    valid=ok.ravel()>0
    if valid.sum()<8:return raw,None
    M,_=cv.estimateAffinePartial2D(pts[valid],target[valid])
    if M is None:return raw,None
    warp=cv.warpAffine(a,M,a.shape[::-1],borderMode=cv.BORDER_REPLICATE)
    return raw,float(cv.absdiff(warp,b)[10:-10,10:-10].mean())
def check(board,video,out):
    out.mkdir(exist_ok=True,parents=True)
    cap=cv.VideoCapture(str(video))
    if abs(cap.get(cv.CAP_PROP_FPS)-30)>.01:raise ValueError('Expected 30 fps')
    shots=json.loads(board.read_bytes())['scenes']
    report=[]
    cursor=0
    for s in shots:
        start,end=s['startFrame'],s['endFrame']
        events=s['keys']
        frames={start,(start+end)//2,end-1,*[e['frame'] for e in events]}
        if start!=cursor or not all(start<=i<end for i in frames):raise ValueError('Invalid range')
        prev=None
        changes=[]
        images=[]
        for i in range(start,end):
            ok,img=cap.read()
            if not ok:raise ValueError(f'Missing frame {i}')
            if i in frames:
                name=f'frame-{i:04}.jpg'
                if not cv.imwrite(str(out/name),img):raise IOError(name)
                images.append(name)
            if (i-start)%5==0:
                gray=cv.cvtColor(cv.resize(img,(180,320)),cv.COLOR_BGR2GRAY)
                if prev is not None:changes.append(measure(prev,gray))
                prev=gray
        raw=np.mean([x for x,y in changes]) if changes else 0
        ratios=[y/x for x,y in changes if y is not None and x>1]
        flags=[]
        if raw<.8:flags.append('possibly static')
        if not ratios:flags.append('insufficient camera evidence')
        elif np.median(ratios)<.32:flags.append('possibly camera dominated')
        report.append(dict(scene=s['sceneId'],states=[s['before'],s['after']],events=events,frames=images,change=round(float(raw),3),residualRatio=round(float(np.median(ratios)),3) if ratios else None,flags=flags))
        cursor=end
    if cap.read()[0]:raise ValueError('Unplanned frames')
    cap.release()
    def digest(path):
        with path.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
    result=dict(video=digest(video),board=digest(board),status='Owner inspection required',shots=report)
    (out/'motion.json').write_text(json.dumps(result,indent=2))
    return result
if __name__=='__main__':check(*map(Path,sys.argv[1:]))

