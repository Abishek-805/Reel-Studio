"""Build fixed 60 frame engagement stems from local CC0 recordings."""
import subprocess as sp
from pathlib import Path
import array,json,hashlib,sys
root=Path('assets/sound-effects/field')
index=json.loads((root/'index.json').read_text(encoding='utf8'))
def run(*args):
    return sp.check_output(['ffmpeg','-v','error','-y',*map(str,args)])
def stem(follow):
    mix=array.array('h',[0])*96000
    for name,frame,length,level in [('sweep',0,.24,.062),('popcorn',13,.10,.13),('gear',23,.065,.11),('drop',30,.39,.095)]:
        if follow and frame==30: continue
        path=root/(name+'.mp3')
        assert index[name]['license']=='cc0' and hashlib.sha256(path.read_bytes()).hexdigest()==index[name]['sha256']
        raw=array.array('h',run('-i',path,'-t',8,'-ar',48000,'-ac',1,'-f','s16le','-'))
        peak=max(range(len(raw)),key=lambda i:abs(raw[i]))
        start=max(0,peak-int(48000*(.12 if frame==0 else .004)))
        size=int(length*48000)
        for i,value in enumerate(raw[start:start+size]):
            mix[1600*frame+i]=int(value*level*32767/abs(raw[peak])*min(1,i/72,(size-i)/960))
    return mix
if __name__=='__main__':
    base,out,frames=sys.argv[1:4]
    follow='--follow' in sys.argv
    samples=int(frames)*1600
    if samples<96000: raise ValueError('Shorter than closing card')
    raw=array.array('h',run('-i',base,'-ar',48000,'-ac',2,'-f','s16le','-'))
    if len(raw)>samples*2: raise ValueError('Would truncate master')
    raw.extend(array.array('h',[0])*(2*samples-len(raw)))
    for i,value in enumerate(stem(follow)):
        for ch in (0,1):
            j=2*(samples-96000+i)+ch
            raw[j]+=value
    sp.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','48000','-ac','2','-i','-',out],input=raw.tobytes(),check=True)
