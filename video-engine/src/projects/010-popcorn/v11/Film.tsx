import {useCurrentFrame} from 'remotion';
import {move,settle,lift} from '../../../components/filmMotion';
import {StudioMaster,Label,Reveal,Cover} from '../../../components/StudioMaster';

import words from '../v10/words.json';
import {interpolate} from 'remotion';
import clock from '../clock9.json';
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
 const m=(a:number,b:number)=>move(f,a,b),heat=m(302,369),soft=m(418,542),steam=m(352,390),split=m(562,584);
 return <g>
{list(5).map(i=><path key={i} transform={`translate(${i*79-158} ${321+10*Math.sin(f*.25+i)})`} d="M0 0q26 -28 0 -53t0 -54" fill="none" stroke="#ff943c" strokeWidth="12" strokeLinecap="round" opacity={heat*(1-split)}/>)}
<g opacity={heat*(1-m(559,578))}>
{list(4).map(i=><path key={i} d={grain} transform={`scale(${1.01+i*.029+.012*Math.sin(f*.23-i)})`} stroke="#ff9b32" strokeWidth="9" fill="none" opacity={.36-i*.08}/>)}
</g><g opacity={1-m(566,583)}><Hull/><g clipPath="url(#slice)"><path d={grain} transform="scale(.91)" fill="#db7934"/>
<g clipPath="url(#cells)">
{list(168).map(i=>{
 const angle=i*2.39996,r=19*Math.sqrt(i),w=Math.sin(f*.085+i)*soft;
 return <g key={i} transform={`translate(${r*Math.cos(angle)*(1-.1*soft)+w*7} ${r*Math.sin(angle)-24+w*10}) rotate(${i*73+soft*45}) scale(${1+soft*1.2} ${1-.39*soft})`}>
 <ellipse rx={21+i%7} ry={19+i%5} fill="url(#cell)" stroke="#fcdb8d" strokeOpacity={.55*(1-soft)} strokeWidth="2"/>
 <path d="M-13 1Q-10 -12 0 -12" stroke="white" strokeOpacity=".45" strokeWidth="3" fill="none"/></g>
})}
<rect x="-255" y="-266" width="510" height="542" fill="#ff5f19" opacity={heat*(.32+.08*Math.sin(f*.17))}/>
{list(24).map(i=>{
 const angle=i*2.4,r=32*Math.sqrt(i),k=steam*(.25+.75*m(407,542));
 return <g key={i} transform={`translate(${Math.cos(angle)*(r+24*k)+k*9*Math.sin(i+f*.22)} ${Math.sin(angle)*r-25-k*15*Math.cos(f*.19+i)}) scale(${m(237+i,260+i)})`}>
 <circle r={9+i%6+k*(10+i%9)} fill={steam>.5?'#d2faff':'url(#blue)'} fillOpacity={1-steam*.53} stroke="#ecffff" strokeWidth="2"/>
 <circle cx="-4" cy="-5" r="3" fill="white"/></g>})}
</g></g>
{list(5).map(i=><path key={i} opacity={m(426,452)*(1-m(473,495))} transform={`translate(0 -54) rotate(${i*72}) translate(0 ${-103-52*m(449,480)-8*Math.sin(f*.26)})`} d="M-9 18V-20H-26L0 -55L26 -20H9V18Z" fill="#19354a"/>)}
<path d="M-9 -270L39 -177L-38 -99L13 -12L-31 69L17 142L-9 270" pathLength="1" strokeDasharray="1" strokeDashoffset={1-m(553,566)} stroke="#643112" strokeWidth="13" fill="none"/></g>
{[-1,1].map(i=><g key={i} transform={`translate(${i*split*242} ${split*130}) rotate(${i*split*65})`} clipPath={`url(#half${i})`} opacity={m(562,567)*(1-m(595,640))}><Hull/></g>)}
{list(11).map(i=><path key={i} d="M0 0q-38 -58 0 -104t0 -114" stroke="white" strokeWidth={4+i%4*2} strokeLinecap="round" fill="none" transform={`rotate(${i*31}) translate(0 ${-65-303*m(566+i,636+i)})`} opacity={m(564+i,582+i)*(1-m(581,624))*.48}/>)}
</g>};
const Picture=({f}:{f:number})=>{
const m=(a:number,b:number)=>move(f,a,b),intro=f<134,age=intro?f-25:(f-560)*.44;
const macro=m(134,196)*(1-m(686,746)),bowl=m(684,750);
const arc=(a:number,b:number,h:number)=>lift(Math.max(0,Math.min(1,(f-a)/(b-a))),h);
const flight=intro?arc(28,79,354)+arc(79,97,64):arc(566,695,93)+arc(695,735,46)+arc(735,755,17);
const zoom=m(270,337)-m(382,426),stress=m(442,547)*(1-m(560,573));
const scale=intro?.73+.38*m(97,133):.75+.47*macro+.26*zoom+.16*stress-.26*bowl-.09*m(584,617)*(1-bowl);
const y=intro?876-flight-128*m(97,133):865-142*macro-flight-335*bowl+arc(750,770,20);
return <svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>
{Object.entries(palette).map(([id,colors])=><radialGradient key={id} id={id} cx="31%" cy="24%" r="79%">{colors.map((color,i)=><stop key={i} offset={i/(colors.length-1)} stopColor={color}/>)}</radialGradient>)}
<linearGradient id="shade" x2="0" y2="1"><stop stopColor="#041a2c" stopOpacity="0"/><stop offset=".65" stopColor="#041a2c" stopOpacity=".95"/></linearGradient>
<clipPath id="slice"><rect x="-300" y="-300" width={600*m(159,204)} height="600"/></clipPath><clipPath id="cells"><path d={grain} transform="scale(.9)"/></clipPath>
{[-1,1].map(i=><clipPath key={i} id={`half${i}`}><path d={`M0 -300L38 -177L-38 -99L13 -12L-31 69L17 142L0 300H${300*i}V-300Z`}/></clipPath>)}
</defs>
<g transform={`translate(${-35*macro} ${-65*macro}) scale(${1+.08*macro})`}><Kitchen/></g>
{[32,177,834,1020].map((x,i)=><g key={x} transform={`translate(${x} ${915+i%2*142}) rotate(${45+i*62}) scale(.28)`}><Hull/></g>)}
<rect width="1080" height="1920" fill="#032038" opacity={.21+macro*.67}/>
<ellipse cx="490" cy="1080" rx={215-flight*.25} ry="28" opacity={(1-macro)*(1-bowl)*(.48-flight*.001)}/>
{intro&&list(9).map(i=><path key={i} d="M0 0q-30 -40 0 -86t0 -82" stroke="#ffbe52" strokeWidth="8" fill="none" opacity={.54*(1-m(29,56))} transform={`translate(${215+69*i+8*Math.sin(i+f*.25)} ${1090-2*f})`}/>)}
<g opacity={bowl} transform={`translate(490 ${715+(1-bowl)*48}) scale(.72)`}><ellipse rx="451" ry="151" fill="#822d23"/>{list(8).map(i=><g key={i} transform={`translate(${i*90-320} ${-48-58*(i%2)}) rotate(${i*78}) scale(.34)`}><Puff age={40}/></g>)}<path d="M-450 0Q-380 488 0 488Q380 488 450 0Q0 221 -450 0" fill="url(#red)"/><clipPath id="bowl"><path d="M-450 0Q-380 488 0 488Q380 488 450 0Q0 221 -450 0"/></clipPath><g clipPath="url(#bowl)">{[-3,-2,-1,0,1,2,3].map(i=><path key={i} d={`M${i*119} ${110-i*i*8}l${-i*55} 440`} stroke="#fff0c1" strokeWidth="54"/>)}</g><path d="M-450 0Q0 221 450 0" fill="none" stroke="#fff6d5" strokeWidth="30"/></g>
<g transform={`translate(${490+zoom*32-70*(m(391,427)-m(468,502))+stress*3*Math.sin(f*.74)+flight*.17} ${y}) rotate(${intro?m(29,82)*313:9*zoom+114*m(565,717)-12*m(717,750)}) scale(${scale} ${scale*(1-arc(78,85,.12)-arc(695,705,.105))})`}>
{intro?f<34&&<g transform={`scale(1 ${1-.08*m(21,28)})`}><Hull/></g>:f<650&&<Inside f={f}/>}
{age>=0&&<g transform={`scale(${intro?1:.18+.56*m(560,579)+.26*m(609,654)})`}><Puff age={age}/></g>}
</g>
<rect y="1050" width="1080" height="870" fill="url(#shade)"/>
</svg>};

const pages=words.map(w=>({...w,pageBreakAfter:/[.?!]$/.test(w.text)}));
const demoWords=pages.filter(w=>w.startMs>=4500&&w.endMs<=9000||w.startMs>=30000).map(w=>{
 const offset=w.startMs<9000?4500:25500;
 return {...w,startMs:w.startMs-offset,endMs:w.endMs-offset};
});
const shot=(frame:number)=>interpolate(frame,clock.new,clock.old,{extrapolateRight:'clamp'});
function Edit({demo=false,follow=false}:{demo?:boolean;follow?:boolean}){
 const frame=useCurrentFrame(),t=demo?(frame<135?frame+135:frame+765):frame;
 const label=t>=218&&t<267?<Label text="Starch" x={852} y={421} toX={586} toY={610}/>:null;
 return <StudioMaster words={demo?demoWords:pages} platform={follow?'instagram':'youtube'} audio={{mix:'popcorn-v11/'+(demo?'demo':follow?'follow':'master')+'.wav'}} labels={label} liftAt={demo?95:859}>
 <Reveal kind="match" at={demo&&frame>=135?135:0}><Picture f={shot(t)}/></Reveal>
 </StudioMaster>
}
export const TemplateDemo=()=> <Edit demo/>;
export const PopcornV11=()=> <Edit/>;
export const PopcornFollow=()=> <Edit follow/>;
export const PopcornCover=()=> <Cover title="Why does popcorn pop?"><Picture f={shot(300)}/></Cover>;

// Internal approval reel only. Source picture and approved story audio remain unchanged.
const excerpts=pages.filter(w=>w.startMs>=4500&&w.endMs<=9000||w.startMs>=27200).map(w=>{
 const offset=w.startMs<9000?4500:22700;
 return {...w,startMs:w.startMs-offset,endMs:w.endMs-offset};
});
export function FinalTemplate({follow=false}:{follow?:boolean}){
 const f=useCurrentFrame(),t=f<135?f+135:f+681;
 return <StudioMaster words={excerpts} platform={follow?'instagram':'youtube'}
 audio={{mix:'studio/'+(follow?'follow':'subscribe')+'.wav'}}
 labels={t>=218&&t<267?<Label text="Starch" x={852} y={421} toX={586} toY={610}/>:null}>
 <Picture f={shot(t)}/>
 </StudioMaster>
}
export const FinalFollow=()=> <FinalTemplate follow/>;

export function PopcornRelease({follow=false}:{follow?:boolean}){
 const t=useCurrentFrame();
 return <StudioMaster words={pages} platform={follow?'instagram':'youtube'}
 audio={{mix:'studio/popcorn-'+(follow?'follow':'youtube')+'.wav'}}
 labels={t>=218&&t<267?<Label text="Starch" x={852} y={421} toX={586} toY={610}/>:null}>
 <Picture f={shot(t)}/>
 </StudioMaster>
}
export const PopcornReleaseFollow=()=> <PopcornRelease follow/>;
