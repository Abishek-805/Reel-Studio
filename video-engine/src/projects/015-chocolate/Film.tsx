import {useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {move} from '../../components/filmMotion';
import words from './words.json';
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const {cos,sin}=Math;
const Defs=()=> <defs>
{Object.entries({choc:['#ec9b62','#913c22','#51191c','#291222'],face:['#bd6741','#914127','#622421'],gold:['#ffffcf','#ffca52','#d97c20'],steel:['#265464','#e9ffff','#65a6aa','#194358','#faffff'],tongue:['#ffafb3','#e25974','#a12952'],cream:['#fff9cf','#ffbcbd','#d96383'],dark:['#170f29','#5a192a','#9d3746']}).map(([id,c])=><linearGradient key={id} id={id} x2={id==='steel'?1:.32} y2={id==='steel'?0:1}>{c.map((v,i)=><stop key={i} offset={i/(c.length-1)} stopColor={v}/>)}</linearGradient>)}
{['#389d97','#e69648','#ffb88a'].map((c,i)=><radialGradient key={c} id={'bg'+i} cy=".38" r=".62"><stop stopColor={c}/><stop offset="1" stopColor={['#071c34','#5b1b2b','#bd654c'][i]}/></radialGradient>)}
</defs>;
const Room=({f}:{f:number})=><g>
<rect width="1080" height="1920" fill="url(#bg0)"/>
{N(14).map(i=><path key={i} d={`M${i*134} 0v1200M0 ${i*134}h1080`} stroke="#a7e6cf" strokeWidth="3" opacity=".09"/>)}
{N(25).map(i=><circle key={i} cx={530+531*sin(i*9)} cy={680+475*cos(i*31)+12*sin(f*.04+i)} r={11+i*2} fill="#fff3bf" opacity=".1"/>)}
<path d="M0 1100H1080V1920H0Z" fill="#113347"/><path d="M0 1100H1080" stroke="#8fdcd7" strokeWidth="6"/>
<ellipse cx="490" cy="1158" rx="347" ry="38" fill="#06152b" opacity=".72"/>
</g>;
const Square=()=> <g>
<rect x="-99" y="-93" width="198" height="214" rx="15" fill="#38131b"/>
<rect x="-99" y="-111" width="198" height="211" rx="15" fill="url(#choc)"/>
<rect x="-75" y="-89" width="150" height="161" rx="12" fill="url(#face)" stroke="#68261e" strokeWidth="4"/>
<path d="M-69 -29V-68Q-69 -82 -52 -82H46" fill="none" stroke="#f8bd88" opacity=".75" strokeWidth="6" strokeLinecap="round"/>
<g transform="rotate(32)"><ellipse rx="24" ry="43" fill="#61231e" opacity=".54"/><path d="M0 -38Q-13 -15 0 0T0 36" stroke="#c2744b" strokeWidth="5" fill="none"/></g>
</g>;
function Bar({t}:{t:number}){
 const split=move(t,0,10),bend=move(t,-18,0),fall=move(t,4,43);
 return <g transform={`translate(487 ${763+fall*42}) rotate(${-17+8*bend})`}>
 {[-1,1].map(j=><g key={j} transform={`translate(${j*split*38} ${j*(109+split*76)}) rotate(${j*(bend*4-split*18)})`}>
 <rect x="-314" y="-110" width="628" height="235" rx="14" fill="#4b191c"/>
 {[-1,0,1].map(k=><g key={k} transform={`translate(${k*207} 0)`}><Square/></g>)}</g>)}
 {N(23).map(i=><path key={i} transform={`translate(${(i*61)%580-296+sin(i)*split*72} ${sin(i*7)*split*131+fall*344}) rotate(${i*25+t*6}) scale(${split*(1-fall)})`} d="M-8 -11L11 -5 6 14 -13 1Z" fill="url(#choc)"/>)}
 </g>
}
function Mouth({t}:{t:number}){
 const m=move(t,3,45),w=155+156*m,h=157-135*m;
 return <g><rect width="1080" height="1920" fill="url(#bg2)"/>
 <path d="M-160 772Q243 311 510 448Q807 311 1243 772Q546 1733 -160 772" fill="url(#tongue)"/>
 <ellipse cx="503" cy="781" rx="604" ry="299" fill="url(#dark)"/>
 {N(8).map(i=><rect key={i} x={i*140-60} y={400+64*sin(i*.45)} width="139" height="175" rx="43" fill="#fff7dc"/>)}
 <path d="M-142 720Q524 482 1226 720L1130 239L-140 222Z" fill="url(#bg2)"/>
 <path d="M-70 680Q337 376 511 470Q743 371 1141 704Q500 507 -70 680" fill="url(#tongue)"/>
 <ellipse cx="504" cy="1011" rx="471" ry="221" fill="url(#tongue)"/>
 {N(52).map(i=><ellipse key={i} cx={504+393*sin(i*41)} cy={1020+96*cos(i*38)} rx="8" ry="4" fill="#ffcfbf" opacity=".46"/>)}
 <g transform={`translate(491 ${972-h*.61})`}>
 <ellipse cy={h*.57} rx={w+35} ry={40+27*m} fill="#711e33" opacity=".62"/>
 <rect x={-w} y={-h} width={2*w} height={h*1.58} rx={17+m*44} fill="url(#choc)"/>
 <g opacity={1-m} transform={`scale(${1.46+m} ${1.06*(1-m)}) translate(0 -28)`}><Square/></g>
 {N(6).map(i=><rect key={i} x={-w+i*w/3} y={-h*.52} width={w*.36} height={h+18+m*(58+46*sin(i*8))} rx={w*.16} fill="url(#face)" opacity={m}/>)}
 <path d={`M${-w*.8} ${-h*.32}q${w*.45} -20 ${w*.88} -3`} stroke="#ffc38f" strokeWidth="10" fill="none" opacity={m*.75} strokeLinecap="round"/>
 </g></g>
}
function Bean({f}:{f:number}){
 const cut=move(f,142,190);
 return <g transform="translate(492 790) rotate(-27)">
 <path d="M-277 54Q-473 -229 -139 -332Q-244 -114 -277 54M187 -153Q234 -385 467 -271Q343 -124 187 -153" fill="#72b861" stroke="#27685b" strokeWidth="8"/>
 <path d="M-276 54L-228 -193M182 -148L403 -257" stroke="#bad86e" strokeWidth="7"/>
 {[-1,1].map(j=><g key={j} transform={`translate(${j*cut*122} 0) scale(${j} 1)`}>
 <path d="M0 -304C290 -408 293 195 147 292Q27 357 0 271Q-52 103 12 4T0 -304" fill="url(#choc)" stroke="#411725" strokeWidth="8"/>
 <path d="M29 -276Q137 -315 182 -128T147 193Q111 308 39 251Q-11 96 42 1T29 -276" fill="#bd6841"/>
 {N(7).map(i=><path key={i} d={`M62 ${-220+i*69}q${77+23*sin(i)} -56 102 6`} stroke="#713029" strokeWidth="14" fill="none" strokeLinecap="round"/>)}
 </g>)}
 <g transform={`rotate(27) scale(${cut})`}><path d="M0 -175C-15 -88 -157 42 -81 125Q0 212 81 125C157 42 21 -88 0 -175" fill="url(#gold)" stroke="#fff7c7" strokeWidth="7"/><path d="M-32 -10Q-73 51 -53 85" stroke="white" strokeWidth="15" strokeLinecap="round" fill="none"/></g>
 </g>
}
function Crystals({f}:{f:number}){
 const fixed=move(f,273,369),settle=move(f,468,545),hot=move(f,411,449)*(1-settle),d=1-fixed+hot;
 return <g><rect width="1080" height="1920" fill="url(#bg1)"/>
 {N(49).map(i=><ellipse key={i} cx={508+513*sin(i*17+f*.004)} cy={746+587*cos(i*21)} rx={13+i%8} ry="13" fill="#512123" opacity=".34"/>)}
 <g transform={`translate(499 805) rotate(${-8+5*sin(f*.023)})`}>
 <rect x="-411" y="-329" width="822" height="658" rx="99" fill="url(#choc)" stroke="#ffbb78" strokeWidth="13"/>
 <rect x="-377" y="-295" width="754" height="590" rx="77" fill="#481726" stroke="#df7543" strokeWidth="9"/>
 {N(35).map(i=>{
 const x=(i%7-3)*101+d*42*sin(f*.073+i*11),y=(Math.floor(i/7)-2)*105+d*49*cos(i+f*.063);
 return <g key={i} transform={`translate(${x} ${y}) rotate(${(1-settle)*(i%3*54+d*97*cos(i+f*.045))}) scale(${1-.45*d})`}>
 <path d="M-43 -20L-13 -48H43L36 24L8 47H-43Z" fill="url(#gold)" stroke="#fdd887" strokeWidth="3"/>
 <path d="M-43 -20L-13 -48H43L15 -22Z" fill="#fffcca"/><path d="M15 -22L43 -48 36 24 8 47Z" fill="#bd641e"/>
 <path d="M-31 -10H4M-31 3H4M-31 16H4" stroke="#fff8bf" strokeWidth="5"/>
 </g>})}</g>
 {f>=411&&f<546&&<g transform="translate(728 476)"><rect x="-23" y="-159" width="46" height="172" rx="23" fill="#fff1ca"/><rect x="-11" y={-48-hot*96} width="22" height={55+hot*96} rx="10" fill="#ff5736"/><circle r="28" fill="#ff5736" stroke="#fff1ca" strokeWidth="7"/></g>}
 </g>
}
function Pour({f}:{f:number}){
 const t=move(f,798,831),x=484+123*sin(f*.058),y=985;
 return <g><ellipse cx="488" cy="1010" rx="379" ry="149" fill="url(#steel)"/><ellipse cx="488" cy="996" rx="346" ry="117" fill="#36141b"/>
 {N(6).map(i=><ellipse key={i} cx={488+39*sin(f*.07+i)} cy={1025-i*15} rx={(300-i*29)*t} ry={67*t} fill="url(#face)" stroke="#5e221b" strokeWidth="6"/>)}
 <path d={`M321 490Q${x} 605 ${x-51} ${y}Q${x+7} 1034 ${x+65} ${y}Q${x-4} 632 592 490Z`} fill="url(#choc)"/>
 <path d={`M389 516Q${x+12} 691 ${x-26} 940`} stroke="#ffa46f" strokeWidth="13" fill="none" opacity=".66"/>
 <g transform="translate(461 459) rotate(-14)"><path d="M40 -42H711V14H39" fill="url(#steel)"/><ellipse rx="230" ry="97" fill="url(#steel)"/><ellipse cy="-15" rx="216" ry="74" fill="url(#face)"/></g></g>
}
function Ice({f}:{f:number}){
 const s=move(f,933,963);
 return <g transform={`translate(497 ${855-53*s}) rotate(${-6*s})`}>
 <path d="M-188 12L-22 381Q0 420 22 381L188 12" fill="#e59346" stroke="#ffcf7f" strokeWidth="10"/>
 {N(7).map(i=><path key={i} d={`M${-167+i*21} ${47+i*46}l${218-i*29} ${-42-i*9}M${167-i*21} ${47+i*46}l${-218+i*29} ${-42-i*9}`} stroke="#954821" strokeWidth="8" fill="none"/>)}
 <circle cy="-116" r="211" fill="url(#cream)"/>
 {N(7).map(i=><circle key={i} cx={-182+i*60} cy={16+10*sin(i)} r="48" fill="url(#cream)"/>)}
 {N(25).map(i=><path key={i} transform={`translate(${151*sin(i*5)} ${-127+112*cos(i*8)}) rotate(${i*41})`} d="M-10 0H12" stroke={['#d33765','#643029','#22ada8'][i%3]} strokeWidth="10" strokeLinecap="round"/>)}
 <circle cy="-319" r="48" fill="#db2447"/><path d="M0 -334Q-8 -412 65 -432" fill="none" stroke="#69b765" strokeWidth="10"/>
 {[-1,1].map(j=><g key={j} transform={`translate(${j*317} -200) scale(${move(f,979,1006)}) rotate(${f})`}>{N(6).map(i=><path key={i} transform={`rotate(${60*i})`} d="M0 0V-80M-18 -62L0 -45 18 -62" stroke="#c6faff" strokeWidth="8" fill="none"/>)}</g>)}
 </g>
}
function Film({follow=false}:{follow?:boolean}){
 const f=useCurrentFrame();
 return <StudioMaster words={words} platform={follow?'instagram':'youtube'} audio={{mix:'chocolate-v1/'+(follow?'Follow':'YouTube')+'.wav'}}>
 <svg width="1080" height="1920"><Defs/><Room f={f}/>
 {f<65?<Bar t={f-24}/>:f<118?<Mouth t={f-65}/>:f<253?<Bean f={f}/>:f<644?<Crystals f={f}/>:f<721?<Bar t={f-690}/>:f<800?<Mouth t={f-741}/>:f<932?<Pour f={f}/>:<Ice f={f}/>}
 </svg></StudioMaster>
}
export const Chocolate008=()=> <Film/>;
export const Chocolate008Follow=()=> <Film follow/>;
