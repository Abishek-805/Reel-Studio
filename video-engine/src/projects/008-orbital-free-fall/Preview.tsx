import {Composition,registerRoot,Sequence,AbsoluteFill} from 'remotion';
import {OrbitalFreeFall} from './Film';
const Sheet=()=> <>{[0,46,96,171,234,303,370,456,521,598,668,732,788,850,912].map((f,i)=><div key={f} style={{position:'absolute',width:1080,height:1920,overflow:'hidden',top:Math.floor(i/5)*460,left:i%5*260,transformOrigin:'top left',transform:'scale(.24)'}}><Sequence from={-f}><AbsoluteFill><OrbitalFreeFall/></AbsoluteFill></Sequence></div>)}</>;
registerRoot(()=> <Composition id="Sheet" component={Sheet} width={1300} height={1380} fps={30} durationInFrames={1}/>);
