from batch import *
i=int(sys.argv[1])-1
p=ps[i];v=p/'v2';source=Path('video-engine/src/projects');s=source/'kitchen-ten';t=source/(p.name+'-v2')
t.mkdir(exist_ok=True)
for d in ['renders','proof']: (v/d).mkdir(exist_ok=True,parents=True)
film=read(s/'films.json')[i]
save(t/'films.json',[film])
entry=(s/'Entry.tsx').read_text().replace("import {Art} from './Art';","import {Scene} from './Scenes';").replace('<Art index={index} f={f} b={b} u={u}/>','<Scene f={f} b={b} u={u}/>')
(t/'Entry.tsx').write_text(entry)
render=(s/'render.cjs').read_text().replace("film.folder+'/',r","film.folder+'/v2/',r")
render=render.replace('for(const b of [0,1,2,3,4,5,6]){','for(const b of require("./poses.json")){').replace('Math.round(.43*film.starts[b]+.57*film.starts[b+1])','b').replace("scale:[0,3,6].includes(b)?1:.33","scale:1")
render=render.replace("'public/'+film.folder+'/'+id+'.wav'","dest+'../renders/'+id+'.mp4'").replace("'1:a','-c:v','copy','-c:a','aac','-ar','48000','-b:a','192k'","'1:a','-c','copy'")
(t/'render.cjs').write_text(render)
cover=(s/'covers.cjs').read_text().replace("film.folder+'/',r","film.folder+'/v2/',r")
(t/'covers.cjs').write_text(cover)
for f in ['YouTube.srt','Follow.srt','YouTube.txt','Follow.txt','publishing.md']:shutil.copyfile(p/'renders'/f,v/'renders'/f)
c=read(p/'thumbnail.json')
c.update(frame=[36,287,257,771][i],reason=['The bright vein leads from the fingers to the leaf tip.','Gas pockets inside the shard explain the crackle.','The clinging bubbles show what lifts the raisin.','The speckled egg breaks the surface in salt water.'][i])
save(v/'thumbnail.json',c)
frames=[[36,124,162,178,184,190,212,265,347,441,579,655,695,770],[15,57,121,287,423,541,606,662,715,813],[29,89,158,257,421,544,604,621,691,798],[12,43,88,162,262,411,529,631,755,771]][i]
save(t/'poses.json',frames)

