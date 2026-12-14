import {Apple} from '../013-apple/Apple';
import {useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {move} from '../../components/filmMotion';
import words from './words.json';

const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const {sin,cos,PI}=Math;
const colors={
 pink:['#fff0e6','#ff94b4','#fc477f','#b21b61','#621946'],
 edge:['#ed427c','#931042','#521b44'],
 enamel:['#fffdf2','#ffefd9','#b6d3dd','#6092aa'],
 sugar:['#fffed1','#ffdf69','#f09325','#ba421f'],
 sea:['#0d213e','#166688','#3abed2','#14506a','#091936'],
 booth:['#081932','#174c64','#2a8a95','#103c52'],
 desk:['#479ca4','#19546b','#08223b'],
 foil:['#44768e','#f4ffff','#95c6cc','#3d637c','#fbffff'],
 berry:['#4f163a','#b33861','#ff8088','#9d2858'],
};
const Defs=()=> <defs>
 {Object.entries(colors).map(([id,list])=><linearGradient id={id} key={id} x2={id==='foil'?1:0} y2="1">{list.map((c,i)=><stop key={i} offset={i/(list.length-1)} stopColor={c}/>)}</linearGradient>)}
 <radialGradient id="orb" cx=".32" cy=".24" r=".8"><stop stopColor="#ffd6d9"/><stop offset=".45" stopColor="#ff77a1"/><stop offset=".86" stopColor="#d93075"/><stop offset="1" stopColor="#863563"/></radialGradient>
 <radialGradient id="light"><stop stopColor="#fffedb" stopOpacity=".5"/><stop offset="1" stopColor="#fffedb" stopOpacity="0"/></radialGradient>
 <linearGradient id="shade" x2="0" y2="1"><stop stopColor="#06162e" stopOpacity=".68"/><stop offset=".28" stopOpacity="0"/><stop offset=".59" stopOpacity="0"/><stop offset=".89" stopColor="#06152e" stopOpacity=".95"/></linearGradient>
 </defs>;
const Crystal=({x,y,r,angle=0}:{x:number;y:number;r:number;angle?:number})=><g transform={`translate(${x} ${y}) rotate(${angle}) scale(${r/30})`}>
 <circle r="67" fill="url(#light)"/><path d="M-29 -19L6 -33 32 -15 26 24 -9 34 -31 13Z" fill="url(#sugar)" stroke="#ffe89a" strokeWidth="2"/>
 <path fill="#fff9cd" d="M-29 -19L6 -33 32 -15 -5 -5Z"/><path d="M-5 -5L32 -15 26 24 -9 34Z" fill="#db6224" opacity=".48"/><path d="M-28 -18L-5 -5 31 -15M-5 -5L-9 32" stroke="white" strokeWidth="3" fill="none"/>
 </g>;
const Shop=({f}:{f:number})=><g>
 <rect width="1080" height="1920" fill="url(#booth)"/>
 {N(9).map(i=><path key={i} d={`M${i*148-50} 0v1210M0 ${i*148}h1080`} stroke="#92efed" opacity=".12" strokeWidth="4"/>)}
 <circle cx="443" cy="605" r="630" fill="url(#light)"/>
 {[102,965].map((x,i)=><g key={x} transform={`translate(${x} ${i?380:470})`}><path d="M0 -500V0" stroke="#071c33" strokeWidth="10"/><circle cy="54" r="220" fill="url(#light)"/><circle cy="54" r="34" fill="#ffeab2"/><path d="M-102 53Q-83 -37 0 -34Q78 -37 102 53Z" fill="url(#foil)"/><ellipse cy="52" rx="103" ry="9" fill="#ffdf90"/></g>)}
 {[-20,979].map((x,k)=><g key={k} transform={`translate(${x} 1045)`} opacity=".74">
 <rect x="-121" y="-314" width="242" height="310" rx="44" fill="#82d6da" fillOpacity=".35" stroke="#bdfeff" strokeWidth="5"/>
 {N(34).map(i=><circle key={i} cx={-88+(i%5)*43+8*sin(i)} cy={-27-Math.floor(i/5)*34+6*cos(i)} r="21" fill={['#f59ab0','#ffe28b','#87e7e0'][i%3]}/>)}
 <rect x="-108" y="-338" width="216" height="47" rx="14" fill="url(#foil)"/><path d="M-86 -250v121" stroke="white" strokeWidth="15" opacity=".58" strokeLinecap="round"/></g>)}
 <path d="M0 1045H1080V1920H0Z" fill="url(#desk)"/><path d="M0 1046H1080" stroke="#bff" strokeWidth="6"/>
 {N(13).map(i=><path key={i} d={`M${i*120-160} 1049l${(i-6)*170} 875M0 ${1050+i*i*11}H1080`} stroke="#acdadd" strokeOpacity=".14" strokeWidth="3"/>)}
 <ellipse cx="495" cy="1120" rx={310+16*sin(f*.08)} ry="43" fill="#071e35" opacity=".55"/>
 </g>;
const Ribbon=({f}:{f:number})=>{
 const draw=move(f,0,19),lift=sin(f*.083)*12;
 return <g transform={`translate(484 ${803+lift}) rotate(-15)`}>
 <g transform={`translate(${-260*draw} ${160*draw}) rotate(${-18*draw})`} opacity={1-move(f,12,29)}>
 <path d="M-327 -113H24L-9 -45 20 56 -12 129H-330L-362 109 -335 81 -369 50 -338 21 -360 -6 -332 -48 -357 -91Z" fill="url(#foil)"/><path d="M-307 -112H-79V129H-307Z" fill="#197992"/>{N(4).map(i=><path key={i} d={`M${-306+49*i} -110l40 236`} stroke="#8eebdb" strokeWidth="16"/>)}</g>
 <path d="M-324 75L-312 -60Q-306 -90 -268 -88H265Q319 -80 318 -32V97L254 151H-271Q-330 148 -324 75" fill="url(#edge)"/>
 <rect x="-315" y="-109" width="634" height="223" rx="42" fill="url(#pink)" stroke="#ffc4cb" strokeWidth="5"/>
 <rect x="-286" y="-84" width="575" height="170" rx="25" fill="none" stroke="#9c154f" strokeOpacity=".32" strokeWidth="6"/>
 {N(70).map(i=><circle key={i} cx={260*sin(i*47)} cy={69*cos(i*58)} r={2+i%4} fill={i%2?'#fff4d9':'#d41b63'} opacity=".44"/>)}
 <path d="M-264 -94H86" stroke="white" strokeWidth="9" strokeLinecap="round" opacity=".68"/>
 </g>
};
const Tooth=({x,y,k}:{x:number;y:number;k:number})=><g transform={`translate(${x} ${y}) scale(1 ${k})`}>
 <path d="M-196 -559Q-157 -348 -215 -224C-247 -59 -116 33 -48 -7Q0 -29 59 -4C182 20 233 -93 204 -225L160 -558Z" fill="url(#enamel)" stroke="#477393" strokeWidth="6"/>
 <path d="M-179 -241Q-205 -73 -115 -51" fill="none" stroke="#fffef7" strokeWidth="24" strokeLinecap="round"/>
 <path d="M-123 -26Q-53 -74 32 -42T152 -58Q79 -26 -19 -25Z" fill="#779db4" opacity=".35"/>
 </g>;
const chew=(f:number)=>Math.pow((1+cos((f-65)*PI/20))/2,2);
const Mouth=({f,sugar}:{f:number;sugar:boolean})=>{
 const k=chew(f),h=144-k*90;
 return <g>
 <rect width="1080" height="1920" fill="url(#berry)"/>
 <ellipse cx="530" cy="841" rx="708" ry="518" fill="#511637"/>
 <path d={`M-60 1050Q410 ${599+100*k} 1110 966V1350H-60Z`} fill="url(#berry)"/>
 {[-1,1].map(j=><g key={j} transform={`translate(${j*(k*24-12)} 0)`}>{[-1,0,1].map(i=><Tooth key={i} x={504+i*437} y={792+j*(h+Math.abs(i)*55)} k={-j}/>)}</g>)}
 <g transform={`translate(498 792) scale(${1+.41*k} ${h/144})`}>
 <path d="M-292 0C-309 -111 -172 -164 -48 -128Q12 -100 88 -136C284 -201 360 82 214 121C55 164 -10 111 -98 138Q-280 163 -292 0Z" fill="url(#pink)" stroke="#a71559" strokeWidth="6"/>
 <path d="M-243 -59C-122 -148 48 -20 174 -91M-147 88C-39 52 136 124 225 26" fill="none" stroke="#b7215b" strokeOpacity=".55" strokeWidth="13" strokeLinecap="round"/>
 <path d="M-254 -48Q-203 -121 -117 -103" stroke="#ffded3" strokeWidth="14" strokeLinecap="round" fill="none"/>
 {sugar&&N(12).map(i=><Crystal key={i} x={-198+i%6*79} y={-45+Math.floor(i/6)*82+14*sin(i)} r={14+6*sin(i*7)} angle={i*67}/>)}
 </g>
 {N(7).map(i=><path key={i} d={`M${i*171-30} ${760+h}q33 -24 71 -8`} fill="none" stroke="#adfafa" opacity=".58" strokeWidth="7" strokeLinecap="round"/>)}
 </g>
};
const Liquid=({f}:{f:number})=><g>
 <rect width="1080" height="1920" fill="url(#sea)"/>
 {N(38).map(i=><g key={i} transform={`translate(${530+536*sin(i*49)+18*sin(i+f*.061)} ${1820-(i*339+f*(1+i%4))%1940}) scale(${.18+i%6*.17})`} opacity=".43">
 <circle r="28" fill="#9efffc" fillOpacity=".17" stroke="#bafffa" strokeWidth="3"/><path d="M-19 -8Q-13 -20 -4 -19" stroke="white" strokeLinecap="round" strokeWidth="6" fill="none"/></g>)}
 </g>;
const Inside=({f}:{f:number})=>{
 const flow=move(f,284,340),zoom=move(f,122,180),swell=f<255?0:sin((f-255)*.17)*.046;
 return <g>
 <Liquid f={f}/>
 <g transform={`translate(491 ${783+flow*180}) scale(${.76+zoom*.44+swell} ${.76+zoom*.44-swell})`}>
 <rect x="-446" y="-248" width="892" height="518" rx="155" fill="url(#edge)"/>
 <rect x="-446" y="-272" width="892" height="503" rx="147" fill="url(#pink)" stroke="#ffb3c7" strokeWidth="9"/>
 <rect x="-409" y="-235" width="818" height="428" rx="117" fill="#922453" stroke="#f95a91" strokeWidth="9"/>
 {N(11).map(i=><path key={i} d={`M-352 ${i*28-167}q124 ${123*sin(i)} 237 0t222 0t248 0`} fill="none" stroke={i%2?'#f4819d':'#dc4177'} strokeWidth="16" opacity=".6" strokeLinecap="round"/>)}
 {N(15).map(i=>{
 const x=-301+i%5*146+18*cos(i),y=-149+Math.floor(i/5)*130+16*sin(i);
 const t=move(f,292+4*i,335+4*i);
 return <g key={i} transform={`translate(${x+sin(i+f*.03)*t*86} ${y-t*(290+y*.66+i%4*52)})`}>
 <Crystal x={0} y={0} r={(30+7*sin(i))*(1-t)} angle={i*79+t*114}/>
 {N(6).map(j=><circle key={j} cx={t*66*cos(j*1.05+i)} cy={t*66*sin(j*1.05+i)} r={t*7} fill="#ffe590" opacity={1-move(f,363+i*2,406+i)}/>)}
 </g>})}
 </g>
 <path d={`M-10 ${-100+flow*964}Q260 ${180+flow*960} 553 ${-50+flow*960}T1100 ${-100+flow*960}V-810H-10Z`} fill="#7bf2ff" opacity={.17*flow} stroke="#bcfaff" strokeWidth="11"/>
 </g>
};
const Elastic=({f,hero=false}:{f:number;hero?:boolean})=>{
 const z=hero ? .4+.19*sin(f*.1):move(f,675,714)-move(f,728,761);
 const strands=hero?0:move(f,555,601);
 const w=274+z*187,h=155-85*z;
 const d=`M${-w} -116C${-w+86} -236 -184 ${-h+24} 0 ${-h+19}S${w-69} -214 ${w} -119Q${w+69} 9 ${w} 126C${w-81} 229 190 ${h} 0 ${h}S${-w+47} 235 ${-w} 111Q${-w-50} -12 ${-w} -116Z`;
 return <g transform={`translate(500 ${790+sin(f*.078)*14}) rotate(${hero?-21:sin(f*.04)*5})`}>
 <path d={d} fill="url(#pink)" stroke="#ff9dba" strokeWidth="7"/>
 <path d={d} transform="scale(.94 .78)" fill="#631740" opacity={strands}/>
 <path d={`M${-w+16} -94q20 -59 92 -49M${w-73} -140q57 -8 69 77`} fill="none" stroke="#ffe5df" strokeWidth="16" strokeLinecap="round"/>
 <g opacity={strands}>
 {N(4).map(i=>{
 const path=N(115).map(j=>{
 const t=j/114, ang=t*PI*10+i*1.7+f*.017;
 return (j?'L':'M')+((2*t-1)*(w-47)+cos(ang)*(36-29*z))+' '+((i-1.5)*(40-24*z)+sin(ang)*(38-29*z)+sin(t*7+i)*9);
 }).join(' ');
 return <g key={i}><path d={path} fill="none" stroke="#42143d" strokeWidth="21"/><path d={path} fill="none" stroke={['#ffd2bc','#fc739d','#ffa2cd','#ffd8d7'][i]} strokeWidth="13" strokeLinecap="round"/><path d={path} fill="none" stroke="#fff1de" strokeDasharray="2 20" strokeWidth="5" strokeLinecap="round"/></g>})}</g>
 {hero&&f<855&&N(10).map(i=><Crystal key={i} x={-271+i*59} y={-45+sin(i*9)*43} r={18+i%3*4} angle={i*31}/>)}
 </g>
};
function Film({follow=false}:{follow?:boolean}){
 const f=useCurrentFrame();
 return <StudioMaster words={words} platform={follow?'instagram':'youtube'} audio={{mix:'gum-v2/'+(follow?'follow':'youtube')+'.wav'}}>
 <svg width="1080" height="1920" viewBox="0 0 1080 1920">
 <Defs/>
 {f>=905?<Apple t={f-905}/>:f<46?<><Shop f={f}/><Ribbon f={f}/></>:f<122?<Mouth f={f} sugar/>:f<421?<Inside f={f}/>:f<774?<><Liquid f={f}/><Elastic f={f}/></>:f<855?<Mouth f={f} sugar={false}/>:<><Shop f={f}/><Elastic f={f} hero/></>}
 <rect width="1080" height="1920" fill="url(#shade)"/>
 </svg></StudioMaster>
}
export const GumSeries=()=> <Film/>;
export const GumSeriesFollow=()=> <Film follow/>;
