import {AbsoluteFill,Audio,staticFile,useCurrentFrame} from 'remotion';
import {move,settle,lift} from '../../components/filmMotion';
import lines from './lines.json';
const list=(n:number)=>Array.from({length:n},(_,i)=>i);
const grain='M-10 277C-88 215 -286 35 -235 -148C-194 -288 131 -330 222 -166C318 8 101 226 -10 277Z';
const palette={honey:['#ffffad','#ffc125','#dc6209','#853121'],cream:['white','#fffde3','#ffdf98','#b46b36'],iron:['#659397','#264251','#101c30'],sky:['#fffbc5','#ffd893','#76bbb7'],wall:['#398885','#164959','#092235'],red:['#ff9160','#db402a','#701930'],cell:['#fff8c2','#ffc771','#bf5c29'],blue:['white','#51edff','#0d70b1']};
const Kitchen=()=> <g>
<rect width="1080" height="1920" fill="url(#wall)"/>
{list(10).map(i=><path key={i} d={`M0 ${i*145}h1080M${i*145} 0v1400`} stroke="#a9d6c8" strokeWidth="5" opacity=".15"/>)}
<rect x="-80" y="-40" width="740" height="850" rx="40" stroke="#de9056" strokeWidth="42" fill="url(#sky)"/>
<path d="M265 0V800M0 345H666" stroke="#fff0c1" strokeWidth="30"/>
{list(13).map(i=><path key={i} transform={`translate(130 700) rotate(${i*24-140}) scale(${.6+i%4*.22})`} d="M0 0Q-85 -144 15 -216Q76 -94 0 0" fill={['#247468','#4f995a','#85b547'][i%3]}/>)}
<path d="M20 625H240L211 815H60Z" fill="url(#red)"/><path d="M0 665H251" stroke="#ffa35e" strokeWidth="25"/>
<path d="M730 173H1080" stroke="#edb671" strokeWidth="18"/>
{[810,992].map((x,i)=><g key={x} transform={`translate(${x} 190) rotate(${i?8:-5})`}><rect x="-18" y="0" width="36" height="315" rx="17" fill="#d08047"/><ellipse cy="322" rx="83" ry="111" fill="url(#iron)" stroke="#ffa863" strokeWidth="12"/><ellipse cy="33" rx="7" ry="12" fill="#234753"/></g>)}
<rect y="806" width="1080" height="1114" fill="#a65836"/>{list(22).map(i=><path key={i} d={`M0 ${840+i*53}q390 -21 1080 0`} stroke="#ffc776" strokeWidth={i%4+2} opacity=".36"/>)}
<ellipse cx="500" cy="1065" rx="904" ry="332" fill="url(#iron)" stroke="#ffbb72" strokeWidth="27"/>
<ellipse cx="500" cy="1070" rx="800" ry="251" fill="#131f2c" stroke="#46707a" strokeWidth="9"/>
</g>;
const Hull=()=> <><path d={grain} fill="url(#honey)" stroke="#ffcb56" strokeWidth="6"/><path d="M-195 -69Q-195 -234 40 -231Q-125 -196 -195 -69" fill="#ffffd6"/><path d="M-9 270Q-143 55 -52 -18Q14 -91 71 38Q71 161 -9 270" fill="url(#cell)"/><path d="M-8 249Q36 64 -16 12Q59 44 -8 249" fill="#af5519"/></>;
const Puff=({age}:{age:number})=><g>{list(14).map(i=> <g key={i} transform={`rotate(${i*137}) translate(0 ${-Math.min(1,age/7)*(i<8?147:59)}) scale(${Math.max(0,settle(age-i*.46))*(1+i%3*.08)})`}>
<path d="M-84 41C-142 6 -128 -63 -87 -73C-90 -148 13 -158 36 -98C132 -123 150 9 88 32Q78 117 0 80Q-68 112 -84 41" fill="url(#cream)"/>
<path d="M-82 -67Q-44 -57 -46 -17Q-55 -56 -82 -67M45 -94Q11 -58 39 -27Q-10 -58 45 -94M-40 82Q-11 17 47 34Q0 37 -40 82" fill="#bf6a26" opacity=".6"/>
{list(6).map(j=><ellipse key={j} cx={Math.sin(j*7+i)*52} cy={-90+j*22} rx={3+j%4} ry={3+j%3} fill="#dc9b53" opacity=".32"/>)}</g>)}</g>;
const Inside=({f}:{f:number})=>{
 const m=(a:number,b:number)=>move(f,a,b),heat=m(302,369),soft=m(485,534),steam=m(352,390),split=m(562,595);
 return <g>
{list(5).map(i=><path key={i} transform={`translate(${i*79-158} ${321+10*Math.sin(f*.25+i)})`} d="M0 0q26 -28 0 -53t0 -54" fill="none" stroke="#ff943c" strokeWidth="12" strokeLinecap="round" opacity={heat*(1-split)}/>)}
<g opacity={1-m(563,571)}><Hull/><g clipPath="url(#slice)"><path d={grain} transform="scale(.91)" fill="#db7934"/>
<g clipPath="url(#cells)">{list(100).map(i=><rect key={i} x={i%10*49-247+Math.sin(i)*6} y={Math.floor(i/10)*51-249} width={52+soft*10} height={54+soft*9} rx={19-soft*13} fill="url(#cell)"/>)}
<rect x="-255" y="-266" width="510" height="542" fill="#ff5f19" opacity={heat*.42}/>
{list(7).map(i=><g key={i} transform={`translate(${Math.sin(i*2.7)*134} ${i*46-162}) scale(${m(246+i,264+i)})`}><path d="M0 -47Q-54 16 0 25Q52 17 0 -47" fill="url(#blue)" opacity={1-steam}/><circle r={steam*(27+18*m(405,479)+3*Math.sin(f*.22+i))} stroke="white" fill="#c4ffff" fillOpacity=".54" strokeWidth="4"/></g>)}
</g></g>
{list(5).map(i=><path key={i} opacity={m(426,452)*(1-m(480,506))} transform={`translate(0 -54) rotate(${i*72}) translate(0 ${-103-45*m(449,480)})`} d="M-9 18V-20H-26L0 -55L26 -20H9V18Z" fill="#19354a"/>)}
<path d="M-9 -270L39 -177L-38 -99L13 -12L-31 69L17 142L-9 270" pathLength="1" strokeDasharray="1" strokeDashoffset={1-m(553,566)} stroke="#643112" strokeWidth="13" fill="none"/></g>
{[-1,1].map(i=><g key={i} transform={`translate(${i*split*242} ${split*130}) rotate(${i*split*65})`} clipPath={`url(#half${i})`} opacity={m(562,567)*(1-m(595,640))}><Hull/></g>)}
{list(11).map(i=><path key={i} d="M0 0q-38 -58 0 -104t0 -114" stroke="white" strokeWidth={13+i%4*5} strokeLinecap="round" fill="none" transform={`rotate(${i*31}) translate(0 ${-65-303*m(566+i,636+i)})`} opacity={m(564+i,582+i)*(1-m(603,647))*.8}/>)}
</g>};
export const Picture=({f,captionFrame=f,phrases=lines}:{f:number;captionFrame?:number;phrases?:typeof lines})=>{
const m=(a:number,b:number)=>move(f,a,b),intro=f<134,age=intro?f-28:(f-560)*.41,macro=m(134,196)*(1-m(705,743)),bowl=m(708,747),jump=Math.max(0,Math.min(1,intro?(f-27)/104:(f-585)/177)),cap=phrases.find(l=>l.start<=captionFrame&&l.end>captionFrame),scale=intro?.73+.16*m(30,90):.75+.5*macro-.19*bowl;
return <svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>
{Object.entries(palette).map(([id,colors])=><radialGradient key={id} id={id} cx="31%" cy="24%" r="79%">{colors.map((color,i)=><stop key={i} offset={i/(colors.length-1)} stopColor={color}/>)}</radialGradient>)}
<linearGradient id="shade" x2="0" y2="1"><stop stopColor="#041a2c" stopOpacity="0"/><stop offset=".65" stopColor="#041a2c" stopOpacity=".95"/></linearGradient>
<clipPath id="slice"><rect x="-300" y="-300" width={600*m(159,204)} height="600"/></clipPath><clipPath id="cells"><path d={grain} transform="scale(.9)"/></clipPath>
{[-1,1].map(i=><clipPath key={i} id={`half${i}`}><path d={`M0 -300L38 -177L-38 -99L13 -12L-31 69L17 142L0 300H${300*i}V-300Z`}/></clipPath>)}
</defs>
<g transform={`translate(${-35*macro} ${-65*macro}) scale(${1+.08*macro})`}><Kitchen/></g>
{[32,177,834,1020].map((x,i)=><g key={x} transform={`translate(${x} ${915+i%2*142}) rotate(${45+i*62}) scale(.28)`}><Hull/></g>)}
<rect width="1080" height="1920" fill="#032038" opacity={.21+macro*.67}/>
<ellipse cx={500+lift(jump,60)} cy="1080" rx={212-lift(jump,78)} ry="27" opacity={.36-lift(jump,.23)}/>
<g transform={`translate(500 ${1068+(1-bowl)*1250})`}><ellipse rx="451" ry="151" fill="#822d23"/>{list(8).map(i=><g key={i} transform={`translate(${i*90-320} ${-48-58*(i%2)}) rotate(${i*78}) scale(.34)`}><Puff age={40}/></g>)}<path d="M-450 0Q-380 488 0 488Q380 488 450 0Q0 221 -450 0" fill="url(#red)"/><clipPath id="bowl"><path d="M-450 0Q-380 488 0 488Q380 488 450 0Q0 221 -450 0"/></clipPath><g clipPath="url(#bowl)">{[-3,-2,-1,0,1,2,3].map(i=><path key={i} d={`M${i*119} ${110-i*i*8}l${-i*55} 440`} stroke="#fff0c1" strokeWidth="54"/>)}</g><path d="M-450 0Q0 221 450 0" fill="none" stroke="#fff6d5" strokeWidth="30"/></g>
<g transform={`translate(${499+lift(jump,60)} ${intro?874+16*m(21,28)-lift(jump,275):865-142*macro-lift(jump,108)-54*bowl+lift(m(755,771),20)}) rotate(${intro?jump*289:jump*71}) scale(${scale})`}>
{intro?f<34&&<g transform={`scale(1 ${1-.08*m(21,28)})`}><Hull/></g>:f<650&&<Inside f={f}/>}
{age>=0&&<g transform={`scale(${intro?1:.45+.55*m(620,680)})`}><Puff age={age}/></g>}
</g>
<rect y="1050" width="1080" height="870" fill="url(#shade)"/>
{cap&&<foreignObject x="82" y="1210" width="816" height="270"><div style={{color:'#fff9e8',background:'rgba(5,22,35,.8)',borderRadius:32,padding:14,font:'900 68px/1.1 Arial',textAlign:'center',textShadow:'0 5px 7px #071626',textWrap:'balance'}}>{cap.text.split(' ').map((t,i)=><span key={i} style={{color:/^(popcorn|starch|steam|water|pressure|splits|foam|crunchy|pop)\b/i.test(t)?'#ffcb4a':undefined}}>{t} </span>)}</div></foreignObject>}
</svg>};
export const Popcorn=()=> <AbsoluteFill><Audio src={staticFile('popcorn/master.wav')}/><Picture f={useCurrentFrame()}/></AbsoluteFill>;
