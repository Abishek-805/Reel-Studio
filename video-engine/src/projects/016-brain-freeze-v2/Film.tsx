import {useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {move} from '../../components/filmMotion';
import words from './words.json';
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const {sin,cos}=Math;
const Defs=()=> <defs>
{Object.entries({sky:['#123851','#398989','#fccd90','#af5562','#102039'],metal:['#123454','#a5ebed','#fff','#46849d','#153655'],hair:['#693449','#321e39','#181632'],shirt:['#ffb95e','#fa6339','#ae2440','#371938'],pink:['#fff1cf','#ffa4a5','#dd4069'],cold:['#102745','#226594','#141532'],bread:['#fff0be','#ffbf57','#bd542b'],throat:['#401335','#9b2949','#f87679']}).map(([id,c])=><linearGradient key={id} id={id} x2=".12" y2="1">{c.map((v,i)=><stop key={i} offset={i/(c.length-1)} stopColor={v}/>)}</linearGradient>)}
{Object.entries({skin:['#ffe2af','#f6a167','#bb4c3e'],blush:['#ed5958','#f75d51','#e05246'],eye:['#6ab8af','#1c545e','#172337'],pain:['#fffbc2','#ff8924','#ff3322'],mouth:['#37122a','#711633','#d74258'],ice:['#fff','#5cfaff','#3293fe']}).map(([id,c])=><radialGradient key={id} id={id} cy={id==='skin'?'.39':'.5'} r=".57">{c.map((v,i)=><stop key={i} offset={i/2} stopColor={v} stopOpacity={['pain','blush','ice'].includes(id)?1-i/2:1}/>)}</radialGradient>)}
</defs>;
const Shop=()=> <g>
<rect width="1080" height="1920" fill="url(#sky)"/>
{N(11).map(i=><g key={i}><path d={`M${i*130-99} 0v1320M0 ${i*114}h1080`} stroke="#cdffed" strokeWidth="3" opacity=".19"/>
<path transform={`translate(${i*120-60} 0)`} d="M0 0H120V345a60 60 0 0 1 -120 0Z" fill={i%2?'#e45155':'#ffefcc'}/></g>)}
<rect width="1080" height="1920" fill="#0e2338" opacity=".3"/>
{[92,965].map(x=><g key={x} transform={`translate(${x} 553)`}><path d="M0 -172V0" stroke="#223747" strokeWidth="9"/><circle cy="54" r="89" fill="url(#pain)"/><circle cy="48" r="30" fill="#fff8c8"/><path d="M-87 41Q-53 -87 0 -52Q63 -77 87 41Z" fill="#155568"/><path d="M-85 41H85" stroke="#ffda87" strokeWidth="8"/></g>)}
{N(8).map(i=><g key={i} transform={`translate(${i*152} 930)`}><path d="M-50 -125H50L8 0H-8Z" fill="url(#bread)"/><circle cy="-145" r="66" fill={['#acf3cc','#ff9caa','#ffde99'][i%3]}/></g>)}
<path d="M0 925H1080V1920H0" fill="#154561"/><path d="M0 924H1080" stroke="#fcd29a" strokeWidth="18"/>
</g>;
const Scoop=()=> <g>
<circle cy="-49" r="100" fill="url(#pink)"/>
{N(6).map(i=><circle key={i} cx={-78+31*i} cy={8+sin(i)*6} r="30" fill="url(#pink)"/>)}
{N(19).map(i=><path key={i} transform={`translate(${68*sin(i*8)} ${-59+55*cos(i*17)}) rotate(${i*63})`} d="M-8 0H8" stroke={['#bf3054','#6c3038','#0c9788'][i%3]} strokeWidth="7" strokeLinecap="round"/>)}
<path d="M-75 -80Q-51 -137 4 -134" stroke="#fff9db" strokeWidth="11" fill="none" strokeLinecap="round"/>
</g>;
const Spoon=({empty}:{empty:number})=><g>
<path d="M-75 -12L-1120 -21L-1120 92L-58 16" fill="url(#metal)" stroke="#184158" strokeWidth="4"/>
<ellipse rx="129" ry="39" fill="url(#metal)"/>
<g transform={`scale(${1-empty})`}><Scoop/></g>
<path d="M-130 -2Q0 26 130 -2Q4 119 -130 -2" fill="url(#metal)"/>
</g>;
const Ache=({t}:{t:number})=><g transform={`scale(${1+.08*sin(t*.38)})`}>
<circle r="163" fill="url(#pain)"/>
{[-1,0,1].map(i=><path key={i} transform={`rotate(${i*43})`} d="M-56 0L-121 -28 -106 -3 -177 -17 -87 29 -95 8Z" fill="#ffed74" stroke="#ed6523" strokeWidth="4"/>)}</g>;
function Kid({t,ending=false}:{t:number;ending?:boolean}){
 const m=(a:number,b:number)=>move(t,a,b);
 const bite=m(0,28),away=m(32,52),wince=m(52,67)-m(98,128)+.55*m(138,155),hurt=ending?wince*(1-m(85,108)):wince;
 const blink=Math.min(1,hurt+sin(Math.PI*m(22,43)));
 const open=ending?0:m(3,18)-m(29,39),jerk=sin(Math.PI*m(51,79));
 return <g transform={`translate(508 ${785-47*jerk+7*sin(t*.089)}) rotate(${-5+6*bite+6*hurt-4*jerk})`}>
 <path d="M-427 805L-404 479Q-400 361 -115 304H114Q405 378 413 495L477 816V1300H-452Z" fill="url(#shirt)"/>
 <path d="M-130 343Q0 537 127 343" fill="#aa2940" stroke="#ffcf80" strokeWidth="42"/>
 <path d="M-94 210V349Q0 455 94 349V210" fill="#bf5940"/>
 {[-1,1].map(j=><g key={j} transform={`scale(${j} 1)`}><ellipse cx="301" cy="32" rx="75" ry="94" fill="url(#skin)"/><path d="M315 20Q353 -19 345 41L326 71" fill="none" stroke="#aa463c" strokeWidth="13" strokeLinecap="round"/></g>)}
 <path d="M-308 -131Q-321 -348 4 -357Q317 -363 302 -116L289 70Q271 254 85 307Q2 344 -102 298Q-281 233 -291 65Z" fill="url(#skin)" stroke="#853343" strokeWidth="6"/>
 <path d="M-301 2Q-362 -52 -353 -199C-446 -303 -304 -449 -201 -393C-120 -496 55 -464 121 -392Q298 -445 335 -287Q419 -206 299 7L260 -157Q224 -172 211 -243Q-65 -180 -219 -245L-270 -120Z" fill="url(#hair)"/>
 {N(6).map(i=><g key={i} transform={`translate(${-260+i*101} ${-245-70*sin(i*.63)+9*jerk*cos(i)}) rotate(${-32+i*9})`}><ellipse rx="109" ry="100" fill="url(#hair)"/><path d="M-72 -24Q-26 -96 56 -59" stroke="#97505a" strokeWidth="14" opacity=".53" fill="none" strokeLinecap="round"/></g>)}
 {[-1,1].map(j=><g key={j} transform={`scale(${j} 1)`}>
 <ellipse cx="201" cy="92" rx="98" ry="62" fill="url(#blush)" opacity=".66"/>
 <path d={`M58 ${-87+hurt*28}Q142 ${-155+hurt*70} 220 ${-97-hurt*28}`} fill="none" stroke="#402031" strokeWidth="28" strokeLinecap="round"/>
 <g transform={`translate(138 4) scale(1 ${1-.99*blink})`}>
 <path d="M-83 7Q-59 -104 42 -60Q82 -42 88 4Q8 80 -83 7" fill="#fffae4"/>
 <g transform={`translate(${-19-j*(21-13*bite)} ${8-13*away})`}><circle r="48" fill="url(#eye)"/><circle r="31" fill="#130f25"/><circle cx="-13" cy="-15" r="13" fill="white"/><circle cx="16" cy="12" r="6" fill="white"/></g></g>
 <path d={`M55 10Q110 ${-143+177*blink} 222 ${-9+14*blink}`} stroke="#36192b" fill="none" strokeWidth="15" strokeLinecap="round"/>
 {N(5).map(i=><circle key={i} cx={129+i*18} cy={90+12*sin(7*i)} r="4" fill="#b85644"/>)}
 </g>)}
 <path d="M-23 66Q-43 102 19 94" fill="none" stroke="#be543e" strokeWidth="10" strokeLinecap="round"/>
 <path d={`M-91 158Q0 ${186-85*hurt-124*open} 91 158Q0 ${244-138*hurt+46*open} -91 158`} fill="#591735" stroke="#932e3a" strokeWidth="8"/>
 <path opacity={open} d="M-74 158Q0 128 74 158Q0 194 -74 158" fill="#fff3d5"/>
 <g transform={`translate(-147 -159) scale(${hurt})`}><Ache t={t}/></g>
 {!ending&&<g transform={`translate(${-273+259*bite-337*away} ${263-67*bite+112*away}) rotate(${-16+18*bite-24*away}) scale(${1.22-.53*bite})`}><Spoon empty={m(25,34)}/></g>}
 </g>
}
function Palate({t}:{t:number}){
 const chill=move(t,20,54),ice=move(t,0,30),melt=move(t,40,102);
 return <g transform="translate(495 779)">
 <ellipse rx="619" ry="675" fill="url(#skin)"/>
 <ellipse rx="461" ry="452" fill="url(#throat)"/>
 <ellipse rx="397" ry="393" fill="url(#mouth)"/>
 <path d="M-332 -36Q-324 -358 0 -353Q319 -370 338 -35Q145 -140 0 -91Q-205 -133 -332 -36" fill="#e07376"/>
 {N(5).map(i=><path key={i} d={`M${-159-i*24} ${-290+40*i}Q0 ${-346+42*i} ${159+i*24} ${-290+40*i}`} fill="none" stroke="#a73757" strokeWidth="12" strokeLinecap="round" opacity=".55"/>)}
 {N(12).map(i=><g key={i} transform={`rotate(${-100+i*18}) translate(0 -359)`}><rect x="-53" y="-42" width="106" height="116" rx="32" fill="#dfb399"/><rect x="-50" y="-44" width="100" height="100" rx="30" fill="#fff6da"/></g>)}
 <ellipse cy="-194" rx={225*chill} ry={139*chill} fill="url(#ice)"/>
 {N(3).map(i=><ellipse key={i} cy="-180" rx={chill*(130+((t+i*13)%40)*4)} ry={chill*(67+((t+i*13)%40)*2)} fill="none" stroke="#8affff" strokeWidth="6" opacity={chill*(1-((t+i*13)%40)/40)}/>)}
 <g transform={`translate(0 ${292-388*ice+229*melt})`}>
 <ellipse cy="188" rx="309" ry="226" fill="url(#tongue)"/>
 <path d="M-12 56Q9 126 0 237" fill="none" stroke="#b8365b" strokeWidth="11"/>
 <g transform={`scale(${1.28-.94*melt} ${.97-.87*melt})`}><Scoop/></g>
 </g></g>
}
function Nerves({t}:{t:number}){
 const low=move(t,97,125),high=move(t,181,227),ache=move(t,275,318);
 const mouthFocus=move(t,62,120)-move(t,158,210);
 const browFocus=move(t,158,210)-move(t,229,284);
 const pulse=move(t,292,344)-move(t,376,420);
 const branches=['M304 940Q457 985 448 879T629 776','M316 526Q445 532 494 643T629 776','M629 776Q707 739 756 680'];
 return <g>
 <rect width="1080" height="1920" fill="url(#cold)"/>
 {N(12).map(i=><circle key={i} cx="633" cy="775" r={87+i*71+t*.07} stroke="#7fdbed" strokeOpacity=".1" fill="none" strokeWidth="2"/>)}
 <g transform={`translate(${505+150*mouthFocus+108*browFocus+76*pulse} ${787-155*mouthFocus+218*browFocus+42*pulse}) scale(${.91+.09*move(t,0,71)+.09*ache+.44*mouthFocus+.35*browFocus+.19*pulse}) translate(-505 -787)`}>
 <path d="M773 1251L727 1018Q1083 520 727 391Q384 256 270 509L258 682 154 824Q117 878 242 886L236 948 259 1022Q229 1147 372 1154L466 1148 481 1254" fill="#174765" stroke="#85e0e6" strokeWidth="10"/>
 <path d="M266 720Q339 643 404 728Q335 771 266 720" fill="#e4fcfa"/><circle cx="320" cy="713" r="31" fill="#10344c"/>
 <path d="M245 949Q425 871 471 1027Q301 1045 245 992" fill="#101f39"/>
 <path d="M249 999Q322 951 449 1012" stroke="#f6908b" strokeWidth="29" fill="none"/>
 <path d="M241 950Q294 915 397 947" fill="none" stroke="#8afaff" strokeWidth="12"/>
 <path d="M393 538Q410 428 527 442Q641 387 714 456Q889 466 858 645Q847 718 741 702L538 653Q393 652 393 538" fill="#965068" stroke="#ffb5ae" strokeWidth="9"/>
 {N(5).map(i=><path key={i} d={`M${439+i*80} ${530-38*sin(i)}q44 -63 60 0t-21 76`} stroke="#e0888e" strokeWidth="17" fill="none" strokeLinecap="round"/>)}
 {branches.map((d,i)=>{
 const c=['#74faff','#ffc052','#fff3c9'][i],start=[98,183,255][i];
 return <g key={i}><path d={d} stroke="#092137" strokeWidth="38" fill="none"/><path d={d} stroke={c} strokeWidth="16" fill="none" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-move(t,i*24,49+i*24)}/>
 <path d={d} fill="none" stroke="white" strokeWidth="23" pathLength="1" strokeDasharray=".045 1" strokeDashoffset={-((t-start)%44)/44} opacity={move(t,start,start+8)*(1-move(t,start+68,start+99))} strokeLinecap="round"/></g>})}
  {[0,1,2].map(i=><circle key={i} cx="316" cy="526" r={46+(t+i*17)%51*2.6} stroke="#ffe583" strokeWidth="6" fill="none" opacity={ache*(1-(t+i*17)%51/51)}/>)}
 <circle cx="629" cy="776"  r="35" fill="#fff4c2" stroke="#092137" strokeWidth="9"/>
 <circle cx="306" cy="940" r={low*129} fill="url(#ice)"/>
 <circle cx="316" cy="526" r={high*107} fill="url(#pain)"/>
 <g transform={`translate(316 526) scale(${ache})`}><Ache t={t}/></g>
 </g></g>
}
function Dough({t}:{t:number}){
 const m=move(t,6,87);
 return <g transform="translate(487 850)">
 <ellipse cy="271" rx="346" ry="54" fill="#08182e" opacity=".7"/>
 <ellipse cy="-78" rx="365" ry="90" fill="#193344" stroke="#ddffff" strokeWidth="12"/>
 <g transform={`translate(0 ${95-180*m}) scale(${.8+.2*m} ${.53+.64*m})`}>
 <ellipse rx="320" ry="239" fill="url(#bread)"/>
 {N(38).map(i=><ellipse key={i} cx={235*sin(i*8)} cy={152*cos(i*31)} rx={4+m*(i%10)} ry={3+m*6} fill="#fff3bf" stroke="#cd7438" strokeWidth="3"/>)}
 <path d="M-240 -87Q-181 -188 -30 -192" stroke="#fff4c8" strokeWidth="18" strokeLinecap="round" fill="none"/></g>
 <path d="M-365 -78Q0 85 365 -78Q324 257 114 259H-114Q-328 248 -365 -78" fill="#4cb3bd" fillOpacity=".5" stroke="#c3f3ef" strokeWidth="10"/>
 <path d="M-290 3Q-259 131 -168 161" fill="none" stroke="white" strokeWidth="18" strokeLinecap="round"/>
 </g>
}
function Film({follow=false}:{follow?:boolean}){
 const f=useCurrentFrame();
 return <StudioMaster words={words} platform={follow?'instagram':'youtube'} audio={{mix:'freeze-v2/'+(follow?'Follow':'YouTube')+'.wav'}}>
 <svg width="1080" height="1920"><Defs/><Shop/>
 {f<142?<Kid t={f*.74}/>:f<266?<g transform={`translate(${68-42*move(f,142,260)} 0)`}><Kid t={72+move(f,185,226)*56} ending/><g transform={`translate(188 ${1046+13*sin(f*.07)}) rotate(-14) scale(1.42)`}><Spoon empty={0}/></g></g>:f<368?<Palate t={f-266}/>:f<791?<Nerves t={f-368}/>:f<943?<Kid ending t={(f-791)*.86}/>:<Dough t={f-943}/>}
 </svg></StudioMaster>
}
export const FreezeRev=()=> <Film/>;
export const FreezeRevFollow=()=> <Film follow/>;
