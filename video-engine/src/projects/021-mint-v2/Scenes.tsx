import {Stage,Kitchen,Signal} from '../../components/Illustration';
import {move as m} from '../../components/filmMotion';
import {BoyRig} from '../../studio-kit/BoyRig';
const {sin,cos,PI}=Math;
const list=(n:number)=>Array.from({length:n},(_,i)=>i);
const tr=(x:number,y:number,s=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+s+')';
const palettes={blade:['#cbef75','#81c946','#308446','#125144'],fold:['#78bf54','#378c47','#165c43','#0b3931'],clay:['#ffc38b','#db7652','#982f32','#481e32'],night:['#0a1930','#1f596b','#143d54','#091d35'],pore:['#bbffed','#50ddd8','#268ebe','#173269'],wallMint:['#ffd693','#f59573','#bf5260','#803757']};
const colors=<defs>{Object.entries(palettes).map(([id,p])=><linearGradient key={id} id={id} x2=".23" y2="1">{p.map((c,i)=><stop key={c} offset={i/3} stopColor={c}/>)}</linearGradient>)}
<radialGradient id="aura"><stop stopColor="#bdffff" stopOpacity=".95"/><stop offset="1" stopColor="#69e8ff" stopOpacity="0"/></radialGradient>
<clipPath id="torn"><path d="M-100 -250H420L391 -72 408 -43 371 -20 385 18 352 37 380 56 360 110 408 181V250H-100Z"/></clipPath></defs>;
const height=(u:number)=>137*Math.pow(Math.sin(PI*u),.76)*(1.25-.58*u);
const half='M0 0 '+list(18).map(i=>'L'+(26+26*i)+' '+(-height((i+1)/19))+'l-8 12').join(' ')+'L494 0Z';
function MintLeaf({cut=0,shine=0}:{cut?:number;shine?:number}){
 return <g clipPath={cut>.45?'url(#torn)':undefined}>
 <path d="M-86 10Q-37 -6 16 0" stroke="#406825" strokeWidth="19" fill="none"/><path d="M-86 5Q-33 -9 14 -4" stroke="#b7d969" strokeWidth="5" fill="none"/>
 {[-1,1].map(j=><g key={j} transform={'scale(1 '+j+')'}>
 <path d={half} fill={j>0?'url(#blade)':'url(#fold)'} stroke="#225939" strokeWidth="4"/>
 {list(10).map(i=>{const x=i*39+7,h=height((x+78)/494)*.86;return <g key={i} transform={tr(x,0)}>
 <path d={'M0 0Q56 -16 78 -'+h+'Q62 -14 43 -1Z'} fill="#104930" opacity=".23"/>
 <path d={'M0 0Q56 -16 78 -'+h} fill="none" stroke="#c7eb79" strokeWidth={5-i*.29} opacity=".74"/>
 {list(4).map(k=><path key={k} d={'M'+(34+8*k)+' '+(-h*(.18+.12*k))+'q18 2 31 -14'} fill="none" stroke="#d3ff9b" strokeWidth="1.8" opacity=".38"/>)}</g>})}
 {list(150).map(i=><circle key={i} cx={20+i*2.85} cy={-height((20+i*2.85)/494)*(.41+.32*cos(i*48))} r={1+sin(i*7)*.75} fill="#fffbc4" opacity=".31"/>)}
 </g>)}
 <path d="M-8 0Q200 -4 481 0Q176 7 -8 4" fill="#e5ed8e"/>
 <circle cx={445*shine} r="81" fill="url(#aura)" opacity={sin(PI*shine)}/>
 </g>
}
const Menthol=({s=1}:{s?:number})=><g transform={tr(0,0,s)} stroke="#e5ffae" strokeWidth="8" fill="#72c960"><path d="M-49 0L-24 -41H24L49 0 24 41H-24Z"/><circle cx="44" cy="-31" r="14"/><circle cx="-28" cy="35" r="12"/></g>;
function Sensor({f}:{f:number}){
 const chem=f>=469,t=chem?f-469:f-306,g=m(t,chem?85:109,chem?109:133),bind=m(t,24,87),z=chem?1:.39+.61*m(t,9,86);
 return <><rect width="1080" height="1920" fill="url(#night)"/>
 <g transform={tr(495,785,z)}>
 <path d="M-1160 1320Q-1033 538 -566 299T161 -20M-655 349Q-483 501 547 210T1470 662" fill="none" stroke="#fa8c64" strokeWidth="202" strokeLinecap="round"/>
 <path d="M-1160 1320Q-1033 538 -566 299T161 -20M-655 349Q-483 501 547 210T1470 662" fill="none" stroke="#ffd688" strokeWidth="62"/>
 <ellipse cy="240" rx="730" ry="390" fill="url(#wallMint)"/>
 {list(26).map(i=><g key={i} transform={tr((i-12.5)*55,((i-12.5)*2.3)**2/3,1,(i-12.5)*2.1)}><path d="M-10 -125V-43M10 -125V-43" stroke="#bf4352" strokeWidth="11"/><circle cy="-126" r="28" fill="url(#wallMint)"/><circle cy="-43" r="26" fill="url(#wallMint)"/></g>)}
 {[-1,1].map(j=><g key={j} transform={'scale('+j+' 1) translate('+g*49+' -81) rotate('+g*9+')'}>
 {list(3).map(i=><path key={i} transform={tr(i*56,-i*18,1,4*i)} d="M0 5Q0 -103 43 -151C94 -220 160 -134 101 -75Q60 -22 94 38C174 177 102 233 37 150Q2 105 0 5Z" fill="url(#pore)" stroke="#154b79" strokeWidth="6"/>)}
 <path d="M24 -63Q40 -146 77 -148" stroke="#c4ffff" strokeWidth="12" strokeLinecap="round" fill="none"/></g>)}
 {chem?<g transform={tr(-356+162*bind-69*g,-385+219*bind,1,36*bind)}><Menthol/></g>:<ellipse cy={-533+361*m(t,75,126)} rx="394" ry="150" opacity={m(t,74,110)} fill="url(#aura)"/>}
 {list(7).map(i=><g key={i} transform={tr(19*sin(i*42+f*.03),-358+43*sin(i*41)+g*((t*8+i*84)%605))}><circle r="20" fill="#ffcf66"/><path d="M-11 0H11M0 -11V11" stroke="#9b4026" strokeWidth="5"/></g>)}
 <circle cy="179" r={206*g} fill="url(#aura)"/></g>
 <text x="490" y="399" fontFamily="Arial" fontSize="46" fontWeight="bold" textAnchor="middle" fill="#e0ffff" opacity={chem?1:m(t,35,71)}>TRPM8 · {chem?'Menthol':'Cooling'}</text></>
}
export function Scene({f}:{f:number}){
 const pot=f>=79&&f<159,hero=f<79||f>=721,closing=f>=721;
 const t=closing?f-721:f;
 return <svg width="1080" height="1920"><Stage/>{colors}<Kitchen f={f}/>
 {hero&&<><ellipse cx="511" cy="1074" rx="331" ry="47" fill="#311f22" opacity=".57"/>
 <g transform={tr(124,934+15*sin(t*.07),1.55,-26+8*sin(t*.043))}><MintLeaf shine={m(t,8,59)}/></g>
 <path d="M-100 904Q-30 878 104 912Q213 965 124 1035L-92 1131Z" fill="url(#skin)"/><ellipse cx="90" cy="947" rx="63" ry="42" fill="#ffd1ac" transform="rotate(19 90 947)"/></>}
 {pot&&<g transform={tr(500,970,1+.24*(1-m(f,79,131)))}><ellipse cy="171" rx="301" ry="53" fill="#2b1822" opacity=".51"/>
 <path d="M-195 -99H195L146 156Q0 209 -146 156Z" fill="url(#clay)"/><ellipse cy="-94" rx="212" ry="52" fill="#47292b" stroke="#ec9163" strokeWidth="18"/>
 {list(9).map(i=><g key={i} transform={tr(16*sin(i),-119-i*16,.71+.14*sin(i*11),-164+i*19+6*sin(f*.046+i))}><MintLeaf/></g>)}</g>}
 {((f>=159&&f<228)||(f>=676&&f<721))&&<BoyRig frame={f<228?f:f-459} contact={184} reaction={33} recovery={83} prop={cut=><g transform="scale(.38)"><MintLeaf cut={cut}/></g>}/>}
 {f>=228&&f<306&&<><rect width="1080" height="1920" fill="url(#night)"/><g transform={tr(80-240*m(f,228,305),926,1.77,-14)}><MintLeaf cut={1}/></g>
 {list(5).map(i=>{const a=m(f,230+5*i,287+4*i);return <g key={i} transform={tr(705-258*a+124*sin(i*6.98)*a,774-202*a+86*cos(i*14)*a,a*(i===0?1.45:.51),i*45+f)}><Menthol/></g>})}
 <text x="485" y="1104" fontFamily="Arial" fontSize="62" fontWeight="bold" textAnchor="middle" fill="#e7ff98">Menthol</text></>}
 {f>=306&&f<613&&<Sensor f={f}/>}
 {f>=613&&f<676&&<g transform="translate(0 -110)"><Signal t={(f-613)*2.15}/></g>}
 <defs><linearGradient id="mist" x2="0" y2="1"><stop stopColor="#071728" stopOpacity=".92"/><stop offset=".23" stopColor="#061928" stopOpacity="0"/><stop offset=".57" stopColor="#071728" stopOpacity="0"/><stop offset="1" stopColor="#071728" stopOpacity=".92"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#mist)"/></svg>
}
