import {interpolate,useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {move} from '../../components/filmMotion';
import words from './words.json';
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const {sin,cos}=Math;
const colors={
 skin:['#ffa5c8','#ba4486','#69255f','#361838'],flesh:['#fff8cc','#fff0e6','#ebb5da','#ab4d99'],
 tile:['#468183','#214b60','#0a1a33'],wood:['#ffc681','#bb663d','#603342'],
 face:['#ffd59a','#ed9865','#ba5e49','#6b3040'],white:['#fffdea','#fae9dc','#caafbf','#754758'],
 iris:['#ffe07d','#65d4bc','#19717a','#0d283d'],wet:['#ffffff','#97f6ff','#32abc9','#165785'],
 gold:['#fffddd','#ffda57','#f88e19','#d95a21'],cell:['#ad4e83','#742c69','#421c55','#170f37'],
 plasma:['#8fcae3','#517ac1','#454182','#251649']};
const defs=<defs>
{Object.entries(colors).map(([id,c])=><radialGradient id={id} key={id} cx={id==='iris'?'50%':'35%'} cy={id==='iris'?'50%':'31%'} r={id==='iris'?'50%':'72%'}>{c.map((v,i)=><stop key={v} offset={i/(c.length-1)} stopColor={v}/>)}</radialGradient>)}
<linearGradient id="steel" x2="0" y2="1"><stop stopColor="#7995ad"/><stop offset=".55" stopColor="#efffff"/><stop offset=".9" stopColor="#96b7c7"/><stop offset="1" stopColor="white"/></linearGradient>
<linearGradient id="veil" x2="0" y2="1"><stop stopColor="#06122c" stopOpacity=".6"/><stop offset=".26" stopColor="#06122c" stopOpacity="0"/><stop offset=".57" stopColor="#06122c" stopOpacity="0"/><stop offset="1" stopColor="#06122c" stopOpacity=".8"/></linearGradient>
</defs>;
const bulb='M-26 -316C-53 -208 -336 -200 -337 54C-342 252 -150 324 0 307C192 332 358 219 334 35C310 -175 72 -214 26 -316Z';
const Kitchen=()=> <g>
<rect width="1080" height="1920" fill="url(#tile)"/>
{seq(11).map(i=><path key={i} d={`M0 ${i*106}h1080 M${i*170} 0v1050`} stroke="#c4efd8" opacity=".13" strokeWidth="5"/>)}
<path d="M0 0H368V776H0" fill="#ffe2a3" stroke="#987054" strokeWidth="24"/>
<path d="M140 0V776M0 395H368" stroke="#fff5d5" strokeWidth="30"/>
<path d="M0 395L838 1068H296L0 680" fill="#fff5b9" opacity=".13"/>
<g transform="translate(80 820)">{seq(8).map(i=><g key={i} transform={`rotate(${i*18-63}) scale(${.65+.3*sin(i)})`}><path d="M0 0Q-164 -243 0 -472Q150 -282 0 0" fill={i%2?'#20796d':'#5cae76'}/><path d="M0 0V-386" stroke="#bee197" strokeWidth="6"/></g>)}<path d="M-127 -75H127L89 174H-89Z" fill="url(#wood)"/></g>
<g transform="translate(970 810)">{[-18,11,26].map(i=><g key={i} transform={`rotate(${i})`}><path d="M0 0V-351" stroke="#c5825b" strokeWidth="28"/><ellipse cy="-389" rx="51" ry="84" fill="url(#wood)"/></g>)}<rect x="-116" y="-130" width="232" height="334" rx="44" fill="url(#tile)" stroke="#84bdbc" strokeWidth="6"/></g>
<path d="M0 939H1080V1920H0Z" fill="#193447"/>
<path d="M-42 954H1150L1322 1530H-230Z" fill="url(#wood)" stroke="#ffce97" strokeWidth="14"/>
{seq(25).map(i=><path key={i} d={`M0 ${967+i*21}q300 ${24*sin(i)} 560 0t600 0`} stroke="#532135" fill="none" opacity=".16" strokeWidth={2+i%4}/>)}
</g>;
function Onion({open=1}:{open?:number}){
 return <g>
 {seq(11).map(i=><path key={i} d={`M${5*i-25} 284q${i*9-45} 32 ${i*13-65} ${52+sin(i)*13}`} fill="none" stroke="#e1aa62" strokeWidth="5"/>)}
 <path d="M-28 -265Q-31 -380 -99 -409Q-40 -408 -8 -380L-16 -422L39 -399L22 -287Z" fill="url(#wood)"/>
 <path d={bulb} fill="url(#skin)" stroke="#ff96bf" strokeWidth="7"/>
 {seq(10).map(i=><path key={i} d={`M0 -291C${i*44-200} -155 ${i*135-610} 208 0 301`} fill="none" stroke="#ff99ca" strokeWidth="4" opacity=".26"/>)}
 <path d="M-291 -8Q-270 -108 -120 -174Q-218 -97 -235 -17Z" fill="#ffe2ef" opacity=".48"/>
 <g opacity={open} transform={`translate(${(1-open)*70-12} 0) scale(${open*.94} .955)`}>
 {seq(8).map(i=><g key={i} transform={`translate(0 ${i*12}) scale(${1-i*.119})`}><path d={bulb} fill="url(#flesh)" stroke="#92316e" strokeWidth={11+i}/><path d={bulb} fill="none" stroke="#fff4d8" strokeWidth="4" transform="scale(.966)"/></g>)}
 <path d="M-8 129Q-48 85 -12 13Q31 72 -8 129" fill="#ffefa5"/>
 </g></g>
}
const Mote=({k=1}:{k?:number})=><g transform={`scale(${k})`}><circle r="46" fill="#ffbd44" opacity=".15"/><circle r="26" fill="#ffbc37" opacity=".26"/><circle r="15" fill="url(#gold)"/><circle cx="-4" cy="-5" r="5" fill="#fff9c4"/></g>;
function Board({f}:{f:number}){
 const cut=f<150?f:f-148,open=move(cut,11,25),zoom=f>=151&&f<230?move(f,192,234):0;
 return <g><Kitchen/><ellipse cx="490" cy="1080" rx="390" ry="57" fill="#412037" opacity=".65"/>
 <g transform={`translate(490 ${749-45*move(f,1030,1062)}) scale(${1+zoom*4})`}><Onion open={open}/>
 {cut<46&&<g transform={`translate(${-85+move(cut,4,22)*150+move(cut,24,45)*1150} ${-337+move(cut,1,18)*647}) rotate(-9)`}>
 <path d="M-552 -210H316V0H-187Q-452 -14 -552 -210" fill="url(#steel)" stroke="#edfaff" strokeWidth="6"/><rect x="316" y="-220" width="486" height="97" rx="38" fill="#16243a"/>{[387,479,572].map(x=><circle key={x} cx={x} cy="-170" r="12" fill="url(#steel)"/>)}</g>}
 </g>
 {f>470&&seq(19).map(i=>{const t=((f+i*13)%82)/82;return <g key={i} opacity={sin(t*3.14)*move(f,478,494)} transform={`translate(${593+188*t+62*sin(i+t*5)} ${720-426*t})`}><Mote k={.38+i%4*.11}/></g>})}
 </g>
}
function Eye({f}:{f:number}){
 const hook=f<151;
 const m=(a:number,b:number)=>move(f,a,b);
 const blink=(b:number)=>m(b,b+5)-m(b+5,b+15);
 const sting=hook?.15:m(623,662)*(1-m(825,877));
 const close=Math.max(blink(73),blink(664),blink(817),blink(966),sting*.33);
 const wet=hook?m(62,104):m(724,791)*(1-.98*m(858,907));
 const upper= -324+close*538;
 const shape=`M-379 18Q-44 ${upper} 377 0Q23 221 -379 18Z`;
 const ix=hook?-39+30*m(87,111):-70+72*m(604,647)-37*m(916,948);
 const drop=hook?m(111,158):m(817,899);
 return <g>
 <path d="M-1550 -1800H1550V2620H-1550Z" fill="url(#face)"/>
 <path d="M-546 -800Q-288 -317 -548 65T-429 422Q-565 447 -647 305Z" fill="#832d38" opacity=".44"/>
 <path d="M-382 -305Q-131 -522 218 -393Q336 -351 440 -220Q179 -374 -104 -315Q-328 -205 -382 -305" fill="#412138" transform={`translate(0 ${50+sting*54})`}/>
 {seq(40).map(i=><ellipse key={i} cx={387*sin(i*17)} cy={188+(i*53)%270} rx={3+i%6} ry={2+i%4} fill="#9b3e35" opacity=".29"/>)}
 <path d="M-372 -29Q-6 -438 393 -40Q10 -388 -372 -29" fill="#843346"/>
 <path d="M-344 102Q36 307 368 55Q2 336 -344 102" fill="#a34545"/>
 <clipPath id="eye"><path d={shape}/></clipPath>
 <g clipPath="url(#eye)">
 <ellipse rx="414" ry="233" fill="url(#white)"/>
 {seq(8).map(i=><path key={i} d={`M${i%2?390:-390} ${i*27-114}l${i%2?-129:129} 21l${i%2?-31:31} -12`} fill="none" stroke="#e05255" opacity={.14+sting*.5} strokeWidth="4"/>)}
 <g transform={`translate(${ix} -19)`}><circle r="151" fill="url(#iris)" stroke="#13253e" strokeWidth="12"/>
 {seq(70).map(i=><path key={i} transform={`rotate(${i*137.508})`} d={`M0 66L${sin(i)*12} ${115+i%26}`} stroke={i%3?'#094961':'#feec96'} opacity=".48" strokeWidth={2+i%5}/>)}
 <circle r={74-sting*13} fill="#0b152b"/><circle cx="-51" cy="-64" r="31" fill="white"/><circle cx="39" cy="-87" r="12" fill="white"/><path d="M-113 56Q-25 143 78 81Q-18 168 -113 56" fill="#c6ffff" opacity=".7"/></g>
 <path d={`M-390 0Q0 ${219-100*wet} 395 -14V230H-390Z`} fill="#55d7ee" opacity={wet*.75} stroke="white" strokeWidth="9"/>
 </g>
 <path d={shape} fill="none" stroke="#8b3b42" strokeWidth="11"/>
 <path d={`M-379 18Q-44 ${upper} 377 0L436 -57Q409 9 359 21Q-35 ${upper-48} -379 18`} fill="#301c32"/>
 {seq(9).map(i=><path key={i} d={`M${370-i*14} ${upper*i*.032}q${30+i} -8 47 -61q-41 55 -66 60`} fill="#301c32"/>)}
 <path d="M-350 36Q5 211 347 21" fill="none" stroke="#d7ffff" strokeWidth={3+wet*11} opacity={.43+wet*.56}/>
 <g transform={`translate(${181+drop*32} ${83+drop*drop*358}) scale(${wet*(1-drop*.36)})`}>
 <path d="M0 -26C-12 3 -89 84 -21 121C40 151 69 91 32 44Z" fill="url(#wet)" stroke="#b2f5ff" strokeWidth="4"/><ellipse cx="-20" cy="77" rx="9" ry="22" fill="white"/></g>
 </g>
}
function Micro({f}:{f:number}){
 const cut=move(f,238,285),mix=move(f,352,401),product=move(f,399,437),rise=move(f,435,493);
 const zoom=.45+.55*move(f,230,318)+.32*move(f,328,392);
 return <g><rect width="1080" height="1920" fill="#150e36"/>
 <g transform={`translate(490 745) scale(${zoom}) rotate(-9)`}>
 {seq(35).map(i=>{const row=Math.floor(i/5)-3,x=(i%5-2)*698+row%2*216,y=row*460;
 return <g key={i} transform={`translate(${x} ${y})`}>
 <rect x="-340" y="-220" width="680" height="440" rx="86" fill="url(#cell)" stroke="#f2a3c4" strokeWidth="14"/>
 {i!==17&&<><rect x="-267" y="-165" width="495" height="301" rx="100" fill="url(#plasma)" stroke="#bd95fb" strokeWidth="7"/><ellipse cx="264" cy="70" rx="37" ry="66" fill="#fa998a"/>{seq(9).map(j=><circle key={j} cx={194*sin(i+j)} cy={93*cos(j*11)} r={9+j%6} fill="#a3f5ec" opacity=".6"/>)}</>}
 </g>})}
 <rect x="-340" y="-220" width="680" height="440" rx="86" fill="url(#cell)"/>
 <path d="M-65 -220H-252Q-340 -220 -340 -130V128Q-340 220 -250 220H-44L-11 165L-56 124L-23 38L-49 -42L-13 -157Z" fill="url(#plasma)" stroke="#affff3" strokeWidth="9" transform={`translate(${-cut*12} 0)`} opacity={1-mix*.83}/>
 <path d={`M${-51-cut*34} -220H-252Q-340 -220 -340 -130V128Q-340 220 -250 220H-15M${-51+cut*143} -220H250Q340 -220 340 -130V128Q340 220 250 220H-15`} fill="none" stroke="#ffcede" strokeWidth="14"/>
 <path d="M-53 -226L-13 -157L-49 -42L-23 38L-56 124L-11 165" fill="none" stroke="#130b2e" strokeWidth={cut*33} strokeDasharray="202 39" opacity={1-mix}/>
 {seq(14).map(i=>{const x=114*sin(i*17)+16*sin(f*.04+i),y=139*cos(i*7)+11*sin(f*.06+i);
 return <g key={i} transform={`translate(${x} ${y-372*rise})`}>
 <g opacity={1-product} transform={`rotate(${mix*148})`}>
 <path transform={`translate(${-184*(1-mix)} 0)`} d="M16 -12A20 20 0 1 0 16 12L0 0Z" fill="#79f6e1" stroke="#e2ffff" strokeWidth="3"/>
 <circle cx={180*(1-mix)} r="14" fill="#ffa7c8" stroke="#ffe8c8" strokeWidth="4"/></g>
 <Mote k={product*(.72+.28*sin(f*.1+i))}/></g>})}
 </g></g>
}
function Film({follow=false}:{follow?:boolean}){
 const f=interpolate(useCurrentFrame(),[0, 43, 154, 223, 314, 360, 469, 521, 586, 651, 705, 780, 828, 872, 947, 972, 1050],[0, 52, 151, 230, 241, 321, 398, 478, 552, 654, 748, 810, 850, 900, 1000, 1062, 1140]),m=(a:number,b:number)=>move(f,a,b);
 const travel=f>=552&&f<654;
 const z=travel?.57+.43*m(580,652):1+.16*m(654,741)-.18*m(850,939);
 const x=travel?703-216*m(580,652):487;
 const y=travel?539+175*m(580,652):714;
 const eye=(f>=52&&f<151)||(f>=552&&f<1000);
 return <StudioMaster words={words} platform={follow?'instagram':'youtube'} audio={{mix:'onion-v3/'+(follow?'follow':'youtube')+'.wav'}}>
 <svg width="1080" height="1920" viewBox="0 0 1080 1920">
 {defs}
 {eye?<><g transform={`translate(${x} ${y}) scale(${z})`}><Eye f={f}/></g>
 {travel&&<g transform={`translate(${204-645*m(585,646)} 1040) rotate(-21) scale(.66)`}><Onion/></g>}
 {f>=552&&f<850&&seq(12).map(i=>{
 const t=m(548+i*3,590+i*4),wash=m(809+i,842+i);
 return <g key={i} opacity={(1-wash)*(.64+.23*sin(i+f*.2))} transform={`translate(${220+(x-220)*t+104*sin(i*17)-wash*279} ${925+(y-925)*t-103*sin(t*3.14)+sin(i*9+f*.09)*36+wash*99})`}><Mote k={.4+i%3*.13}/></g>})}
 </>:f>=230&&f<478?<Micro f={f}/>:<Board f={f}/>}
 <rect width="1080" height="1920" fill="url(#veil)"/>
 </svg></StudioMaster>
}
export const OnionRev=()=> <Film/>;
export const OnionRevFollow=()=> <Film follow/>;
