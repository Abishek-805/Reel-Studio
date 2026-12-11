import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ExplorerHeadRigV2 } from "./ExplorerHeadRigV2";
import words from "../../../public/studio-integration-v2/captions.json";

const smooth = (t: number, a: number, b: number) => interpolate(t, [a,b], [0,1], {extrapolateLeft:"clamp",extrapolateRight:"clamp",easing:Easing.inOut(Easing.cubic)});
const blink = (t: number, start: number, shut: number, open: number) => t < start || t > open ? 0 : interpolate(t,[start,shut,shut+.08,open],[0,1,1,0]);
const phrases = [[0,3],[3,6],[6,9],[9,11],[11,14],[14,17],[17,20],[20,22],[22,25],[25,28],[28,30]];

export const BlinkPreviewV2: React.FC = () => {
  const frame=useCurrentFrame(); const {fps}=useVideoConfig(); const t=frame/fps;
  const close=smooth(t,3.3,3.85)*(1-smooth(t,5.15,5.7));
  const cutaway=smooth(t,5.3,6.0)*(1-smooth(t,10.8,11.4));
  const lid=Math.max(blink(t,1.24,1.39,1.82),blink(t,4.17,4.3,4.85),blink(t,8.2,8.48,8.96));
  const active=phrases.find(([a,b])=>t>=words[a].startMs/1000-.04 && t<=words[b-1].endMs/1000+.15);
  return <AbsoluteFill style={{backgroundColor:"#172b38",overflow:"hidden"}}>
    <Audio src={staticFile("studio-integration-v2/master_audio.wav")} />
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}>
      <defs>
        <linearGradient id="sky-v2" x2=".7" y2="1"><stop stopColor="#657a7c"/><stop offset=".45" stopColor="#354c59"/><stop offset="1" stopColor="#132635"/></linearGradient>
        <radialGradient id="sun-v2"><stop stopColor="#f4c58c" stopOpacity=".45"/><stop offset="1" stopColor="#f4c58c" stopOpacity="0"/></radialGradient>
        <filter id="grain-v2"><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="2" seed="17"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".07"/></feComponentTransfer></filter>
      </defs>
      <rect width="1080" height="1920" fill="url(#sky-v2)"/>
      <circle cx="960" cy="600" r="650" fill="url(#sun-v2)"/>
      <circle cx="1035" cy="650" r="150" fill="#e5b27d" opacity=".5"/>
      <path d={`M-60 1210 Q250 ${1060+Math.sin(t*.2)*5} 620 1240 T1170 1190 V1920 H-60Z`} fill="#294451"/>
      <path d="M-80 1480 Q240 1320 520 1460 T1160 1430 V1920 H-80Z" fill="#203b49"/>
      <rect width="1080" height="1920" filter="url(#grain-v2)" opacity=".35"/>
    </svg>
    <div style={{position:"absolute",left:-80-close*265,top:400-close*210,transform:`scale(${1.35+close*.72})`,transformOrigin:"0 0"}}>
      <ExplorerHeadRigV2 frame={frame} fps={fps} blinkAmount={lid} cutawayOpacity={cutaway} transitionProgress={close > 0 && close < 1 ? close : 1} faceOffsetX={Math.sin(t*.65)*2} mutePulse={Math.max(lid*.84, smooth(t,6.5,7.4)*(1-smooth(t,8.85,9.25))*.8)} />
    </div>
    <div style={{position:"absolute",left:80,top:235,fontFamily:"Segoe UI, sans-serif",fontSize:22,letterSpacing:3,color:"#d5ddd9",opacity:.8}}>UNKNOWNENERGY · UNAPPROVED STUDY</div>
    {cutaway>.1 ? <div style={{position:"absolute",left:80,top:300,fontFamily:"Segoe UI, sans-serif",fontSize:25,letterSpacing:2,color:"#a7c8cc",opacity:cutaway}}>SIMPLIFIED CUTAWAY · SLOW REPLAY</div> : null}
    {active ? <div style={{position:"absolute",left:80,right:180,top:1340,textAlign:"center",fontFamily:"Segoe UI, sans-serif",fontSize:64,fontWeight:700,lineHeight:1.15,color:"#fff4df",textShadow:"0 3px 12px #142433"}}>
      {words.slice(active[0],active[1]).map((w,i)=><React.Fragment key={w.startMs}>{i ? " " : ""}<span style={{color:t*1000>=w.startMs && t*1000<w.endMs ? "#f4cb88" : "#fff4df"}}>{w.text}</span></React.Fragment>)}
    </div> : null}
  </AbsoluteFill>;
};
