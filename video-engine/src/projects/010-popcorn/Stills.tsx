import {Composition,registerRoot,useCurrentFrame} from 'remotion';
import {Picture} from './Film';
const Samples=()=> <Picture f={[0,460,775][useCurrentFrame()]}/>;
registerRoot(()=> <Composition id="Stills" component={Samples} durationInFrames={3} fps={30} width={1080} height={1920}/>);
