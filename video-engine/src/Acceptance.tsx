import {interpolate,useCurrentFrame} from 'remotion';
import {StudioMaster} from './components/StudioMaster';
import {move} from './components/filmMotion';
const words=[{"text": " This", "startMs": 0, "endMs": 240, "timestampMs": null, "confidence": null}, {"text": " dough", "startMs": 240, "endMs": 500, "timestampMs": null, "confidence": null}, {"text": " is", "startMs": 500, "endMs": 740, "timestampMs": null, "confidence": null}, {"text": " being", "startMs": 740, "endMs": 960, "timestampMs": null, "confidence": null}, {"text": " inflated", "startMs": 960, "endMs": 1520, "timestampMs": null, "confidence": null}, {"text": " by", "startMs": 1520, "endMs": 1820, "timestampMs": null, "confidence": null}, {"text": " something", "startMs": 1820, "endMs": 2240, "timestampMs": null, "confidence": null}, {"text": " alive.", "startMs": 2240, "endMs": 2800, "timestampMs": null, "confidence": null}, {"text": " Deep", "startMs": 3340, "endMs": 3480, "timestampMs": null, "confidence": null}, {"text": " inside,", "startMs": 3480, "endMs": 4040, "timestampMs": null, "confidence": null}, {"text": " tiny", "startMs": 4580, "endMs": 4760, "timestampMs": null, "confidence": null}, {"text": " yeast", "startMs": 4760, "endMs": 5140, "timestampMs": null, "confidence": null}, {"text": " cells", "startMs": 5140, "endMs": 5520, "timestampMs": null, "confidence": null}, {"text": " feed", "startMs": 5520, "endMs": 5860, "timestampMs": null, "confidence": null}, {"text": " on", "startMs": 5860, "endMs": 6060, "timestampMs": null, "confidence": null}, {"text": " sugars", "startMs": 6060, "endMs": 6500, "timestampMs": null, "confidence": null}, {"text": " and", "startMs": 6500, "endMs": 6980, "timestampMs": null, "confidence": null}, {"text": " release", "startMs": 6980, "endMs": 7260, "timestampMs": null, "confidence": null}, {"text": " carbon", "startMs": 7260, "endMs": 7620, "timestampMs": null, "confidence": null}, {"text": " dioxide.", "startMs": 7620, "endMs": 8240, "timestampMs": null, "confidence": null}];
const timing={"actual": [0, 100, 261, 339], "story": [0, 120, 300, 342]};
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const {sin,cos}=Math;
const rand=(i:number)=>.5+.5*sin(i*314.721+sin(i*53)*83);
const bread="M-346 66C-369 -69 -284 -192 -128 -220Q-38 -248 102 -224C266 -212 371 -82 345 94Q327 216 197 223Q19 247 -219 222Q-347 211 -346 66Z";
const Defs=()=> <defs>
{Object.entries({wall:['#061921','#24505a','#875938','#152731'],oak:['#c88e54','#69452f','#321f21','#10232c'],glass:['#d4ffff','#89c8c8','#173b42','#d3f3ef','#38747b'],oven:['#270f10','#a33f18','#f89b36','#381418'],pepper:['#ffac59','#f13a18','#a5081c','#460f19']}).map(([id,c])=><linearGradient key={id} id={id} x2={id==='glass'?1:.1} y2={id==='glass'?0:1}>{c.map((v,i)=><stop key={i} offset={i/(c.length-1)} stopColor={v}/>)}</linearGradient>)}
{Object.entries({sun:['#fff8d0','#ffd07d','#da6323'],raw:['#fff4d8','#e2b77f','#996138','#623727'],crust:['#ffd37d','#bf742c','#812e11','#3e1714'],crumb:['#fff5cd','#f5deb6','#cc9153'],pit:['#351420','#75351f','#c68343'],micro:['#bd6b32','#6d321f','#201727'],cell:['#fff4b3','#ecad5c','#9d532a','#482016'],skin:['#ffcf91','#d68754','#8b3f29']}).map(([id,c])=><radialGradient key={id} id={id} cx=".32" cy=".22" r=".87">{c.map((v,i)=><stop key={i} offset={i/(c.length-1)} stopColor={v} stopOpacity={id==='sun'?1-i/2:1}/>)}</radialGradient>)}
<pattern id="grain" width="243" height="197" patternUnits="userSpaceOnUse">{N(165).map(i=><ellipse key={i} cx={243*rand(i)} cy={197*rand(i+771)} rx={1+rand(i+6)*3} ry={1+rand(i+7)} fill={i%3?'#733717':'#fff6d6'} opacity={.05+rand(i+2)*.22}/>)}</pattern>
<clipPath id="loaf"><path d={bread}/></clipPath>
<clipPath id="right"><path d="M10 -300L-23 -187 14 -126 -12 -33 13 2 -8 88 16 122 -12 265H440V-300Z"/></clipPath>
</defs>;
const Kitchen=({f}:{f:number})=><g>
<rect width="1080" height="1920" fill="url(#wall)"/>
<g transform={`translate(${-f*.026} 0)`}>
<rect x="-56" y="98" width="552" height="738" fill="#fbd892"/>
{N(18).map(i=><circle key={i} cx={460*rand(i)} cy={771*rand(i+98)} r={32+rand(i+65)*98} fill={i%2?'#fffddf':'#b58647'} opacity=".19"/>)}
<path d="M189 20V838M485 0V838M0 406H492M0 799H590" stroke="#533c2b" strokeWidth="34"/>
<path d="M982 884Q706 435 827 239M979 786Q939 526 1096 338" stroke="#63836a" strokeWidth="12" fill="none"/>
{N(11).map(i=><ellipse key={i} transform={`translate(${913+(i%2?1:-1)*115} ${284+41*i}) rotate(${i%2?-42:31})`} rx="98" ry="29" fill={i%2?'#476d56':'#7f9459'}/>)}
<path d="M858 581Q889 734 810 819Q710 928 842 1030H1066Q1166 876 1077 806Q1007 738 1020 581Z" fill="url(#glass)" opacity=".6"/>
</g>
<path d="M0 110L979 1151H327L0 622" fill="#ffdd97" opacity=".13"/>
<circle cx="160" cy="432" r="616" fill="url(#sun)" opacity=".59"/>
<path d="M0 955H1080V1920H0Z" fill="url(#oak)"/>
{N(33).map(i=><path key={i} d={`M0 ${962+i*23}q226 ${21*sin(i)} 570 1t510 -1`} stroke={i%3?'#331c19':'#ffd17a'} opacity=".23" strokeWidth={2+i%5} fill="none"/>)}
{N(130).map(i=><ellipse key={i} cx={rand(i)*1080} cy={970+rand(i+198)*264} rx={1+rand(i*5)*7} ry="2" fill="#fff0c5" opacity=".55"/>)}
<ellipse cx="544" cy="1162" rx="406" ry="58" fill="#25161a" opacity=".67"/>
</g>;
const Pores=({t}:{t:number})=><g>
{N(77).map(i=>{
 const row=Math.floor(i/11),x=(i%11-5)*64+sin(i*16)*9,y=(row-3)*65+cos(i*9)*9;
 const u=.48+.52*move(t,rand(i)*.3,.68+rand(i+8)*.32),k=(.43+.62*rand(i+27))*u;
 return <g key={i} transform={`translate(${x+8*sin(i+t)} ${y+8*cos(i+t)}) rotate(${sin(i)*50}) scale(${k} ${k*(.7+.44*rand(i+1))})`}>
 <path d="M-31 1Q-35 -33 3 -30Q34 -28 30 9Q24 33 -8 29Q-29 26 -31 1" fill="url(#pit)" stroke="#fff2bb" strokeWidth="4"/>
 <path d="M-25 -6Q-22 -25 3 -24" stroke="#522316" strokeWidth="4" fill="none"/></g>})}</g>;
const Bowl=({t,cut}:{t:number;cut:number})=><g transform="translate(490 880)">
<ellipse cy="-18" rx="400" ry="104" fill="#294045" fillOpacity=".45" stroke="#b9dbce" strokeWidth="12"/>
<g transform={`translate(0 ${125-167*t}) scale(${.79+.25*t} ${.5+.75*t})`}>
<path d={bread} fill="url(#raw)"/><path d={bread} fill="url(#grain)"/>
<g clipPath="url(#loaf)">
{N(23).map(i=><ellipse key={i} cx={620*rand(i+4)-310} cy={-200+rand(i*7)*320} rx={3+rand(i)*11} ry={3+rand(i)*5} fill="#b8814b" opacity=".43"/>)}
<g transform={`translate(65 -32) scale(${cut})`}><ellipse rx="265" ry="146" fill="url(#crumb)" stroke="#db9950" strokeWidth="9"/><g clipPath="url(#loaf)" transform="scale(.72 .53)"><Pores t={t}/></g></g>
</g></g>
<path d="M-400 -18Q-349 324 -90 277H107Q353 297 400 -18Q0 179 -400 -18" fill="url(#glass)" fillOpacity=".42" stroke="#c3e2d8" strokeWidth="10"/>
<path d="M-354 22Q-319 143 -226 181M304 124L338 59" stroke="#fffde9" opacity=".79" strokeWidth="19" fill="none" strokeLinecap="round"/>
<path d="M-400 -18Q-10 177 400 -18" fill="none" stroke="#fffada" strokeWidth="9"/>
</g>;
function Micro({t}:{t:number}){
 const zoom=move(t,173,259),grow=move(t,207,452);
 return <g><rect width="1080" height="1920" fill="url(#micro)"/>
 <g transform={`translate(${494-526*zoom} ${800+65*zoom}) scale(${1-.38*zoom})`}>
 {N(14).map(i=><path key={i} d={`M-960 ${i*173-1130}q415 ${370*sin(i+t*.013)} 932 25t1033 -10t890 55`} fill="none" stroke="#eda354" strokeWidth={9+i*2} opacity=".24"/>)}
 {N(5).map(i=><g key={i} transform={`translate(${i===0?-72:490*sin(i*4.5)} ${i===0?0:510*cos(i*3.8)+14*sin(t*.05+i)}) rotate(${-32+47*i+t*.04}) scale(${i===0?1:.49})`}>
 <ellipse rx="163" ry="215" fill="url(#cell)" stroke="#ffe5a3" strokeWidth="11"/>
 <ellipse rx="146" ry="197" fill="url(#grain)" stroke="#86421d" strokeWidth="5"/>
 <ellipse cx="18" cy="30" rx="85" ry="108" fill="#ffefae" fillOpacity=".36" stroke="#ffefb6" strokeWidth="5"/>
 {N(21).map(j=><ellipse key={j} cx={118*sin(j*56)} cy={132*cos(j*9)} rx={4+rand(j)*11} ry="8" fill="#8a4725" opacity=".58"/>)}
 <path d="M-127 -52Q-107 -161 -31 -174" fill="none" stroke="#fff5c8" strokeWidth="15" strokeLinecap="round"/>
 <ellipse cx="109" cy="-157" rx={41+move(t,100,210)*44} ry={54+move(t,100,210)*51} fill="url(#cell)" stroke="#ffdf89" strokeWidth="9"/></g>)}
 {N(12).map(i=>{const u=move(t,116+4*i,153+4*i);return <path key={i} transform={`translate(${-563+405*u} ${-165+i*37+23*sin(t*.05+i)}) rotate(${i*45+t}) scale(${1-u})`} d="M-19 0L-10 -17H10L19 0 10 17H-10Z" fill="#ffe899" stroke="#ffa337" strokeWidth="4"/>})}
 <g transform="translate(873 -90)">
 {N(6).map(i=><g key={i} transform={`rotate(${i*60+30})`} opacity={move(t,255,326)*.85}>{N(3).map(j=><path key={j} d={`M-180 ${140+grow*110+j*10} Q0 ${45+grow*168+j*13} 165 ${140+grow*110+j*10} Q299 390 417 760`} fill="none" stroke="#ffc67a" strokeWidth={8-grow*4}/>)}</g>)}
 {N(7).map(i=>{
 const a=i*1.047+.08*sin(i*5),r=i===6?0:368+grow*134+29*cos(i*7);
 return <g key={i} transform={`translate(${r*cos(a)} ${r*sin(a)}) rotate(${i*60}) scale(${.46+.61*grow+.055*sin(i+t*.03)} ${.46+.59*grow+.07*cos(i*17)})`}>
 <path d="M-219 -35Q-200 -205 -35 -211Q172 -227 202 -78Q262 140 72 203Q-154 261 -219 -35" fill="url(#pit)" stroke="#ffcd78" strokeWidth="16"/>
 {N(4).map(j=><path key={j} d={`M-225 -26Q${-185+j*16} ${-279+j*18} 34 -217T218 24`} fill="none" stroke="#ffe5b8" strokeWidth="5" opacity=".72"/>)}
 <path d="M-160 -64Q-125 -161 4 -158" stroke="#ffda90" opacity=".6" strokeWidth="9" strokeLinecap="round" fill="none"/></g>})}</g>
 {N(24).map(i=>{const u=move(t,174+i*3,238+i*3);return <g key={i} transform={`translate(${130+u*716} ${117*sin(i*74)+cos(t*.05+i)*45}) rotate(${i*32+t})`} opacity={sin(u*3.14)}><circle r="12" fill="#513233"/><circle cx="-17" r="10" fill="#b2ece3"/><circle cx="17" r="10" fill="#b2ece3"/></g>})}
 </g></g>
}
const Slashes=()=> <g>{[-1,0,1].map(i=><g key={i} transform={`translate(${i*158} ${i*i*25-119}) rotate(33)`}><path d="M0 -100Q-62 -6 -6 110Q48 32 0 -100" fill="#7a3016"/><path d="M0 -98Q-23 3 -6 98Q34 -2 0 -98" fill="url(#raw)"/></g>)}</g>;
function Oven({t}:{t:number}){
 const u=move(t,0,88);
 return <g><rect width="1080" height="1920" fill="url(#oven)"/>
 {N(8).map(i=><path key={i} d={`M${i*181-116} 360L${i*152} 493`} stroke="#ffc077" strokeWidth="20" strokeLinecap="round"/>)}
 {N(13).map(i=><path key={i} d={`M${i*100-60} 1010l${(i-5)*79} 441`} stroke="#57352b" strokeWidth="26"/>)}
 <ellipse cx="497" cy="1102" rx="493" ry="80" fill="#411f1b"/>
 <g transform={`translate(498 ${954-u*116}) scale(1.14 ${.58+.54*u})`}>
 <path d={bread} fill="url(#raw)"/><path d={bread} fill="url(#crust)" opacity={u}/><path d={bread} fill="url(#grain)"/><Slashes/></g>
 {N(5).map(i=><path key={i} d={`M${288+i*108} 657q${36*sin(t*.15+i)} -65 0 -136t0 -133`} fill="none" stroke="#fff7cf" strokeWidth="13" opacity={.13*u}/>)}</g>
}
function Tear({t}:{t:number}){
 const pull=move(t,6,69),split=move(t,25,81),close=move(t,69,128);
 return <g transform={`translate(492 ${801+25*pull}) scale(${1+.21*close})`}>
 {[-1,1].map(j=><g key={j} transform={`translate(${j*pull*91} ${j*pull*29}) rotate(${j*pull*11}) scale(${j} 1)`}>
 <g clipPath="url(#right)"><path d={bread} fill="url(#crust)"/><Slashes/>
 <g transform={`scale(${.02+split*.88} .87)`}><path d={bread} fill="url(#crumb)"/><g clipPath="url(#loaf)"><Pores t={j===1?.9:.78}/></g></g>
 <path d={bread} fill="url(#grain)"/></g>
 <path d="M559 165Q399 32 303 112L226 206Q194 275 280 287L573 412Z" fill="url(#skin)"/>
 {N(3).map(i=><rect key={i} x={230+i*47} y={130-i*10} width="69" height="145" rx="34" fill="url(#skin)" transform="rotate(16 284 200)"/>)}
 <path d="M540 216Q365 175 306 43Q275 -38 348 -41Q415 -27 446 44L572 78Z" fill="url(#skin)"/>
 <ellipse cx="348" cy="6" rx="31" ry="27" fill="#f9bd91" transform="rotate(41 348 6)"/></g>)}
 {N(15).map(i=><path key={i} d={`M${-pull*146} ${i*21-158}Q0 ${i*21-118+sin(i)*29} ${pull*146} ${i*21-161}`} fill="none" stroke="#ffdfa3" strokeWidth={4+i%7} opacity={move(t,5,13)*(1-move(t,26+i*2,32+i*2))}/>)}
 {N(17).map(i=>{const u=move(t,31+i,91+i);return <ellipse key={i} cx={sin(i*87)*135*u} cy={94+566*u*u} rx="7" ry="5" fill="#f3b263" opacity={sin(u*3.14)}/>})}</g>
}
function Chilli({t}:{t:number}){
 const u=move(t,0,37);
 return <g transform={`translate(${499+760*(1-u)} 791) rotate(${-23+21*(1-u)})`}>
 <ellipse cy="252" rx="319" ry="34" fill="#071927" opacity=".44"/>
 <path d="M-220 -111C-95 -236 107 156 382 29Q156 281 -213 100Q-338 0 -220 -111" fill="url(#pepper)" stroke="#921922" strokeWidth="7"/>
 <path d="M-229 -97Q-210 -200 -351 -237L-349 -269Q-187 -247 -193 -113L-118 -81 -202 -66 -237 17 -277 -54Z" fill="#739648"/>
 <path d="M-139 -91Q-75 -84 58 19" stroke="#ffb188" strokeWidth="17" strokeLinecap="round" fill="none"/></g>
}
function Film({follow=false}:{follow?:boolean}){
 const f=useCurrentFrame(),t=interpolate(f,timing.actual,timing.story);
 const dive=move(t,68,120),back=move(t,452,489);
 return <StudioMaster words={words} platform={follow?'instagram':'youtube'} audio={{mix:'acceptance/'+(follow?'Follow':'YouTube')+'.wav'}}>
 <svg width="1080" height="1920"><Defs/>
 {t<120?<g transform={`translate(500 786) scale(${1+dive*dive*6}) translate(-500 -786)`}><Kitchen f={t}/><Bowl t={.14+.86*move(t,-13,102)} cut={move(t,55,85)}/></g>:t<452?<Micro t={t}/>:t<540?<g transform={`translate(500 800) scale(${1+1.6*(1-back)}) translate(-500 -800)`}><Kitchen f={t}/><Bowl t={.57+.43*move(t,452,539)} cut={1-move(t,474,512)}/></g>:t<630?<Oven t={t-540}/>:<><Kitchen f={t}/>{t<765?<Tear t={t-630}/>:<Chilli t={t-765}/>}</>}
 <defs><linearGradient id="shadeBread" x2="0" y2="1"><stop stopColor="#130b08" stopOpacity=".74"/><stop offset=".62" stopColor="#130b08" stopOpacity=".53"/><stop offset="1" stopColor="#130b08" stopOpacity="0"/></linearGradient></defs><rect width="1080" height="455" fill="url(#shadeBread)"/></svg></StudioMaster>
}
export const Bread010=()=> <Film/>;
export const Bread010Follow=()=> <Film follow/>;


import {registerRoot,Composition} from 'remotion';
registerRoot(()=> <>{[Bread010,Bread010Follow].map((component,i)=><Composition key={i} id={i?'Follow':'YouTube'} component={component} durationInFrames={339} fps={30} width={1080} height={1920}/>)}</>);
