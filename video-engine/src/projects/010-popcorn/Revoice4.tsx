import {AbsoluteFill,Audio,staticFile,useCurrentFrame,interpolate} from 'remotion';
import clock from './clock4.json';
import phrases from './v4/lines.json';
import {Picture} from './Film';
export const PopcornV4=()=>{
 const frame=useCurrentFrame();
 return <AbsoluteFill><Audio src={staticFile('popcorn-v4/master.wav')}/><Picture f={interpolate(frame,clock.new,clock.old)} captionFrame={frame} phrases={phrases}/></AbsoluteFill>;
};
