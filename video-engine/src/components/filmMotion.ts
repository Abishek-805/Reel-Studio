import {Easing,spring} from 'remotion';
const curve=Easing.bezier(.32,.02,.18,1);
export const move=(frame:number,start:number,end:number)=>curve(Math.max(0,Math.min(1,(frame-start)/(end-start))));
export const settle=(frame:number,fps=30)=>spring({frame,fps,config:{damping:13,stiffness:160,mass:.72},durationInFrames:24});
export const lift=(progress:number,height:number)=>4*height*progress*(1-progress);
