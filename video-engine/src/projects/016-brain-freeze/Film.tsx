import {useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {move} from '../../components/filmMotion';
import words from './words.json';
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const {cos,sin}=Math;
const Defs=()=> <defs>
{Object.entries({choc:['#ec9b62','#913c22','#51191c','#291222'],face:['#bd6741','#914127','#622421'],gold:['#ffffcf','#ffca52','#d97c20'],steel:['#265464','#e9ffff','#65a6aa','#194358','#faffff'],tongue:['#ffafb3','#e25974','#a12952'],cream:['#fff9cf','#ffbcbd','#d96383'],dark:['#170f29','#5a192a','#9d3746']}).map(([id,c])=><linearGradient key={id} id={id} x2={id==='steel'?1:.32} y2={id==='steel'?0:1}>{c.map((v,i)=><stop key={i} offset={i/(c.length-1)} stopColor={v}/>)}</linearGradient>)}
{['#389d97','#e69648','#ffb88a'].map((c,i)=><radialGradient key={c} id={'bg'+i} cy=".38" r=".62"><stop stopColor={c}/><stop offset="1" stopColor={['#071c34','#5b1b2b','#bd654c'][i]}/></radialGradient>)}
</defs>;
const Room=({f}:{f:number})=><g>
<rect width="1080" height="1920" fill="url(#bg0)"/>
{N(14).map(i=><path key={i} d={`M${i*134} 0v1200M0 ${i*134}h1080`} stroke="#a7e6cf" strokeWidth="3" opacity=".09"/>)}
{N(25).map(i=><circle key={i} cx={530+531*sin(i*9)} cy={680+475*cos(i*31)+12*sin(f*.04+i)} r={11+i*2} fill="#fff3bf" opacity=".1"/>)}
<path d="M0 1100H1080V1920H0Z" fill="#113347"/><path d="M0 1100H1080" stroke="#8fdcd7" strokeWidth="6"/>
<ellipse cx="490" cy="1158" rx="347" ry="38" fill="#06152b" opacity=".72"/>
</g>;
function Ice({f}:{f:number}){
 const s=move(f,933,963);
 return <g transform={`translate(497 ${855-53*s}) rotate(${-6*s})`}>
 <path d="M-188 12L-22 381Q0 420 22 381L188 12" fill="#e59346" stroke="#ffcf7f" strokeWidth="10"/>
 {N(7).map(i=><path key={i} d={`M${-167+i*21} ${47+i*46}l${218-i*29} ${-42-i*9}M${167-i*21} ${47+i*46}l${-218+i*29} ${-42-i*9}`} stroke="#954821" strokeWidth="8" fill="none"/>)}
 <circle cy="-116" r="211" fill="url(#cream)"/>
 {N(7).map(i=><circle key={i} cx={-182+i*60} cy={16+10*sin(i)} r="48" fill="url(#cream)"/>)}
 {N(25).map(i=><path key={i} transform={`translate(${151*sin(i*5)} ${-127+112*cos(i*8)}) rotate(${i*41})`} d="M-10 0H12" stroke={['#d33765','#643029','#22ada8'][i%3]} strokeWidth="10" strokeLinecap="round"/>)}
 <circle cy="-319" r="48" fill="#db2447"/><path d="M0 -334Q-8 -412 65 -432" fill="none" stroke="#69b765" strokeWidth="10"/>
 {[-1,1].map(j=><g key={j} transform={`translate(${j*317} -200) scale(${0}) rotate(${f})`}>{N(6).map(i=><path key={i} transform={`rotate(${60*i})`} d="M0 0V-80M-18 -62L0 -45 18 -62" stroke="#c6faff" strokeWidth="8" fill="none"/>)}</g>)}
 </g>
}
const Head=({f}:{f:number})=>{
 const m=(a:number,b:number)=>move(f,a,b);
 const wince=m(51,72)-m(90,111)+m(540,562)-m(622,645)+m(695,720);
 const chill=m(105,134)-m(203,232)+m(647,671);
 const diag=m(242,288)-m(614,646);
 const open=m(-6,8)-m(14,25)+m(94,113)-m(196,224)+m(635,654);
 const zoom=1+.54*(m(95,122)-m(196,234))+.17*diag;
 return <g transform={`translate(510 ${790-(zoom-1)*300}) scale(${zoom}) translate(-510 -790)`}>
 <path d="M565 1030L509 1310H941L803 896Z" fill="#aa5041"/>
 <path d="M516 1156Q623 1237 851 1100L1157 1250V1920H337L394 1241Z" fill="#146783"/>
 <path d="M469 1189Q680 1300 883 1124" stroke="#78d3d9" strokeWidth="43" fill="none"/>
 <path d="M339 657C350 382 671 329 828 481Q1026 651 823 953C715 1060 657 1111 455 1095Q360 1084 383 997L358 973 382 929 371 895Q257 891 310 832L362 757Z" fill="url(#bg2)" stroke="#692940" strokeWidth="6"/>
 <path d="M329 580Q249 520 334 456Q299 378 428 375C529 274 657 337 704 352Q847 328 907 460Q1060 530 959 736L875 863 804 794 733 821 684 667Q634 641 613 510Q465 612 329 580" fill="#251c39"/>
 <path d="M345 500Q431 383 573 404M659 426Q843 403 879 569M747 539Q828 587 811 654" fill="none" stroke="#52304c" strokeWidth="23" strokeLinecap="round"/>
 <ellipse cx="784" cy="804" rx="75" ry="92" fill="#e38969"/><path d="M754 788Q795 701 826 790Q827 827 779 845" stroke="#994a44" strokeWidth="14" fill="none"/>
 <path d="M325 877Q356 867 383 881" stroke="#ac4d3f" fill="none" strokeWidth="9"/>
 <g opacity={1-diag*.78}>
 <g transform={`translate(448 743) scale(1 ${1-wince*.97})`}><path d="M-64 0Q-26 -72 79 0Q-13 52 -64 0" fill="#fff6df"/><circle cx="-20" cy="-5" r="30" fill="#196a75"/><circle cx="-24" cy="-6" r="18" fill="#17203a"/><circle cx="-36" cy="-16" r="8" fill="white"/></g>
 <path d={`M379 744Q421 ${672+94*wince} 522 744`} stroke="#381e34" strokeWidth="12" strokeLinecap="round" fill="none"/>
 <path d={`M383 ${669+33*wince}Q459 ${620+12*wince} 539 685`} stroke="#412035" strokeWidth="22" strokeLinecap="round" fill="none"/>
 {N(7).map(i=><circle key={i} cx={444+14*i} cy={811+9*sin(i*9)} r="4" fill="#a7543e"/>)}
 </g>
 <path d={`M359 942Q439 ${924-open*48} 529 ${945-open*20}Q461 ${942+open*102} 360 ${949+open*34}Z`} fill="#571732" stroke="#ac3d4c" strokeWidth="8"/>
 <g opacity={Math.max(open,diag)}><path d="M366 939Q449 857 591 916L617 978Q530 928 470 987L364 987Z" fill="#651d38"/>
 <path d="M364 980Q493 919 601 988Q443 1018 364 980" fill="url(#tongue)"/>
 <path d="M371 926Q465 867 583 918" stroke="#fff6c9" strokeWidth="16" fill="none"/>
 <path d="M371 926Q465 867 583 918" stroke="#37e5ff" strokeWidth="25" fill="none" opacity={chill}/>
 <ellipse cx="445" cy={961-40*chill} rx={64-29*m(132,199)} ry="24" fill="url(#cream)" opacity={chill}/>
 </g>
 <g opacity={diag}>
 <path d="M585 475Q777 389 835 578Q882 720 695 723L572 669Q389 682 459 555Q473 486 585 475" fill="#542d49" stroke="#fcaa8d" strokeWidth="7"/>
 {N(5).map(i=><path key={i} d={`M${497+i*62} ${593-23*sin(i)}q-25 -72 28 -76t19 103`} stroke="#ae6070" strokeWidth="15" fill="none" strokeLinecap="round"/>)}
 {['M462 890Q498 788 637 753','M378 611Q543 605 637 753','M637 753Q714 722 741 648'].map((d,i)=>{
 const start=[306,397,505][i],q=m(start,start+49);
 return <g key={i}><path d={d} fill="none" stroke="#572442" strokeWidth="25"/><path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={1-q} fill="none" stroke={i===0?'#72efff':'#ffda68'} strokeWidth="14" strokeLinecap="round"/>
 </g>})}
 <circle cx="637" cy="753" r="24" fill="#ffeac6" stroke="#ce6330" strokeWidth="6"/>
 </g>
 <g opacity={wince} transform={`translate(365 608) scale(${1+.09*sin(f*.32)})`}>
 <circle r="55" fill="#ff6819" opacity=".63"/><circle r="27" fill="#ffdc54"/>
 {[-1,0,1].map(i=><path key={i} transform={`rotate(${i*45})`} d="M-69 0L-119 -18 -110 10 -160 4" fill="none" stroke="#ffcf43" strokeWidth="14" strokeLinejoin="round"/>)}</g>
 </g>
};
function Bread({f}:{f:number}){
 const t=move(f,772,843);
 return <g transform="translate(490 866)">
 <ellipse cy="219" rx="271" ry="39" fill="#081e32"/>
 <path d="M-358 -110Q-320 260 0 223Q322 260 358 -110Z" fill="url(#steel)"/>
 <ellipse cy="-109" rx="355" ry="84" fill="#183d51" stroke="#9ee8ef" strokeWidth="13"/>
 <g transform={`translate(0 ${16-t*142}) scale(${.75+t*.25} ${.46+.65*t})`}>
 <ellipse rx="316" ry="228" fill="url(#gold)"/>
 {N(24).map(i=><ellipse key={i} cx={234*sin(i*26)} cy={129*cos(i*17)} rx={4+t*(i%7)} ry={3+t*4} fill="#cf8332" opacity=".52"/>)}
 <path d="M-235 -93Q-170 -187 -49 -190" stroke="#fff5b8" fill="none" strokeWidth="21" strokeLinecap="round"/></g>
 <path d="M-355 -110Q0 32 355 -110Q302 244 0 221Q-289 242 -355 -110" fill="#45979f" fillOpacity=".62" stroke="#bbf5eb" strokeWidth="10"/>
 <path d="M-296 -37Q-284 46 -198 99" fill="none" stroke="white" strokeWidth="18" strokeLinecap="round"/></g>
}
function Film({follow=false}:{follow?:boolean}){
 const f=useCurrentFrame(),bite=move(f,0,15),back=move(f,18,43);
 return <StudioMaster words={words} platform={follow?'instagram':'youtube'} audio={{mix:'freeze-v1/'+(follow?'Follow':'YouTube')+'.wav'}}>
 <svg width="1080" height="1920"><Defs/><Room f={f}/>
 {f>=760?<Bread f={f}/>:<>
 <Head f={f}/>
 {f<102&&<g transform={`translate(${148+159*bite-117*back} ${990+89*back}) rotate(${30-31*back}) scale(.49) translate(-497 -746)`}><Ice f={965}/></g>}
 </>}</svg></StudioMaster>
}
export const Freeze009=()=> <Film/>;
export const Freeze009Follow=()=> <Film follow/>;
