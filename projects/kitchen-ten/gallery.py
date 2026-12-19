from batch import *
titles=[(p/'DIRECTOR.md').read_text(encoding='utf8').splitlines()[0].split('· ')[1] for p in ps]
items=json.dumps([dict(folder=p.name,title=t) for p,t in zip(ps,titles)])
html="""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>UnknownEnergy • Kitchen science</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#091725;color:#f8f6ee;font:16px/1.4 system-ui}main{max-width:1080px;margin:auto;padding:3vh 4vw}header{letter-spacing:.2em;font-weight:850;font-size:14px}span,b{color:#ffb52e}section{display:grid;grid-template-columns:1fr 1fr;gap:5vw;align-items:start;margin-top:16px}video{width:100%;max-height:82vh;aspect-ratio:9/16;background:#07111a;border-radius:12px}button{border:none;border-radius:8px;background:#16314a;color:white;text-align:left;padding:11px;cursor:pointer;font:inherit}button:hover{background:#245271}button[aria-pressed=true]{background:#ffb52e;color:#091725}button[aria-pressed=true] b{color:inherit}nav{display:grid;gap:5px;margin:18px 0}small{color:#b1cadc}a{color:#9bd8ed}h1{font-size:clamp(20px,2.2vw,32px);margin:0 0 18px}@media(max-width:710px){section{grid-template-columns:1fr}video{max-height:58vh}}
</style><main><header><span>UNKNOWN</span>ENERGY &nbsp; / &nbsp; KITCHEN SCIENCE</header><section><video controls playsinline></video><div><h1></h1><div id="platform"></div><nav></nav><div id="links"></div><p><small>Local review copies • No automatic upload</small></p></div></section></main>
<script>
const films=ITEMS,paths=['YouTube','Follow'],v=document.querySelector('video'),sel=s=>document.querySelector(s);let idx=0,cut=0;
function choose(i,c){
 idx=i;cut=c;const item=films[i],base=BASE+item.folder+TAIL;
 sel('h1').textContent=item.title;v.poster=base+'cover-vertical.png';v.src=base+paths[c]+'.mp4';
 document.querySelectorAll('nav button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 document.querySelectorAll('#platform button').forEach((b,j)=>b.setAttribute('aria-pressed',j===c));
 sel('#links').innerHTML=[[paths[c]+'.mp4','Video'],[paths[c]+'.srt','SRT'],['thumbnail-youtube.png','Thumbnail'],['cover-instagram-safe.png','Cover'],['publishing.md','Post copy']].map(([file,label])=>'<a href="'+base+file+'">'+label+'</a>').join(' · ');
}
films.forEach((f,i)=>{let b=document.createElement('button');b.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b> &nbsp; '+f.title;b.onclick=()=>choose(i,cut);sel('nav').append(b)});
['YouTube','Instagram / TikTok'].forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(idx,i);sel('#platform').append(b,' ')});
choose(0,0)</script></html>""".replace('ITEMS',items)
for name,base,tail in [('Review.html','','/'),('Watch.html','../','/renders/')]:
 (root/name).write_text(html.replace('BASE',json.dumps(base)).replace('TAIL',json.dumps(tail)),encoding='utf8')
