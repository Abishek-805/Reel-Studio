import {ChannelLayer} from '../../components/UnknownEnergy';
import {AbsoluteFill,Audio,staticFile,useCurrentFrame,interpolate} from 'remotion';
import clock from './clock9.json';
import phrases from './v9/lines.json';
import {Picture} from './Film';
export const PopcornV9=()=>{
 const frame=useCurrentFrame();
 return <AbsoluteFill><Audio src={staticFile('popcorn-v9/master.wav')}/><Picture f={interpolate(frame,clock.new,clock.old)} captionFrame={frame} phrases={[]}/><ChannelLayer phrases={phrases}/></AbsoluteFill>;
};
