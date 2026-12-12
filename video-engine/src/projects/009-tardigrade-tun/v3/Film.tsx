import {AbsoluteFill,Img,Audio,staticFile,useCurrentFrame} from 'remotion';
import {poseTrack} from '../../../components/poseTrack';
import {Bear,Pigments} from '../Bear';
import {Leaf,Drop,Frond} from '../Habitat';
import captions from './captions.json';
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const ease=(x:number)=>clamp(x)**2*(3-2*clamp(x));
const zoom=poseTrack([[0,1.05],[67,1.32],[117,1.14],[214,1.09],[311,1.34],[356,1.22],[416,1.31],[477,1.84],[525,1.89],[526,1.16],[679,1.2],[680,1.83],[739,1.59],[807,1.43],[858,1.13],[938,1.08]]);
const body=poseTrack([[0,0],[385,0],[395,.17,'brake'],[431,1],[525,1],[526,0],[679,0],[680,1],[788,1],[829,.19],[850,0]]);
const tuck=poseTrack([[0,0],[296,0],[319,.86],[334,1],[525,1],[526,0],[679,0],[680,1],[817,1],[860,0]]);
const pos=poseTrack([[0,426,'linear'],[245,514],[318,520],[431,497],[790,497],[839,410,'linear'],[938,562]]);
const reveal=poseTrack([[0,0],[348,0],[367,1],[404,1],[433,0],[526,0],[550,1],[579,1],[609,0]]);
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const Rain=({f}:{f:number})=>{
const u=(f-704)/28;
const hit=clamp((f-732)/17);
return <g>
{u<1?<Drop x={679-158*u} y={113+634*u*u} r={77} q={1.35}/>:null}
{f>=732?<g opacity={1-hit}>
<ellipse cx="501" cy="797" rx={339*hit} ry={121*hit} stroke="#bfffff" strokeWidth="9" fill="url(#dew)"/>
{seq(12).map(i=><Drop key={i} x={501+Math.cos(i*6.28/12)*302*hit} y={742-380*hit*(1-hit)*3+92*Math.sin(i*31)} r={5+i%4*4}/>)}</g>:null}</g>};
export const WaterBearV3=()=>{
const f=useCurrentFrame(),t=f/30,pack=body(f),legs=tuck(f),fiber=reveal(f);
const dry=ease((f-243)/51)-ease((f-731)/36);
const failed=ease((f-591)/30)*(f<680?1:0);
const x=pos(f),z=zoom(f),floor=poseTrack([[0,985],[72,1040],[166,979],[313,1020],[416,982],[504,938],[526,1020],[658,925],[680,970],[807,1008],[938,981]])(f);
const cap=captions.find(c=>t>=c.start&&t<c.end);
const walking=1-ease((f-245)/38)+ease((f-842)/30);
const light=1-.57*dry;
return <AbsoluteFill style={{backgroundColor:'#092f30'}}>
<Audio src={staticFile('tun-v3/master.wav')}/>
<Img src={staticFile('tun-v1/dew.png')} style={{width:1240,height:2070,position:'absolute',left:-80+31*Math.sin(t*.29),top:-80,filter:'blur(5px) brightness(.55) saturate('+light+')',transform:'scale('+(1+z*.08)+')'}}/>
<AbsoluteFill style={{background:'radial-gradient(ellipse at 24% 9%,#f9d87377,transparent 46%),linear-gradient(0deg,#031e26 0%,#052836a6 33%,#0c373466 67%,#161e2500)'}}/>
<svg width="1080" height="1920" style={{position:'absolute'}}><Pigments/><rect width="1080" height="1920" fill="#021a30" opacity={fiber*.64}/>
{seq(43).map(i=><circle key={i} cx={((i*237.21)+f*(.11+i%3*.038))%1090} cy={(1960+i*i*57.6-f*.31)%1960} r={1+i%4} fill="#f7ffbc" opacity={.39+.21*Math.sin(t+i)}/>)}
<g opacity={.72}><Frond x={23} y={floor+15} z={1.6} r={-6+3*Math.sin(t)}/><Frond x={1119} y={floor+3} z={1.4} r={-10+4*Math.cos(t)}/></g>
<g transform={'translate(0 '+floor+')'}>
<g style={{filter:'saturate('+(1-.68*dry)+')'}}><Leaf f={f}/></g>
<ellipse cx={x} cy={29} rx={(310-165*pack)*z} ry={23*z} fill="#132a1d" opacity=".52"/>
<ellipse cx={x} cy={24} rx={(227-131*pack)*z} ry={12*z} fill="#301e10" opacity=".55"/>
<g opacity={1-dry}>
<Drop x={119-108*dry} y={48} r={58*(1-dry)} q={.72}/><Drop x={903+80*dry} y={43} r={72*(1-dry)} q={.63}/>
<path d={`M-80 31 Q28 -23 107 -175 Q189 ${-528+dry*440} 525 ${-500+dry*440} T983 -129 Q1040 -10 1160 13Z`} fill="#58e1ff" fillOpacity=".14" stroke="#affaff" strokeWidth="6" strokeOpacity=".67" transform={`translate(0 ${dry*30}) scale(1 ${1-.91*dry})`}/>
<path d="M184 -342 Q249 -431 375 -451" stroke="#eaffff" strokeWidth="16" strokeLinecap="round" opacity={.72*(1-ease(dry*9))} fill="none"/>
</g>
<g transform={'translate('+x+' '+(-176*z)+') scale('+z+')'}>
<Bear f={f} pack={pack} tuck={legs} fiber={fiber} stride={walking} fail={failed} reach={ease((f-808)/34)*(1-ease((f-846)/23))}/>
{fiber>.2&&f<432?<g opacity={fiber} stroke="#fffaba" strokeWidth="8" strokeLinecap="round" fill="none">{[-1,1].map(n=><path key={n} transform={'scale('+n+' 1) translate('+(-90*pack)+' 0)'} d="M223 -154H98L123 -173M98 -154L123 -135"/>)}</g>:null}
{f>=556&&f<610?<g stroke="#fff3bf" strokeWidth="5" opacity={Math.sin((f-556)*Math.PI/54)}>{[-155,-28,97].map(n=><path key={n} transform={'translate('+n+' 0)'} d="M-14 -64L11 -35M13 -63L-12 -36M-8 33L14 58M13 34L-7 58"/>)}</g>:null}
</g>
</g>
{f>704&&f<751?<Rain f={f}/>:null}
{f>=433&&f<526?<g opacity={ease((f-433)/12)}><text x="495" y="518" fill="#fff5cb" textAnchor="middle" fontFamily="Arial" fontSize="55" fontWeight="bold">Tun</text><path d="M495 545V648" strokeDasharray="5 9" stroke="#ffc669" strokeWidth="4"/></g>:null}
{f>=606&&f<680?<text x="490" y="547" fill="#ffe4ac" fontSize="47" fontFamily="Arial" textAnchor="middle" fontWeight="bold" opacity={ease((f-606)/11)}>Some stayed flat</text>:null}
{f>=755&&f<873?<text x="490" y="386" fill="#fffadb" fontSize="40" fontFamily="Arial" textAnchor="middle" fontWeight="bold" opacity={ease((f-755)/15)*ease((873-f)/15)}>Recovery · time-lapse</text>:null}
<Frond x={-87} y={1872} z={1.85} r={15+3*Math.sin(t*.54)}/><Frond x={1141} y={2050} z={2.36} r={-11+3*Math.cos(t*.63)}/>
</svg>
<AbsoluteFill style={{background:'linear-gradient(transparent 56%,#052030bc 70%,#041d2f55 88%,#03172899)'}}/>
<div style={{position:'absolute',left:86,top:204,color:'#fff6cb',font:'bold 24px Arial',letterSpacing:5,textShadow:'0 2px 6px #072324'}}>UNKNOWN<span style={{color:'#ffc45e'}}>ENERGY</span></div>
{cap?<div style={{position:'absolute',top:1260,left:82,width:814,fontFamily:'Arial',fontWeight:900,textAlign:'center',lineHeight:1.08,fontSize:68,textWrap:'balance',letterSpacing:-1.6,WebkitTextStroke:'10px #04202c',paintOrder:'stroke fill',textShadow:'0 6px 8px #031616',color:'white'}}>{cap.words.map((w,i)=><span key={i} style={{color:t>=w.start&&t<w.end?'#ffcf66':'white'}}>{w.word} </span>)}</div>:null}
</AbsoluteFill>};
