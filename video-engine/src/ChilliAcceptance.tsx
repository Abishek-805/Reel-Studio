import {Composition,registerRoot,useCurrentFrame} from 'remotion';
import {Stage,Kitchen,Channel,Signal,Actor,Pepper} from './components/Illustration';
import {move} from './components/filmMotion';
function Proof(){
 const f=useCurrentFrame(), t=f%150, p=move(t,2,34)+.042*Math.sin((t-34)*.32)*move(t,33,34)*(1-move(t,34,51));
 return <svg width="1080" height="1920"><Stage/><g transform={`translate(500 800) scale(${1+.09*move(t,58,145)}) translate(-500 -800)`}><Kitchen f={t}/>
 {f<150?<><ellipse cx="503" cy="1150" rx="340" ry="42" fill="#140e23" opacity=".5"/>{[0,1,2].map(i=><g key={i} transform={`translate(${318+178*i} ${973-40*(i%2)}) rotate(${i*28-18})`}><rect width="191" height="185" rx="31" fill="url(#ice)" stroke="#ddffff" strokeWidth="9"/><path d="M12 140L135 16H42Q10 12 12 48Z" fill="white" opacity=".47"/></g>)}<ellipse cx="526" cy="946" rx={211+70*p} ry="31" opacity={.08+.32*p} fill="#220f23"/><g transform={`translate(286 ${536+227*p}) scale(2.7)`}><Pepper/></g></>:f<300?<Actor t={t*.83} prop={cut=><Pepper cut={cut}/>}/>:f<450?<Channel t={t}/>:f<600?<Signal t={t}/>:<><Actor t={80+t*.4} prop={()=><Pepper cut={1}/>}/><text x="510" y="1320" textAnchor="middle" fill="white" fontSize="58" fontWeight="bold" fontFamily="Arial">Heat alarm, cold chilli</text></>}
 </g></svg>
}
registerRoot(()=> <Composition id="Proof" component={Proof} durationInFrames={750} width={1080} height={1920} fps={30}/>);
