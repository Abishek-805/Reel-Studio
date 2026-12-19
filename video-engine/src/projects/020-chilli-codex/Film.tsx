import {useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {move} from '../../components/filmMotion';
import words from './words.json';
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const {sin,cos}=Math;
const Defs=()=> <defs>
{Object.entries({sky:['#123851','#398989','#fccd90','#af5562','#102039'],metal:['#123454','#a5ebed','#fff','#46849d','#153655'],hair:['#693449','#321e39','#181632'],shirt:['#ffb95e','#fa6339','#ae2440','#371938'],pink:['#fff1cf','#ffd484','#d27440'],cold:['#102745','#226594','#141532'],bread:['#fff0be','#ffbf57','#bd542b'],throat:['#401335','#9b2949','#f87679']}).map(([id,c])=><linearGradient key={id} id={id} x2=".12" y2="1">{c.map((v,i)=><stop key={i} offset={i/(c.length-1)} stopColor={v}/>)}</linearGradient>)}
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
{N(19).map(i=><path key={i} transform={`translate(${68*sin(i*8)} ${-59+55*cos(i*17)}) rotate(${i*63})`} d="M-8 0H8" stroke={['#ce1622','#8d1720','#fc4821'][i%3]} strokeWidth="7" strokeLinecap="round"/>)}
<path d="M-75 -80Q-51 -137 4 -134" stroke="#fff9db" strokeWidth="11" fill="none" strokeLinecap="round"/>
</g>;
const Spoon=({empty}:{empty:number})=><g>
<path d="M-75 -12L-1120 -21L-1120 92L-58 16" fill="url(#metal)" stroke="#184158" strokeWidth="4"/>
<ellipse rx="129" ry="39" fill="url(#metal)"/>
<g transform={`scale(${1-empty})`}><Scoop/></g>
<path d="M-130 -2Q0 26 130 -2Q4 119 -130 -2" fill="url(#metal)"/>
</g>;
function Kid({t,ending=false}:{t:number;ending?:boolean}){
 const m=(a:number,b:number)=>move(t,a,b);
 const bite=m(6,28),away=m(32,52),wince=m(52,67)-m(98,128)+.55*m(138,155),hurt=ending?wince*(1-m(85,108)):wince;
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
 <ellipse cy="162" rx="231" ry="119" opacity={hurt*.84} fill="url(#pain)"/><g transform={`translate(242 ${-30+hurt*136}) scale(${hurt})`}><path d="M0 -41 Q-52 26 0 27 Q46 20 0 -41" fill="#9df5ff" stroke="#fff" strokeWidth="4"/></g>
 {!ending&&<g transform={`translate(${-273+259*bite-337*away} ${263-67*bite+112*away}) rotate(${-16+18*bite-24*away}) scale(${1.22-.53*bite})`}><Spoon empty={m(25,34)}/></g>}
 </g>
}
const Colors=()=> <defs>
{Object.entries({ruby:['#ff8753','#f32923','#ac0824','#550e29'],leaf:['#d3ec63','#72a42e','#175035'],deep:['#071b34','#18475a','#0b253c','#06182c'],cell:['#ffc490','#ed5e67','#972855','#311744'],gate:['#bafcea','#21c4c6','#076896','#17335e'],rim:['#fffce6','#ffce67','#ca5122']}).map(([id,C])=><linearGradient key={id} id={id} x2=".25" y2="1">{C.map((c,i)=><stop offset={i/(C.length-1)} stopColor={c} key={i}/>)}</linearGradient>)}
</defs>
const Pepper=()=> <g>
<path d="M-220 -43 C-217 -172 -89 -157 -23 -68 Q89 74 267 -23 C201 116 -15 171 -161 72 Q-229 28 -220 -43" fill="url(#ruby)" stroke="#76112c" strokeWidth="6"/>
<path d="M-211 -43 Q-163 72 20 75 Q-184 92 -211 -43" fill="#870522" opacity=".64"/>
<path d="M-156 -97 Q-102 -127 -45 -56" stroke="#ffcd92" strokeWidth="15" strokeLinecap="round" fill="none"/>
<path d="M-215 -96 Q-231 -172 -310 -169 L-318 -192 Q-231 -210 -187 -119 L-116 -139 -164 -88 -142 -30 -208 -60 -248 -21 -231 -83 -272 -117Z" fill="url(#leaf)" stroke="#235029" strokeWidth="6"/>
<path d="M-295 -186Q-225 -181 -202 -108" fill="none" stroke="#ddea99" strokeWidth="7"/>
</g>
const Frost=({f}:{f:number})=><g stroke="#d7ffff" strokeWidth="5" strokeLinecap="round">
{N(10).map(i=><g key={i} opacity={.55+.4*sin(i+f*.08)} transform={`translate(${502+412*cos(i*2.4)} ${771+272*sin(i*2.4)+23*sin(i+f*.048)}) rotate(${i*73+f*.35}) scale(${.6+.29*cos(i)})`}>{N(6).map(j=><path key={j} transform={`rotate(${j*60})`} d="M0 0V-35M-9 -25L0 -17 9 -25" fill="none"/>)}</g>)}</g>
function Dessert({f}:{f:number}){
 const end=f>=691,t=end?f-690:f,arrive=move(t,-6,23),drop=end?1:move(t,82,110),hot=end?move(t,78,93):move(t,43,62)-move(t,73,96),y=(end?851:968)+10*sin(t*.08);
 return <><rect width="1080" height="1920" fill="url(#deep)"/>
 {N(32).map(i=><circle key={i} cx={530+551*sin(i*176)} cy={720+641*cos(i*47)+14*sin(f*.05+i)} r={4+i%6*5} fill="#8afcf4" opacity=".09"/>)}
 <g transform={`translate(0 ${end?-100:0})`}><Frost f={f}/></g>
 <g transform={`translate(${492-422*(1-arrive)} ${y+80*(1-arrive)}) rotate(${-4+3*sin(t*.045)}) scale(2.58)`}>
 <circle cy="-62" r="203" fill="url(#pain)" opacity={hot}/>
 <path d="M-75 -12L-470 -34V45L-58 16" fill="url(#metal)"/><ellipse rx="129" ry="39" fill="url(#metal)"/>
 <circle cy="-49" r="100" fill="url(#pink)"/>
 {N(8).map(i=><circle key={i} cx={-85+24*i} cy={3+6*sin(i)} r="23" fill="url(#pink)"/>)}
 {N(6).map(i=><path key={i} d={`M${-83+i*8} ${-43+i*11}q34 -65 104 -59`} fill="none" stroke="#fff8cc" opacity=".37" strokeWidth="3"/>)}
 <path d="M-75 -94Q-48 -135 1 -135" stroke="#fff9e2" strokeWidth="11" fill="none" strokeLinecap="round"/>
 {N(31).map(i=>{const u=end?1:move(t,91+i%13*2,108+i%13*2);return <path key={i} transform={`translate(${70*sin(i*23)} ${-84+49*cos(i*13)-125*(1-u)}) rotate(${i*31+210*u})`} opacity={u} d="M-6 -3L4 -5 8 2 -3 5Z" fill={['#de1920','#9e1a13','#ff5727','#ffd24e'][i%4]}/>})}
 <path d="M-130 -2Q0 26 130 -2Q4 119 -130 -2" fill="url(#metal)"/>
 <path d="M-114 6Q-13 50 105 12" fill="none" stroke="white" strokeWidth="4"/>
 </g>
 <g transform={`translate(${558+793*(1-drop)} ${end?426:454}) rotate(${-17+6*sin(t*.1)}) scale(.81)`}><Pepper/></g>
 {N(3).map(i=><path key={i} opacity={hot} d={`M${670+i*51} ${y-270}q${-60+20*sin(t*.22)} -52 0 -112t0 -115`} fill="none" stroke="#ffb653" strokeWidth="12" strokeLinecap="round"/>)}</>
}
const Night=({f}:{f:number})=><><rect width="1080" height="1920" fill="url(#deep)"/>{N(45).map(i=><circle key={i} cx={530+530*sin(i*121)+15*cos(f*.04+i)} cy={862+610*cos(i*93)+24*sin(f*.032+i)} r={4+i%9} fill="#7bfdf0" opacity=".16"/>)}</>
const Molecule=()=> <g stroke="#ffc46c" strokeWidth="10">{[0,1,2,3,4,5].map(i=><g key={i} transform={`rotate(${i*60})`}><path d="M0 -38L33 -19"/><circle cy="-38" r="16" fill="url(#ruby)"/></g>)}<path d="M33 19L72 34 96 13" fill="none"/><circle cx="96" cy="13" r="18" fill="#ff6334"/></g>
function Sensor({f}:{f:number}){
 const chem=f>430,open=chem?move(f,537,553):move(f,381,399),zoom=chem?1:move(f,309,352),dock=move(f,502,540);
 return <><Night f={f}/><g transform={`translate(496 827) scale(${.44+.56*zoom})`}>
 <rect x="-1400" y="0" width="2800" height="2300" fill="url(#cell)" opacity=".49"/>
 <path d="M-1650 -22Q-800 -450 -289 -115Q0 12 278 -109T1500 -343V42Q774 6 306 136T-327 125Q-902 -97 -1650 305Z" fill="#f37e71"/>
 {[-1,1].map(j=><g key={j} transform={`scale(${j} 1)`}>
 {N(30).map(i=><g key={i} transform={`translate(${189+i*41} ${-42+91*cos(i*.15)}) rotate(${-12*sin(i*.15)})`}>{[-1,1].map(k=><g key={k} transform={`scale(1 ${k})`}><path d="M-8 79L-8 44 -15 32 -7 4M8 79L8 38 16 29 11 4" fill="none" stroke="#ff996d" strokeWidth="8"/><circle cy="98" r="21" fill="url(#rim)" stroke="#a54d48" strokeWidth="3"/></g>)}</g>)}
 <g transform={`translate(${51*open} 0) rotate(${open*5})`}>
 <path d="M0 -56 C68 -118 0 -246 108 -244 C255 -244 154 -83 194 11 C265 175 170 262 95 218 Q42 204 51 116 L0 54Z" fill="url(#gate)" stroke="#123f5e" strokeWidth="8"/>
 <path d="M48 -96C84 -145 42 -219 121 -220M83 -87Q130 -30 92 131" stroke="#adfff0" strokeWidth="15" fill="none" strokeLinecap="round" opacity=".68"/>
 <path d="M135 -129Q109 -65 151 63T121 175" stroke="#126e88" strokeWidth="16" fill="none" strokeLinecap="round"/>
 </g></g>)}
 {chem?<g transform={`translate(${-560+383*dock-52*open} ${-462+319*dock}) rotate(${-99+135*dock}) scale(1.05)`}><Molecule/></g>:<g opacity={move(f,353,383)}>{N(3).map(i=><path key={i} d={`M${-150+i*150} -282q${-68+32*sin(f*.24+i)} -42 0 -92t0 -92`} fill="none" stroke="#ff9854" strokeWidth="19" strokeLinecap="round"/>)}</g>}
 {N(11).map(i=>{const a=((f*0.019+i*.317)%1);return <g key={i} transform={`translate(${(24+116*(1-open))*sin(i*23+f*.035)} ${-264+86*cos(f*.07+i*51)+open*(a*716-142)})`}><circle r="24" fill="url(#rim)"/><path d="M-11 0H11M0 -11V11" stroke="#983b22" strokeWidth="6"/></g>})}
 <ellipse cy="295" rx="335" ry="200" fill="url(#pain)" opacity={open*(.6+.28*sin(f*.17))}/>
 </g>
 <g opacity={1-zoom}><path d="M120 1170Q393 993 460 905T915 1014M468 904Q322 950 150 879" stroke="#ffcc8b" strokeWidth="23" strokeLinecap="round" fill="none"/></g></>
}
function Chemical({f}:{f:number}){
 const x=move(f,432,467),u=move(f,460,499);
 return <><Night f={f}/><g transform={`translate(523 ${834+89*x}) rotate(${-17+19*x}) scale(1.39)`}><Pepper/>
 <g opacity={x}><path d="M-192 -63Q-135 -171 -39 -54T225 5Q40 147 -111 71Q-180 47 -192 -63" fill="#95122a" stroke="#ff8251" strokeWidth="13"/>
 <path d="M-184 -62Q-92 -83 -38 16T160 50Q-40 121 -184 -62" fill="#ffd58a"/>
 {N(14).map(i=><ellipse key={i} cx={-136+i*16} cy={-28+88*sin(i*.159)+13*sin(i*9)} rx="12" ry="8" fill="#ffedab" stroke="#cf7732" strokeWidth="3"/>)}</g></g>
 <g transform={`translate(469 ${892-315*u}) scale(${1.37*u}) rotate(${u*90})`}><Molecule/></g>
 <text x="496" y="452" fontFamily="Arial" fontWeight="bold" fontSize="55" fill="#ffce7a" textAnchor="middle" opacity={u}>Capsaicin</text></>
}
function Signal({f}:{f:number}){
 const u=move(f,622,683),d="M297 953C475 965 476 1011 603 862S622 630 561 560";
 return <><Night f={f}/><g strokeLinecap="round" strokeLinejoin="round">
 <path d="M618 1250L616 1092Q656 997 790 836C1082 330 237 276 245 696L158 827Q139 859 236 861L227 903L264 931L237 961L267 991Q237 1111 441 1079L458 1250" fill="#12314b" stroke="#75c9d6" strokeWidth="9"/>
 <g transform="translate(80 24) scale(.91 .89)"><path d="M312 686C248 615 366 428 517 479C615 423 745 505 746 553C879 617 814 790 713 760Q693 850 602 761L536 667Z" fill="url(#cell)" stroke="#ffa997" strokeWidth="8"/>
 {N(5).map(i=><path key={i} transform={`translate(${370+82*i} ${544+22*cos(i*2)})`} d="M25 -10Q-45 13 8 62T-18 143" stroke="#b04567" strokeWidth="16" fill="none"/>)}
 </g><path d="M283 714Q331 658 403 718Q336 761 283 714" fill="#fff7cf"/><circle cx="327" cy="712" r="28" fill="url(#eye)"/>
 <path d="M243 945Q295 910 402 971L276 963" fill="#ff817d"/>
 <path d={d} stroke="#bf7557" strokeWidth="18" fill="none"/>
 <path d={d} stroke="#ffde7a" strokeWidth="13" fill="none" pathLength="1" strokeDasharray={`${u} 2`}/>
 <path d={d} stroke="white" strokeWidth="34" fill="none" pathLength="1" strokeDasharray=".001 2" strokeDashoffset={-u}/>
 <circle cx="561" cy="560" r={185*move(f,653,682)} fill="url(#pain)"/></g></>
}
function Film({follow=false}:{follow?:boolean}){
 const f=useCurrentFrame(),z=1+3.5*move(f,257,292);
 return <StudioMaster words={words} platform={follow?'instagram':'youtube'} audio={{mix:'chilli-codex/'+(follow?'Follow':'YouTube')+'.wav'}}>
 <svg width="1080" height="1920"><Defs/><Colors/>
 {f<159||f>=691?<Dessert f={f}/>:f<293?<g transform={`translate(508 945) scale(${z}) translate(-508 -945)`}><Shop/><Kid t={(f-159)*.91}/></g>:f<435?<Sensor f={f}/>:f<502?<Chemical f={f}/>:f<611?<Sensor f={f}/>:<Signal f={f}/>}
 <defs><linearGradient id="veil" x2="0" y2="1"><stop stopColor="#071629" stopOpacity=".84"/><stop offset="1" stopColor="#071629" stopOpacity="0"/></linearGradient></defs><rect width="1080" height="435" fill="url(#veil)"/>
 </svg></StudioMaster>
}
export const Chilli=()=> <Film/>;
export const ChilliFollow=()=> <Film follow/>;

