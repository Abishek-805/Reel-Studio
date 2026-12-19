import {registerRoot,Composition} from 'remotion';
import {Chilli,ChilliFollow} from './Film';
const Root=()=> <>{[Chilli,ChilliFollow].map((component,i)=><Composition key={i} component={component} id={i?'Follow':'YouTube'} durationInFrames={918} fps={30} width={1080} height={1920}/>)}</>;
registerRoot(Root);
