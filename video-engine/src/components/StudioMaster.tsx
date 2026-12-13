import type {ReactNode} from 'react';
import type {Caption} from '@remotion/captions';
import {AbsoluteFill,Audio,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {move} from './filmMotion';
import {KineticCaptions} from './KineticCaptions';
import {Engagement} from './Engagement';

export const vertical={fps:30,width:1080,height:1920};
export const Wordmark=()=> <div style={{position:'absolute',top:245,left:100,fontFamily:'Arial',letterSpacing:5,fontWeight:900,fontSize:25,color:'white',textShadow:'0 2px 5px #001,0 0 8px #001'}}><span style={{color:'#ffc455'}}>UNKNOWN</span>ENERGY</div>;

export function Label({text,x,y,toX,toY}:{text:string;x:number;y:number;toX:number;toY:number}){
 return <svg {...{width:1080,height:1920}} style={{position:'absolute'}}><path d={`M${toX} ${toY}L${x-120} ${y+14}H${x}`} stroke="#fff6cd" strokeWidth="4" fill="none"/><circle cx={toX} cy={toY} r="8" fill="white"/><text x={x} y={y} textAnchor="end" fill="white" fontSize="43" fontFamily="Segoe UI" fontWeight="700" style={{paintOrder:'stroke',stroke:'#0b192c',strokeWidth:5}}>{text}</text></svg>
}

type Change='cut'|'match'|'push'|'mask'|'transform'|'directional';
export function Reveal({kind,at,frames=12,children,origin='50% 40%'}:{kind:Change;at:number;frames?:number;children:ReactNode|((progress:number)=>ReactNode);origin?:string}){
 const f=useCurrentFrame(),p=move(f,at,at+frames);
 if(f<at)return null;
 return <AbsoluteFill style={{transformOrigin:origin,clipPath:kind==='mask'?`circle(${p*120}% at ${origin})`:undefined,transform:kind==='push'?`scale(${1+.1*p})`:kind==='directional'?`translateX(${(1-p)*100}%)`:undefined}}>{typeof children==='function'?children(p):children}</AbsoluteFill>
}

type Props={children:ReactNode;background?:ReactNode;labels?:ReactNode;words:Caption[];platform?:'youtube'|'instagram'|'tiktok'|'clean';audio:{mix:string}|{voice:string;music?:string;effects?:string};liftAt?:number};
export function StudioMaster({children,background,labels,words,platform='youtube',audio,liftAt}:Props){
 const frame=useCurrentFrame(),{durationInFrames}=useVideoConfig(),start=durationInFrames-60;
 const tracks='mix' in audio?[audio.mix]:[audio.voice,audio.music,audio.effects];
 const lift=liftAt??start-75;
 return <AbsoluteFill style={{backgroundColor:'#0b192c'}}>
 {tracks.map((src,i)=>src?<Audio key={i} src={staticFile(src)}/>:null)}
 {background}<AbsoluteFill>{children}</AbsoluteFill>{labels}<Wordmark/>
 <KineticCaptions captions={words} bottom={495+239*move(frame,lift,lift+36)} highlightColor="#ffb52e"/>
 {platform!=='clean'&&<Engagement start={start} follow={platform!=='youtube'}/>}
 </AbsoluteFill>
}
export function Cover({children,title}:{children:ReactNode;title:string}){
 return <AbsoluteFill>{children}<Wordmark/><div style={{position:'absolute',top:1160,left:95,width:790,textAlign:'center',font:'900 78px/1.06 Segoe UI',color:'#ffb52e',textShadow:'0 5px 12px #001'}}>{title}</div></AbsoluteFill>
}
