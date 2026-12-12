import {registerRoot,Composition,Sequence,useCurrentFrame} from 'remotion';
import {WaterBearV3} from './Film';
const Stills=()=>{const f=useCurrentFrame();return <Sequence from={f-[0,385,876,492,636,733][f]}><WaterBearV3/></Sequence>};
registerRoot(()=><Composition id="Stills" component={Stills} width={1080} height={1920} fps={30} durationInFrames={6}/>);
