import {Counter,GlassLiquidRig,depth,tr,ticks} from '../../studio-kit/GlassLiquidRig';
import {move} from '../../components/filmMotion';
const {sin,cos}=Math;
const Egg=()=> <><path d="M-137 30C-137 -55 -76 -183 0 -183S137 -55 137 30A137 137 0 1 1 -137 30" fill="url(#shell)" stroke="#eaaf79" strokeWidth="5"/>
 {ticks(93).map(i=><ellipse key={i} cx={100*sin(33*i)} cy={111*cos(7*i)} rx={1+i%5} ry={2+i%4} fill="#99462f" opacity=".41"/>)}
 {ticks(3).map(i=><circle key={i} cx={-49+i*24} cy={-32+19*sin(i*5)} r="9" fill="#a44934"/>)}
 <path d="M-94 -51Q-70 -128 -14 -149" fill="none" stroke="#ffeac8" opacity=".77" strokeWidth="12" strokeLinecap="round"/></>;
export function Scene({f,b,u}:{f:number;b:number;u:number}){
 const salt=f>=46,level=b===4?-142-55*move(f,478,529):-197;
 const y=b===0?(salt?depth(f,{from:68,to:-63,start:46,end:76,bob:14}):-180+310*move(f,1,40)):b===1?-70+17*sin(u*5):b===4?-265+318*move(f,478,536):b===5?53:depth(f,{from:53,to:-63,start:696,end:770,bob:14});
 const tilt=9*move(f,361,409);
 return <Counter frame={f} light={.34} zoom={b===1?1.16:1}>
 <defs><radialGradient id="shell" cx=".3" cy=".18" r=".89">{['#fff8da','#ffdda0','#df965b','#994c34'].map((c,i)=><stop key={i} offset={i/3} stopColor={c}/>)}</radialGradient></defs>
 {b===3?<><path d="M0 166L-131 377H131Z" fill="url(#shell)"/>
 <g transform={tr(0,138,.55,tilt)}><path d="M-800 0H800" stroke="#ffbd64" strokeWidth="44"/>{[-1,1].map(j=><g key={j} transform={tr(j*403,0,1,-tilt)}><g transform="translate(0 -383)"><GlassLiquidRig label={j>0?'Salt water':'Plain water'}/></g></g>)}</g></>:<>
 <GlassLiquidRig surface={level} shadowY={b===2?undefined:y} ripple={f*.07} label={b===0||b===2?(salt?'Salt water':'Plain water'):undefined}>
 {b===2?ticks(132).map(i=>{const t=move(f,219+i%34,272+i%37);return <rect key={i} width="14" height="15" fill="#fff" transform={tr(212*sin(i*7)*t,-381+667*t,1,6*f+i)} opacity={Math.sin(Math.PI*t)}/>})
 :<g transform={tr(0,y,1,8*sin(f*.048))}><Egg/></g>}</GlassLiquidRig>
 {b===2&&<g transform={tr(68,-373,1,33*move(f,207,247))}><path d="M-169 -20Q-51 124 103 4L602 -46V-79L83 -32Z" fill="url(#metal)"/></g>}
 {b>=5&&[-1,1].map(j=>{const a=j<0?190+94*move(f,612,667)*(1-move(f,704,763)):190;return <path key={j} transform={'translate('+(j*188)+' '+y+') scale(1 '+j+')'} d={'M0 0V'+a+'l-29 -42m29 42l29 -42'} fill="none" stroke={j<0?'#ffbd38':'#feeee4'} strokeWidth="15" strokeLinecap="round"/>})}
 </>}</Counter>
}
