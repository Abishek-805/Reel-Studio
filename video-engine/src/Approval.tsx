import {Composition,registerRoot,useCurrentFrame} from 'remotion';
import {Picture} from './projects/010-popcorn/Film';
import {ChannelLayer} from './components/UnknownEnergy';

const Sample=()=>{
 const i=useCurrentFrame();
 const platform=(['none','youtube','instagram','tiktok'] as const)[i];
 return <><Picture f={i===0?0:776} phrases={[]}/><ChannelLayer phrases={[{text:"part you eat.",start:0,end:4}]} cover={i===0} platform={platform}/></>;
};
registerRoot(()=> <Composition id="Approval" component={Sample} durationInFrames={4} fps={2} width={1080} height={1920}/>);

