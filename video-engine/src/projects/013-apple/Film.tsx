import {useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {move} from '../../components/filmMotion';
import {Apple} from './Apple';
import words from './words.json';
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const {sin,cos}=Math;
function Cells({f}:{f:number}){
 const open=move(f,136,175),zoom=move(f,172,233),air=move(f,503,554);
 return <g>
 <defs><radialGradient id="cell"><stop stopColor="#ffe8a4"/><stop offset="1" stopColor="#da893e"/></radialGradient><linearGradient id="knife"><stop stopColor="#e6ffff"/><stop offset=".65" stopColor="#778ca0"/><stop offset="1" stopColor="white"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="#18334a"/>
 <g transform={`translate(492 823) scale(${.51+zoom*.53}) rotate(-8)`}>
 {N(25).map(i=>{
 const x=(i%5-2)*791,y=(Math.floor(i/5)-2)*596;
 return <g key={i} transform={`translate(${x} ${y})`}>
 <rect x="-387" y="-285" width="774" height="570" rx="126" fill="url(#cell)" stroke="#fff2ba" strokeWidth="17"/>
 <rect x="-352" y="-248" width="704" height="496" rx="98" fill="#a6452d" stroke="#edaa57" strokeWidth="7"/>
 {N(23).map(j=><circle key={j} cx={307*sin(j*13+i)} cy={192*cos(j*47+i)} r={6+j%9} fill="#ffd17b" opacity=".32"/>)}
 {i!==12&&<ellipse cx="150" cy="0" rx="131" ry="175" fill="#fcb76b" opacity=".57"/>}
 </g>})}
 <path d={`M-76 -314L-22 -103 -64 56 -4 287H${open*136-4}L${open*136-64} 56 ${open*136-22} -103 ${open*136-76} -314Z`} fill="#19364c"/>
 <ellipse cx="165" rx="159" ry="219" stroke="#fff2cc" strokeWidth="8" fill="#fbb461" opacity={.7*(1-move(f,396,452))}/>
 {N(5).map(i=>{
 const y=(i-2)*79,t=move(f,395+i*7,470+i*6),reaction=move(f,553+i*4,588+i*5),link=move(f,635+i*3,687+i*4);
 const x=-185+sin(f*.044+i)*18;
 return <g key={i}>
 <g transform={`translate(${x} ${y}) rotate(${12*sin(f*.06+i)}) scale(${1+move(f,240,270)*.26})`}>
 <path d="M29 -22Q11 -47 -11 -32C-57 -45 -51 45 -11 32Q22 44 30 19L5 0Z" fill="#49d3ba" stroke="#c1fff0" strokeWidth="5"/>
 <ellipse cx="-21" cy="-12" rx="9" ry="6" fill="white" opacity=".65"/></g>
 <g transform={`translate(${(170+75*sin(i*17))*(1-t)+(x+43)*t+reaction*(288+63*sin(i*18))-link*80} ${y*(1-link*.55)})`}>
 <path d="M-24 0L-10 -21H13L25 0 12 21H-10Z" fill={reaction>.5?'#713016':'#ffc339'} stroke="#fff0a9" strokeWidth="4"/>
 </g></g>})}
 {N(16).map(i=><g key={i} opacity={move(f,498,509)*(1-move(f,548+i*2,579+i*2))} transform={`translate(${-110+sin(i*8)*(1-air)*313} ${-660+(i*32+417)*air}) rotate(${i*68+f})`}><circle r="17" fill="#75dbff"/><circle cx="24" r="17" fill="#b5f6ff"/></g>)}
 {N(31).map(i=><circle key={i} cx={70+143*sin(i*9)} cy={155*cos(i*5)} r={move(f,651+i,699+i)*(19+i%10)} fill="#612611" opacity=".75"/>)}
 </g>
 {f<195&&<path d="M-71 -906H82V-33L-17 92Z" fill="url(#knife)" transform={`translate(473 ${360+open*595-move(f,166,194)*1140}) rotate(-8)`}/>}
 </g>
}
function Soda({f}:{f:number}){
 const pop=move(f,851,869);
 return <g><rect width="1080" height="1920" fill="#0f475b"/>
 <path d="M365 648H615V806C615 935 802 860 802 1144V1920H178V1144C178 860 365 935 365 806Z" fill="#70cfcb" stroke="#b2f9e5" strokeWidth="15"/>
 <path d="M389 785H591C599 960 780 898 780 1140V1920H201V1140C201 898 380 960 389 785" fill="#a3421b"/>
 {N(74).map(i=><circle key={i} cx={490+(i%2?1:-1)*((i*27)%90)} cy={1190-(i*37+(f-839)*6)%Math.max(1,400+pop*402)} r={3+i%14} fill="none" stroke="#ffebac" strokeWidth="4"/>)}
 <path d="M226 1327V1110Q226 1007 327 950" fill="none" stroke="white" strokeOpacity=".54" strokeWidth="28"/>
 <g transform={`translate(${490+pop*201} ${630-pop*223}) rotate(${pop*67})`}><rect x="-157" y="-53" width="314" height="105" rx="22" fill="#ffbc3e"/>{N(14).map(i=><rect key={i} x={-139+i*21} y="-38" width="8" height="79" fill="#cc651c"/>)}</g></g>
}
function Film({follow=false}:{follow?:boolean}){
 const f=useCurrentFrame();
 return <StudioMaster words={words} platform={follow?'instagram':'youtube'} audio={{mix:'apple-v1/'+(follow?'Follow':'YouTube')+'.wav'}}>
 <svg width="1080" height="1920">{f<103?<Apple t={f}/>:f<737?<Cells f={f}/>:f<839?<Apple t={19+(f-737)*.75}/>:<Soda f={f}/>}</svg></StudioMaster>
}
export const Apple006=()=> <Film/>;
export const Apple006Follow=()=> <Film follow/>;
