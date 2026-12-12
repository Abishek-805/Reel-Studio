import {registerRoot,Composition,Sequence,useCurrentFrame} from 'remotion';
import {WaterBear} from './Film';
const Stills=()=>{const f=useCurrentFrame();return <Sequence from={f-[29,343,964,560,790,149][f]}><WaterBear/></Sequence>};
registerRoot(()=><Composition id="Stills" component={Stills} width={1080} height={1920} fps={30} durationInFrames={6}/>);
