import {AbsoluteFill,Audio,staticFile,useCurrentFrame,interpolate} from 'remotion';
import clock from './clock.json';
import phrases from './v3/lines.json';
import {Picture} from './Film';
export const PopcornV3=()=>{
 const frame=useCurrentFrame();
 return <AbsoluteFill><Audio src={staticFile('popcorn-v3/master.wav')}/><Picture f={interpolate(frame,clock.new,clock.old)} captionFrame={frame} phrases={phrases}/></AbsoluteFill>;
};
