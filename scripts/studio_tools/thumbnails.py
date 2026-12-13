"""Render delivery artwork independently of the approved movie."""
import base64
import json
from pathlib import Path
import subprocess as sp
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[2]
ENGINE = ROOT / 'video-engine'


def capture(*cmd):
    return sp.check_output(list(map(str, cmd)), cwd=ROOT)


def probe(path):
    return json.loads(capture('ffprobe','-v','error','-select_streams','v:0',
        '-show_entries','stream=width,height,nb_frames,codec_name','-of','json',path))['streams'][0]


def create(folder, video, publishing, dest):
    config = json.loads((folder/'thumbnail.json').read_text(encoding='utf-8-sig'))
    video = video.resolve()
    source = probe(video)
    if (source['width'],source['height']) != (1080,1920):
        raise ValueError('Expected 1080x1920 master')
    if not config['reason'].strip() or not publishing.is_file():
        raise ValueError('Supply the hook rationale and publishing file')
    portrait={**config, **config.get('vertical',{})}
    options=config.get('alternate_texts',[])
    if not options or any(not 2<=len(t.split())<=5 for t in options):
        raise ValueError('Supply alternate_texts with 2–5 words per hook')
    if not config.get('vertical',{}).get('reason','').strip() or not config.get('crop_note','').strip():
        raise ValueError('Explain the portrait composition and crop check')
    jobs = [('thumbnail-youtube','Landscape',config),('cover-vertical','Portrait',portrait)]
    for key,name,layout in [('instagram','cover-instagram-safe','Portrait'),('alternate','thumbnail-alt','Landscape')]:
        if config.get(key):
            jobs.append((name,layout,{**(portrait if key=="instagram" else config),**config[key]}))
    dest.mkdir(parents=True, exist_ok=True)
    outputs = {}
    frames = {}
    with tempfile.TemporaryDirectory() as temp:
        props = Path(temp)/'props.json'
        for name,layout,spec in jobs:
            lines = spec['lines']
            if len(lines)!=2 or not all(s.strip() for s in lines) or not 2<=len(' '.join(lines).split())<=5:
                raise ValueError('Use two nonempty lines totalling 2–5 words')
            frame = spec['frame']
            if type(frame)!=int or not 0<=frame<int(source['nb_frames']):
                raise ValueError('Choose a valid zero-based focal frame')
            if frame not in frames:
                png = capture('ffmpeg','-v','error','-i',video,'-vf',fr'select=eq(n\,{frame})',
                              '-frames:v','1','-f','image2pipe','-vcodec','png','-')
                frames[frame]='data:image/png;base64,'+base64.b64encode(png).decode()
            x,y=spec['focus']
            scale=spec.get('scale',1)
            if not (0<=x<1080 and 0<=y<1920 and .5<=scale<=3):
                raise ValueError('Invalid focus or scale')
            props.write_text(json.dumps(dict(art=frames[frame],topLine=lines[0],bottomLine=lines[1],
                                             focusX=x,focusY=y,scale=scale)))
            out=Path(temp)/(name+'.png')
            sp.run(['node','node_modules/@remotion/cli/remotion-cli.js','still','src/Thumbnail.tsx',
                    layout,str(out),'--props='+str(props),'--image-format=png','--log=error'],cwd=ENGINE,check=True)
            info=probe(out)
            expected=(1280,720) if layout=='Landscape' else (1080,1920)
            if info['codec_name']!='png' or (info['width'],info['height'])!=expected:
                raise ValueError('Incorrect PNG output')
            outputs[name]=out.read_bytes()
        for name,data in outputs.items():
            (dest/(name+'.png')).write_bytes(data)
    start='<!-- studio-artwork -->'
    end='<!-- /studio-artwork -->'
    text=publishing.read_text(encoding='utf-8-sig')
    if start in text:
        prefix,rest=text.split(start,1)
        _,suffix=rest.split(end,1)
        text=prefix.rstrip()+'\n'+suffix.lstrip()
    note=[start,'## Thumbnail and cover', '', ' '.join(config['lines'])+' — '+config['reason'],
          '', 'Vertical cover · '+' '.join(portrait['lines'])+' — '+portrait['reason'],
          '', 'Alternate hooks · '+' / '.join(options),
          '', config['crop_note'], '']
    for name,_,spec in jobs:
        note.append(f"- {name}.png · {' '.join(spec['lines'])} · frame {spec['frame']}")
    publishing.write_text(text.rstrip()+'\n\n'+'\n'.join(note+[end,'']),encoding='utf8')
    return {name:dest/(name+'.png') for name in outputs}


if __name__=='__main__':
    create(*(Path(arg).resolve() for arg in sys.argv[1:]))
