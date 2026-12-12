import {AbsoluteFill,Img,Audio,staticFile,useCurrentFrame} from 'remotion';
import {poseTrack} from '../../components/poseTrack';
import {Bear,Pigments} from './Bear';
import {Leaf,Drop,Frond} from './Habitat';
import captions from './captions.json';
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const ease=(x:number)=>clamp(x)**2*(3-2*clamp(x));
const zoom=poseTrack([[0,.98],[28,1.19],[73,2.03],[108,1.22],[183,1.22],[191,1.22],[243,1.17],[281,1.21],[297,1.23],[325,1.27],[388,1.27],[424,2.01],[437,2.09],[438,1.14],[590,1.2],[596,1.21],[691,1.22],[738,1.11],[827,1.16],[841,1.16],[842,1.91],[910,1.65],[949,1.33],[1001,1.16],[1067,1.14]]);
const body=poseTrack([[0,1],[79,1],[119,0],[316,0],[364,.51],[392,1],[437,1],[438,0],[476,0],[531,1],[595,1],[596,0],[841,0],[842,1],[903,1],[962,.17],[985,0]]);
const tuck=poseTrack([[0,1],[90,1],[122,0],[241,0],[295,1],[437,1],[438,0],[465,0],[507,1],[595,1],[596,0],[841,0],[842,1],[922,1],[980,0]]);
const pos=poseTrack([[0,462],[75,492],[121,465,'linear'],[239,488],[314,496],[913,496],[974,411,'linear'],[1067,533]]);
const reveal=poseTrack([[0,0],[302,0],[324,1],[365,1],[393,0],[595,0],[618,1],[679,1],[735,0]]);
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const Rain=({f}:{f:number})=>{
const u=(f-859)/28;
const hit=clamp((f-887)/17);
return <g>
{u<1?<Drop x={679-158*u} y={113+634*u*u} r={77} q={1.35}/>:null}
{f>=887?<g opacity={1-hit}>
<ellipse cx="501" cy="797" rx={339*hit} ry={121*hit} stroke="#bfffff" strokeWidth="9" fill="url(#dew)"/>
{seq(12).map(i=><Drop key={i} x={501+Math.cos(i*6.28/12)*302*hit} y={742-380*hit*(1-hit)*3+92*Math.sin(i*31)} r={5+i%4*4}/>)}</g>:null}</g>};
export const WaterBear=()=>{
const f=useCurrentFrame(),t=f/30,pack=body(f),legs=tuck(f),fiber=reveal(f);
const dry=ease((f-190)/74)-ease((f-875)/45);
const failed=ease((f-742)/27)*(f<842?1:0);
const x=pos(f),z=zoom(f),floor=poseTrack([[0,905],[71,1027],[119,1010],[290,1008],[418,1087],[438,968],[592,958],[596,1010],[744,990],[826,947],[842,1038],[981,990],[1067,967]])(f);
const cap=captions.find(c=>t>=c.start&&t<c.end);
const compare=f>=438&&f<596;
const walking=clamp((f-107)/20)*clamp((244-f)/24)+clamp((f-968)/20);
const light=1-.57*dry;
return <AbsoluteFill style={{backgroundColor:'#092f30'}}>
<Audio src={staticFile('tun-v1/master.wav')}/>
<Img src={staticFile('tun-v1/dew.png')} style={{width:1240,height:2070,position:'absolute',left:-80+31*Math.sin(t*.29),top:-80,filter:'blur(5px) brightness(.55) saturate('+light+')',transform:'scale('+(1+z*.08)+')'}}/>
<AbsoluteFill style={{background:'radial-gradient(ellipse at 24% 9%,#f9d87377,transparent 46%),linear-gradient(0deg,#031e26 0%,#052836a6 33%,#0c373466 67%,#161e2500)'}}/>
<svg width="1080" height="1920" style={{position:'absolute'}}><Pigments/><rect width="1080" height="1920" fill="#021a30" opacity={fiber*.64}/>
{seq(43).map(i=><circle key={i} cx={((i*237.21)+f*(.11+i%3*.038))%1090} cy={(1960+i*i*57.6-f*.31)%1960} r={1+i%4} fill="#f7ffbc" opacity={.39+.21*Math.sin(t+i)}/>)}
<g opacity={.72}><Frond x={23} y={floor+15} z={1.6} r={-6+3*Math.sin(t)}/><Frond x={1119} y={floor+3} z={1.4} r={-10+4*Math.cos(t)}/></g>
<g transform={'translate(0 '+floor+')'}>
<g style={{filter:'saturate('+(1-.68*dry)+')'}}><Leaf f={f}/></g>
<ellipse cx={x} cy={29} rx={(310-165*pack)*z} ry={23*z} fill="#132a1d" opacity=".52"/>
<ellipse cx={x} cy={24} rx={(227-131*pack)*z} ry={12*z} fill="#301e10" opacity=".55"/>
{f<298?<g opacity={1-dry}><Drop x={145-128*dry} y={48} r={63*(1-dry)} q={.72}/><Drop x={875+80*dry} y={43} r={83*(1-dry)} q={.63}/></g>:null}
<g transform={'translate('+x+' '+(-176*z)+') scale('+z+')'}>
{compare?<g opacity={.32*pack}><Bear f={440} pack={0} tuck={0} fiber={0}/></g>:null}
<Bear f={f} pack={pack} tuck={legs} fiber={fiber} stride={walking} fail={failed} reach={ease((f-915)/34)*(1-ease((f-959)/23))}/>
{fiber>.2&&f<389?<g opacity={fiber} stroke="#fffaba" strokeWidth="8" strokeLinecap="round" fill="none">{[-1,1].map(n=><path key={n} transform={'scale('+n+' 1) translate('+(-90*pack)+' 0)'} d="M223 -154H98L123 -173M98 -154L123 -135"/>)}</g>:null}
{f>=665&&f<739?<g stroke="#fff3bf" strokeWidth="5" opacity={Math.sin((f-665)*Math.PI/74)}>{[-155,-28,97].map(n=><path key={n} transform={'translate('+n+' 0)'} d="M-14 -64L11 -35M13 -63L-12 -36M-8 33L14 58M13 34L-7 58"/>)}</g>:null}
</g>
{f<75?<g transform={'translate('+(330+f*2.4)+' '+(-210+f*.9)+')'} opacity={1-ease((f-32)/34)}><Drop x={0} y={0} r={159-f*.83}/></g>:null}
</g>
{f>858&&f<906?<Rain f={f}/>:null}
{compare&&f>=504?<g opacity={ease((f-504)/16)}><text x="492" y="467" fill="#fff5cb" textAnchor="middle" fontFamily="Arial" fontSize="57" fontWeight="bold">≈ 87% less volume</text><path d="M490 496V592" strokeDasharray="5 9" stroke="#ffc669" strokeWidth="4"/></g>:null}
{f>=736&&f<842?<text x="490" y="512" fill="#ffe4ac" fontSize="46" fontFamily="Arial" textAnchor="middle" fontWeight="bold">Muscles disrupted</text>:null}
{f>=842&&f<874?<text x="490" y="462" fill="#fffadb" fontSize="43" fontFamily="Arial" textAnchor="middle" fontWeight="bold">Surviving tun · time-lapse</text>:null}
<Frond x={-87} y={1872} z={1.85} r={15+3*Math.sin(t*.54)}/><Frond x={1141} y={2050} z={2.36} r={-11+3*Math.cos(t*.63)}/>
</svg>
<AbsoluteFill style={{background:'linear-gradient(transparent 56%,#052030bc 70%,#041d2f55 88%,#03172899)'}}/>
<div style={{position:'absolute',left:86,top:204,color:'#fff6cb',font:'bold 24px Arial',letterSpacing:5,textShadow:'0 2px 6px #072324'}}>UNKNOWN<span style={{color:'#ffc45e'}}>ENERGY</span></div>
{cap?<div style={{position:'absolute',top:1260,left:82,width:814,fontFamily:'Arial',fontWeight:900,textAlign:'center',lineHeight:1.08,fontSize:72,letterSpacing:-1.6,WebkitTextStroke:'10px #04202c',paintOrder:'stroke fill',textShadow:'0 6px 8px #031616',color:'white'}}>{cap.text.split(' ').map((w,i)=><span key={i} style={{color:/tardigrade|speck|muscle|eight|^tun|87%|flat|grips|walks/i.test(w)?'#ffcf66':'white'}}>{w} </span>)}</div>:null}
</AbsoluteFill>};
