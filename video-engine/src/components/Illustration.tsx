// Adapted from 016 v2 and 017 v1. Mount Stage once in an SVG.
import {move} from './filmMotion';
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const {sin,cos}=Math;
const rand=(i:number)=>.5+.5*sin(i*314.721+sin(i*53)*83);
const bread="M-346 66C-369 -69 -284 -192 -128 -220Q-38 -248 102 -224C266 -212 371 -82 345 94Q327 216 197 223Q19 247 -219 222Q-347 211 -346 66Z";
export const Stage=()=> <defs>
{Object.entries({wall:['#061921','#24505a','#875938','#152731'],oak:['#c88e54','#69452f','#321f21','#10232c'],glass:['#d4ffff','#89c8c8','#173b42','#d3f3ef','#38747b'],oven:['#270f10','#a33f18','#f89b36','#381418'],pepper:['#ffac59','#f13a18','#a5081c','#460f19']}).map(([id,c])=><linearGradient key={id} id={id} x2={id==='glass'?1:.1} y2={id==='glass'?0:1}>{c.map((v,i)=><stop key={i} offset={i/(c.length-1)} stopColor={v}/>)}</linearGradient>)}
{Object.entries({sun:['#fff8d0','#ffd07d','#da6323'],raw:['#fff4d8','#e2b77f','#996138','#623727'],crust:['#ffd37d','#bf742c','#812e11','#3e1714'],crumb:['#fff5cd','#f5deb6','#cc9153'],pit:['#351420','#75351f','#c68343'],micro:['#bd6b32','#6d321f','#201727'],cell:['#fff4b3','#ecad5c','#9d532a','#482016'],wood:['#ffcf91','#d68754','#8b3f29']}).map(([id,c])=><radialGradient key={id} id={id} cx=".32" cy=".22" r=".87">{c.map((v,i)=><stop key={i} offset={i/(c.length-1)} stopColor={v} stopOpacity={id==='sun'?1-i/2:1}/>)}</radialGradient>)}
<pattern id="grain" width="243" height="197" patternUnits="userSpaceOnUse">{N(165).map(i=><ellipse key={i} cx={243*rand(i)} cy={197*rand(i+771)} rx={1+rand(i+6)*3} ry={1+rand(i+7)} fill={i%3?'#733717':'#fff6d6'} opacity={.05+rand(i+2)*.22}/>)}</pattern>
<clipPath id="loaf"><path d={bread}/></clipPath>
<clipPath id="right"><path d="M10 -300L-23 -187 14 -126 -12 -33 13 2 -8 88 16 122 -12 265H440V-300Z"/></clipPath>
{Object.entries({sky:['#123851','#398989','#fccd90','#af5562','#102039'],metal:['#123454','#a5ebed','#fff','#46849d','#153655'],hair:['#693449','#321e39','#181632'],shirt:['#ffb95e','#fa6339','#ae2440','#371938'],pink:['#fff1cf','#ffa4a5','#dd4069'],cold:['#102745','#226594','#141532'],throat:['#401335','#9b2949','#f87679']}).map(([id,c])=><linearGradient key={id} id={id} x2=".12" y2="1">{c.map((v,i)=><stop key={i} offset={i/(c.length-1)} stopColor={v}/>)}</linearGradient>)}
{Object.entries({skin:['#ffe2af','#f6a167','#bb4c3e'],blush:['#ed5958','#f75d51','#e05246'],eye:['#6ab8af','#1c545e','#172337'],pain:['#fffbc2','#ff8924','#ff3322'],mouth:['#37122a','#711633','#d74258'],ice:['#fff','#5cfaff','#3293fe']}).map(([id,c])=><radialGradient key={id} id={id} cy={id==='skin'?'.39':'.5'} r=".57">{c.map((v,i)=><stop key={i} offset={i/2} stopColor={v} stopOpacity={['pain','blush','ice'].includes(id)?1-i/2:1}/>)}</radialGradient>)}
</defs>;
export const Kitchen=({f}:{f:number})=><g>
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
export function Actor({t,prop}:{t:number;prop:(cut:number)=>React.ReactNode}){
 const m=(a:number,b:number)=>move(t,a,b);
 const bite=m(0,28),away=m(32,52),wince=m(52,67)-m(98,128)+.55*m(138,155),hurt=wince*(1-m(85,108));
 const blink=Math.min(1,.94*hurt+sin(Math.PI*m(26,38)));
 const open=m(8,25)-m(29,35)+.23*sin(Math.PI*m(39,50)),jerk=sin(Math.PI*m(51,79));
 const x=-333+153*bite-112*away,y=342-192*bite+192*away-43*sin(Math.PI*bite);
 return <g transform={`translate(508 ${785-47*jerk+7*sin(t*.089)}) rotate(${-5+6*bite+6*hurt-4*jerk})`}>
 <path d="M-571 805L-525 489Q-497 379 -115 304H114Q488 375 516 495L570 816V1300H-562Z" fill="url(#shirt)"/>
 <path d="M-259 341L-117 292L0 469L126 292L256 346L154 531L0 469L-145 531Z" fill="#833040"/>
 <path d="M-130 343Q0 537 127 343" fill="#aa2940" stroke="#ffcf80" strokeWidth="42"/>
 <path d="M-94 210V349Q0 455 94 349V210" fill="#bf5940"/>
 {[-1,1].map(j=><g key={j} transform={`scale(${j} 1)`}><ellipse cx="301" cy="32" rx="75" ry="94" fill="url(#skin)"/><path d="M315 20Q353 -19 345 41L326 71" fill="none" stroke="#aa463c" strokeWidth="13" strokeLinecap="round"/></g>)}
 <path d={`M-299 -131Q-321 -348 4 -357Q317 -363 302 -116L289 70Q258 256 85 ${307+20*open}Q2 344 -102 298Q-281 233 -291 65Z`} fill="url(#skin)" stroke="#853343" strokeWidth="6"/>
 <path d="M-301 2Q-362 -52 -353 -199C-446 -303 -304 -449 -201 -393C-120 -496 55 -464 121 -392Q298 -445 335 -287Q419 -206 299 7L260 -157Q224 -172 211 -243Q-65 -180 -219 -245L-270 -120Z" fill="url(#hair)"/>
 {N(6).map(i=><g key={i} transform={`translate(${-260+i*101} ${-245-70*sin(i*.63)+9*jerk*cos(i)}) rotate(${-32+i*9})`}><ellipse rx="109" ry="100" fill="url(#hair)"/><path d="M-72 -24Q-26 -96 56 -59" stroke="#97505a" strokeWidth="14" opacity=".53" fill="none" strokeLinecap="round"/></g>)}
 {[-1,1].map(j=><g key={j} transform={`scale(${j} 1)`}>
 <ellipse cx="201" cy="92" rx="98" ry="62" fill="url(#blush)" opacity=".66"/>
 <path d={`M58 ${-87+hurt*28}Q142 ${-155+hurt*70} 220 ${-97-hurt*28}`} fill="none" stroke="#402031" strokeWidth="28" strokeLinecap="round"/>
 <g transform={`translate(138 4) scale(.86 ${.8-.79*blink})`}>
 <path d="M-83 7Q-59 -104 42 -60Q82 -42 88 4Q8 80 -83 7" fill="#fffae4"/>
 <g transform={`translate(${-19-j*(21-13*bite)} ${8-13*away})`}><circle r="48" fill="url(#eye)"/><circle r="31" fill="#130f25"/><circle cx="-13" cy="-15" r="13" fill="white"/><circle cx="16" cy="12" r="6" fill="white"/></g></g>
 <path d={`M55 10Q110 ${-143+177*blink} 222 ${-9+14*blink}`} stroke="#36192b" fill="none" strokeWidth="15" strokeLinecap="round"/>
 {N(5).map(i=><circle key={i} cx={129+i*18} cy={90+12*sin(7*i)} r="4" fill="#b85644"/>)}
 </g>)}
 <path d={`M-294 -58Q-255 135 -137 156Q-102 104 0 109Q99 106 139 157Q241 142 292 -58L278 135Q249 253 109 328Q0 ${390+18*open} -110 329Q-265 239 -279 126ZM-115 165Q-2 77 116 165Q-3 324 -115 165Z`} fillRule="evenodd" fill="url(#hair)" opacity=".92"/>
 <path d="M-15 4Q-57 114 29 92" fill="none" stroke="#be543e" strokeWidth="10" strokeLinecap="round"/>
 <path d={`M-91 158Q0 ${186-85*hurt-124*open} 91 158Q0 ${244-138*hurt+46*open} -91 158`} fill="#591735" stroke="#932e3a" strokeWidth="8"/>
 <path opacity={open} d="M-74 158Q0 128 74 158Q0 194 -74 158" fill="#fff3d5"/>

 <path d={`M-339 493Q-445 718 -364 735Q-300 767 -265 523`} stroke="#dc543a" strokeWidth="100" fill="none"/>
 <path d={`M-355 693Q-362 484 ${x-53} ${y+63}`} stroke="url(#skin)" strokeWidth="117" strokeLinecap="round" fill="none"/>
 <g transform={`translate(${x} ${y}) rotate(${-19+19*bite+16*away})`}>
 <ellipse cx="-57" cy="49" rx="83" ry="98" fill="url(#skin)"/>
 {prop(m(31,34))}
 {N(3).map(i=><rect key={i} x={-111+i*30} y={-34+i*6} width="36" height="82" rx="18" fill="url(#skin)" stroke="#ad5040" strokeWidth="3"/>)}
 <rect x="-46" y="24" width="92" height="48" rx="24" fill="url(#skin)" transform="rotate(-23)"/>
 </g>
 <path opacity={m(24,28)-m(35,42)} d="M-39 145Q3 130 45 147L40 158Q4 168 -39 158Z" fill="#fff4dc"/>
 <path opacity={hurt*.35} d="M-241 35Q-270 87 -241 100Q-204 94 -241 35" fill="#bcffff"/>
 </g>
}
export function Pepper({cut=0}:{cut?:number}){
 return <g transform="translate(64 20) scale(.35) rotate(-13)">
 <clipPath id="bite"><path d={`M-400 -350H${410-cut*235}l-12 312 16 32 -22 34 16 30 -15 36 16 300H-400Z`}/></clipPath><g clipPath="url(#bite)">
 <path d="M-220 -111C-95 -236 107 156 382 29Q156 281 -213 100Q-338 0 -220 -111" fill="url(#pepper)" stroke="#921922" strokeWidth="7"/>
 <path d="M-229 -97Q-210 -200 -351 -237L-349 -269Q-187 -247 -193 -113L-118 -81 -202 -66 -237 17 -277 -54Z" fill="#739648"/>
 {N(11).map(i=><circle key={i} cx={-184+i*33} cy={24+29*sin(i*7)+i*6} r={4+i%4*2} fill="url(#ice)" opacity=".76"/>)}
 <path d="M-139 -91Q-75 -84 58 19" stroke="#ffb188" strokeWidth="17" strokeLinecap="round" fill="none"/></g></g>}

const list=N;
export function Channel({t}:{t:number}){
 const bind=move(t,0,26),gate=move(t,26,49);
 return <g transform="translate(510 832)">
 <rect x="-600" y="-900" width="1260" height="2000" fill="url(#cold)"/>
 {[-1,1].map(s=><g key={s} transform={`scale(1 ${s})`}>{list(28).map(i=><g key={i} transform={`translate(${i*45-560} ${181+12*Math.sin(i*.56)})`}>
 <path d="M-9 0Q8 -75 -13 -166M10 0Q26 -82 9 -166" fill="none" stroke="#c77871" strokeWidth="12"/><circle r="24" fill="url(#raw)"/></g>)}</g>)}
 {[0,1,2,3].map(i=><g key={i} transform={`scale(${i%2?1:-1} 1) translate(${i<2?88:gate*48} ${i<2?-48:0}) rotate(${gate*5})`}>
 <path d="M0 0C42 -84 -64 -273 75 -301S253 -161 215 -90Q119 -54 201 55C321 232 216 409 83 333S46 105 0 0" fill={i<2?'url(#throat)':'url(#eye)'} stroke="#92e5d8" strokeWidth="6"/>
 {list(5).map(j=><path key={j} d={`M${40+j*25} -190q-36 88 5 209t8 222`} stroke="#a0e5ce" strokeWidth="16" opacity=".28" fill="none" strokeLinecap="round"/>)}</g>)}
 <g fill="#fff4dc" fontSize="41" fontFamily="Arial" fontWeight="bold">
 <text x="-287" y="-466">TRPV1</text><path d="M-210 -449L-144 -295" stroke="#fff4dc" strokeWidth="3"/>
 <text x="-325" y="473">{t<49?'Capsaicin binds':'Positive ions enter'}</text></g>
 <g transform={`translate(${-467+286*bind} ${58-88*bind}) rotate(-25)`}><path d="M-77 0H0l27 -23 41 18" stroke="#ffc55a" strokeWidth="15" fill="none"/>{[-75,-40,0,35,65].map((x,i)=><circle key={x} cx={x} cy={i===3?-22:0} r="18" fill="url(#cell)"/>)}</g>
 {list(6).map(i=><g key={i} transform={`translate(0 ${-410-i*95+1000*move(t,48+i*6,99+i*6)})`}><circle r="26" fill="#fff6b5"/><path stroke="#97461e" strokeWidth="5" d="M-13 0h26M0 -13v26"/></g>)}</g>
}

export function Signal({t}:{t:number}){
 const branches=['M304 940Q457 985 448 879T629 776','M629 776Q790 879 796 752T629 613L573 472'];
 const pulse=move(t,0,88);
 return <g>
 <rect width="1080" height="1920" fill="url(#cold)"/>
 <g transform={`translate(504 790) scale(${1.06+.16*pulse}) translate(-505 -787)`}>
<path d="M773 1251L727 1018Q1083 520 727 391Q384 256 270 509L258 682 154 824Q117 878 242 886L236 948 259 1022Q229 1147 372 1154L466 1148 481 1254" fill="#174765" stroke="#85e0e6" strokeWidth="10"/>
 <path d="M266 720Q339 643 404 728Q335 771 266 720" fill="#e4fcfa"/><circle cx="320" cy="713" r="31" fill="#10344c"/>
 <path d="M245 949Q425 871 471 1027Q301 1045 245 992" fill="#101f39"/>
 <path d="M249 999Q322 951 449 1012" stroke="#f6908b" strokeWidth="29" fill="none"/>
 <path d="M241 950Q294 915 397 947" fill="none" stroke="#8afaff" strokeWidth="12"/>
 <path d="M393 538Q410 428 527 442Q641 387 714 456Q889 466 858 645Q847 718 741 702L538 653Q393 652 393 538" fill="#965068" stroke="#ffb5ae" strokeWidth="9"/>
 {N(5).map(i=><path key={i} d={`M${439+i*80} ${530-38*sin(i)}q44 -63 60 0t-21 76`} stroke="#e0888e" strokeWidth="17" fill="none" strokeLinecap="round"/>)}
 
 {branches.map((d,i)=><g key={i}><path d={d} stroke="#092137" strokeWidth="38" fill="none"/><path d={d} stroke="#ffbd50" strokeWidth="17" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-move(t,i*48,48+i*48)}/></g>)}
 <text x="249" y="1290" fill="#fff4dd" fontFamily="Arial" fontSize="34">Sensory pathway - simplified</text>
 <circle cx="629" cy="776" r="26" fill="#fff9cd"/>
 <circle cx="573" cy="472" r={122*move(t,93,127)} fill="url(#pain)"/>
 </g></g>
}
export function Pendulums({t}:{t:number}){
 return <g><path d="M90 412H950" stroke="url(#glass)" strokeWidth="31"/>
 {[330,660].map((length,i)=><g key={i} transform={`translate(${300+414*i} 412) rotate(${14*Math.cos(t/30*Math.sqrt(981/length))})`}>
 <path d={`M0 0V${length}`} stroke="#fff5cb" strokeWidth="8"/><circle r="18" fill="#ffad53"/>
 <circle cy={length} r="79" fill="url(#glass)" stroke="#b0ffff" strokeWidth="4"/></g>)}</g>
}
