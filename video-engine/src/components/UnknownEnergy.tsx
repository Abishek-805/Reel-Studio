import {AbsoluteFill,useCurrentFrame,useVideoConfig} from 'remotion';
import {move} from './filmMotion';
export const brand={navy:'#0B192C',amber:'#FFB52E',ivory:'#F5F4EF',cyan:'#36B8CB'};
type Platform='youtube'|'instagram'|'tiktok'|'none';
export const Watermark=()=> <div style={{position:'absolute',left:100,top:242,font:'900 28px Arial',letterSpacing:3,color:brand.ivory,background:brand.navy,borderRadius:10,padding:'10px 16px'}}>UNKNOWN<span style={{color:brand.amber}}>ENERGY</span></div>;
export const ScienceLabel=({text,x,y}:{text:string;x:number;y:number})=><div style={{position:'absolute',left:x,top:y,font:'bold 36px Arial',color:brand.ivory,background:brand.navy,borderLeft:'8px solid '+brand.cyan,padding:10}}>{text}</div>;
export const Engagement=({platform,like=true}:{platform:Platform;like?:boolean})=>{
 const frame=useCurrentFrame();
 const {durationInFrames,fps}=useVideoConfig();
 const t=(frame-durationInFrames)*30/fps+60;
 if(platform==='none'||t<0)return null;
 const enter=move(t,0,8)-move(t,51,60);
 const pulse=move(t,12,18)-move(t,18,29);
 return <div style={{position:'absolute',left:80,width:820,top:1398,display:'flex',justifyContent:'center',gap:12,opacity:enter,transform:'translateY('+(1-enter)*18+'px)'}}>
 {like&&<svg width="68" height="68" viewBox="0 0 68 68" style={{transform:'scale('+(1+pulse*.09)+')'}}><circle cx="34" cy="34" r="34" fill={brand.navy}/><path d="M17 31h7v20h-7zM29 31q9-9 9-17q8 0 5 14h9q5 0 3 7l-5 15H29z" fill={brand.amber}/></svg>}
 <div style={{font:'bold 32px/68px Arial',borderRadius:34,padding:'0 30px',color:brand.navy,background:platform==='tiktok'?brand.cyan:brand.ivory}}>{platform==='youtube'?'Subscribe for more science':platform==='instagram'?'Follow for more Reels':'Follow for more science'}</div></div>;
};
export const ChannelLayer=({phrases,platform='youtube',cover=false}:{phrases:{text:string;start:number;end:number}[];platform?:Platform;cover?:boolean})=>{
 const f=useCurrentFrame();
 const {durationInFrames}=useVideoConfig();
 const cue=cover?{text:'Why does popcorn pop?',start:-10}:phrases.find(x=>f>=x.start&&f<x.end);
 const words=cue?.text.toUpperCase().split(' ')??[];
 const index=words.findIndex(w=>/^(POPCORN|STARCH|STEAM|PRESSURE|CRUNCHY|WATER|FOAM|SPLITS|PUFFS)\b/.test(w));
 const split=words.length<2||words.join(' ').length<16?words.length:words.map((_,i)=>i).slice(1).sort((a,b)=>Math.abs(words.slice(0,a).join(' ').length-words.join(' ').length/2)-Math.abs(words.slice(0,b).join(' ').length-words.join(' ').length/2))[0];
 return <AbsoluteFill><Watermark/>{cue&&<div style={{position:'absolute',left:80,width:820,top:cover?1140:1202,textAlign:'center',borderRadius:24,padding:'9px 0',background:!cover&&f>=durationInFrames-124?'rgba(11,25,44,.84)':undefined,color:brand.ivory,font:'900 66px/1.06 Arial',textShadow:'0 4px 9px #06111c',transform:'translateY('+(6-6*move(f-cue.start,0,4))+'px)'}}>
 {[words.slice(0,split),words.slice(split)].map((line,i)=>line.length?<div key={i} style={{fontSize:Math.min(cover?84:70,1110/line.join(' ').length)}}>{line.map((w,j)=><span key={j} style={{color:j+i*split===index?brand.amber:brand.ivory}}>{j?' ':''}{w}</span>)}</div>:null)}
 </div>}{!cover&&<Engagement platform={platform}/>}</AbsoluteFill>;
};
