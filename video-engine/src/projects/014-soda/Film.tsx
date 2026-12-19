import {useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {move} from '../../components/filmMotion';
import words from './words.json';
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const {sin,cos}=Math;
const glass="M365 648H615V806C615 935 802 860 802 1144V1920H178V1144C178 860 365 935 365 806Z";
const Defs=()=> <defs>
 {Object.entries({glass:['#137985','#c3fff5','#48b1af','#127181','#9febe6','#246671'],cola:['#632027','#ca4c12','#ffad29','#bc390b','#65152a'],gold:['#b95516','#ffbb33','#fff7a1','#ffab24','#ac4516'],choc:['#dc8753','#843721','#4b1720','#291527']}).map(([id,cs])=><linearGradient id={id} key={id} x2="1" y2={id==='choc'?1:0}>{cs.map((c,i)=><stop key={i} offset={i/(cs.length-1)} stopColor={c}/>)}</linearGradient>)}
 {['#299e9a','#ffb237','#fffbd0'].map((c,i)=><radialGradient id={'r'+i} key={i} cx=".43" cy=".39" r=".68"><stop stopColor={c} stopOpacity={i===2 ? .12:1}/><stop offset="1" stopColor={['#071831','#7d1a15','#fff3af'][i]} stopOpacity={i===2 ? .68:1}/></radialGradient>)}
 <clipPath id="b"><path d={glass}/></clipPath></defs>;
const Bubble=({x,y,r}:{x:number;y:number;r:number})=><g transform={`translate(${x} ${y}) scale(${r/100})`}>
 <circle r="96" fill="url(#r2)" stroke="#fff1a9" strokeWidth="6"/>
 <path d="M-74 -20Q-62 -65 -17 -74M56 59L64 46" fill="none" stroke="white" strokeLinecap="round" strokeWidth="12"/>
 <path d="M-65 54Q-17 107 51 66Q-12 81 -65 54" fill="#ffd260"/></g>;
const Gas=({x,y,a}:{x:number;y:number;a:number})=><g transform={`translate(${x} ${y}) rotate(${a})`}>
 <circle r="12" fill="#322a45" stroke="#ffd990" strokeWidth="2"/>{[-15,15].map(i=><circle key={i} cx={i} r="10" fill="#bcfbff" stroke="#378da4" strokeWidth="2"/>)}</g>;
const Room=({f}:{f:number})=><g><rect width="1080" height="1920" fill="url(#r0)"/>
 {N(18).map(i=><path key={i} d={`M${i*136} 0v1820M0 ${i*136}h1080`} stroke="#98eeea" strokeWidth="3" opacity=".09"/>)}
 {N(29).map(i=><circle key={i} cx={530+522*sin(i*9)} cy={688+494*cos(i*31)+10*sin(f*.04+i)} r={11+i*2} fill="#fff3bf" opacity=".1"/>)}
 <path d="M0 1120H1080V1920H0Z" fill="#143448"/><path d="M0 1120H1080" stroke="#8fdcd7" strokeWidth="7"/></g>;
function Bottle({f}:{f:number}){
 const intro=f<73,finish=f>=802,t=intro?f:finish?f-778:f-377;
 const pop=move(t,4,20),zoom=intro?1.07+.03*sin(f*.08):finish?1.15:1+move(f,88,165)*.55-move(f,322,376)*.55;
 const detail=move(f,80,129)*(1-move(f,353,374));
 return <g transform={`translate(492 ${intro?780:810}) scale(${zoom}) rotate(${intro?-9:0}) translate(-490 -795)`}>
 <path d={glass} fill="url(#glass)" stroke="#a1ffea" strokeWidth="11"/>
 <g clipPath="url(#b)">
 <path d="M389 785H591C599 960 780 898 780 1140V1920H201V1140C201 898 380 960 389 785" fill="url(#cola)"/>
 <ellipse cx="490" cy="785" rx="102" ry="15" fill="#ffcb64"/>
 {N(92).map(i=>{
 const h=(i*71+Math.max(t,0)*(3+i%7))%550;
 return <g key={i} opacity={pop}><Bubble x={490+sin(i*29+f*.04)*Math.min(269,85+(550-h)*.64)} y={1330-h} r={6+i%16}/></g>})}
 <g opacity={detail}>{N(46).map(i=><Gas key={i} x={490+sin(i*5)*((i%10)<4?84:220)+sin(i+f*.06)*14} y={747+i%10*43+18*sin(i*37+f*.09)} a={f+i*43}/>)}</g>
 <path d="M229 1370V1121Q229 1013 323 961M402 871V692" stroke="white" opacity=".59" fill="none" strokeWidth="22" strokeLinecap="round"/>
 {N(38).map(i=><Bubble key={i} x={490+sin(i*57)*295} y={1034+i*14} r={3+i%9}/>)}</g>
 <rect x="340" y="623" rx="22" width="300" height="62" fill="url(#glass)" stroke="#bdfff4" strokeWidth="6"/>
 <ellipse cx="490" cy="625" rx="143" ry="20" fill="#123a49" stroke="#9de9df" strokeWidth="8"/>
 {N(32).map(i=>{
 const u=Math.max(0,(t-7-i%12)/39);
 return <g key={i} opacity={Math.min(1,u*10)*Math.max(0,1-u)}><Bubble x={490+sin(i*16)*(48+u*375)} y={765-u*(740+i%5*85)+536*u*u} r={7+i%19}/></g>})}
 <g transform={`translate(${490+pop*202} ${622-233*pop+Math.max(0,t-28)*.6}) rotate(${pop*51})`}>
 <rect x="-157" y="-53" width="314" height="105" rx="22" fill="url(#gold)" stroke="#eb8423" strokeWidth="6"/>
 {N(15).map(i=><rect key={i} x={-141+i*19} y="-37" width="7" height="71" rx="3" fill="#ac4716" opacity=".55"/>)}
 <ellipse cy="-48" rx="146" ry="14" fill="#ffe499"/></g>
 </g>
}
function Macro({f}:{f:number}){
 const grow=move(f,581,685),lift=move(f,697,762),burst=move(f,769,782);
 const x=321+121*grow+lift*81+sin(f*.09)*lift*31,y=906-307*lift;
 return <g>
 <rect width="1080" height="1920" fill="url(#r1)"/>
 {N(41).map(i=><circle key={i} cx={550+529*cos(i*33)} cy={1870-(f*1.7+i*129)%1880} r={3+i%7} opacity=".38" fill="#ffde7d"/>)}
 <g transform={`translate(${-398*lift} 0)`}>
 <path d="M0 0H282V824L158 902 282 985V1920H0Z" fill="url(#glass)" stroke="#c6fff3" strokeWidth="13"/>
 <path d="M119 0V733L56 911 126 1068V1920" fill="none" stroke="white" opacity=".44" strokeWidth="18"/>
 <path d="M172 903L286 835Q355 909 286 974Z" fill="#ffe6a9" opacity=".76"/>
 <path d={`M270 842Q${x} 887 ${x} 830V976Q${x} 923 270 969Z`} fill="#ffeab3" opacity={.48*(1-lift)}/></g>
 {N(19).map(i=>{
 const u=move(f,570+i*4,606+i*4);
 return <g key={i} opacity={(1-u)*.95}><Gas x={693+259*sin(i*77)+22*sin(f*.04+i)-u*310} y={898+(1-u)*427*cos(i*64)} a={f*1.6+i*28}/></g>})}
 <path d={`M0 0H1080V${-100+lift*609}Q795 ${-152+lift*609} 531 ${-100+lift*609}T0 ${-100+lift*609}Z`} fill="#10455b" stroke="#fff5b1" strokeWidth="12"/>
 <Bubble x={x} y={y} r={(94+139*grow)*(1-burst)}/>
 {N(18).map(i=><circle key={i} cx={x+sin(i*38)*burst*390} cy={598-burst*(538+i%6*35)+burst*burst*513} r={burst*(1-move(f,783,800))*(7+i%14)} fill="#ffeaa4"/>)}
 </g>
}
function Chocolate({f}:{f:number}){
 const m=move(f,911,966);
 return <g transform="translate(490 784) rotate(-17)">
 <ellipse cy="298" rx={287+80*m} ry={46+41*m} fill="#4f1e18"/>
 <rect x="-320" y="-244" width="640" height="485" rx="26" fill="#471b1b"/>
 {N(6).map(i=><g key={i} transform={`translate(${i%3*208-309} ${Math.floor(i/3)*220-254})`}>
 <rect width="198" height="214" rx={18+m*22} fill="url(#choc)"/>
 <rect x="25" y="24" width="148" height="157" rx="15" fill="#87442b" stroke="#6b301d" strokeWidth="6"/>
 <path d="M31 99V45Q31 30 49 30H139" stroke="#ce8654" strokeWidth="7" fill="none" strokeLinecap="round"/>
 </g>)}
 {N(5).map(i=><rect key={i} x={i*115-286} y="162" width="119" height={50+m*(120+47*sin(i*8))} rx="54" fill="url(#choc)"/>)}
 </g>
}
function Film({follow=false}:{follow?:boolean}){
 const f=useCurrentFrame();
 return <StudioMaster words={words} platform={follow?'instagram':'youtube'} audio={{mix:'soda-v1/'+(follow?'Follow':'YouTube')+'.wav'}}>
 <svg width="1080" height="1920" viewBox="0 0 1080 1920"><Defs/><Room f={f}/>
 {f>=893?<Chocolate f={f}/>:f>=457&&f<802?<Macro f={f}/>:<Bottle f={f}/>}
 </svg></StudioMaster>
}
export const Soda007=()=> <Film/>;
export const Soda007Follow=()=> <Film follow/>;

