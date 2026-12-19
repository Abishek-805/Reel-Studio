import {Composition,registerRoot,useCurrentFrame} from 'remotion';
import {Stage,Kitchen,Channel,Signal,Pendulums,Actor,Pepper} from './components/Illustration';
import {move} from './components/filmMotion';
function Proof(){
 const f=useCurrentFrame(), t=f%150, p=move(t,5,100);
 return <svg width="1080" height="1920"><Stage/><Kitchen f={t}/>
 {f<150?<><ellipse cx="503" cy="1120" rx="340" ry="42" fill="#140e23" opacity=".5"/>{[0,1,2].map(i=><g key={i} transform={`translate(${318+178*i} ${973-40*(i%2)}) rotate(${i*28-18})`}><rect width="191" height="185" rx="31" fill="url(#ice)" stroke="#ddffff" strokeWidth="9"/><path d="M12 140L135 16H42Q10 12 12 48Z" fill="white" opacity=".47"/></g>)}<g transform={`translate(286 ${595+195*p}) scale(2.7)`}><Pepper/></g></>:f<300?<Actor t={t} prop={cut=><Pepper cut={cut}/>}/>:f<450?<Channel t={t}/>:f<600?<Signal t={t}/>:<Pendulums t={t}/>}
 </svg>
}
registerRoot(()=> <Composition id="Proof" component={Proof} durationInFrames={750} width={1080} height={1920} fps={30}/>);
