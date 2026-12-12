import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RecoveryShrimp } from "./RecoveryShrimp";
import words from "../../../public/pistol-shrimp-recovery/words.json";

const blend=(t:number,a:number,b:number)=>interpolate(t,[a,b],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp",easing:Easing.inOut(Easing.cubic)});
const range=(t:number,a:number,b:number,x:number,y:number)=>x+(y-x)*blend(t,a,b);

const Habitat: React.FC<{t:number; macro?:boolean; angle?:number}> = ({t,macro=false,angle=0}) => <>
  <Img src={staticFile("pistol-shrimp-plasma-bubble/reef_floor_bg.png")} style={{position:"absolute",inset:-45,width:1170,height:2080,objectFit:"cover",transform:`translate(${Math.sin(t*.21)*10}px,${Math.cos(t*.18)*7}px) scale(${macro?1.3:1.02}) rotate(${angle}deg)`,filter:macro?"blur(5px) saturate(.82)":"saturate(.9)"}}/>
  <AbsoluteFill style={{background:macro?"linear-gradient(180deg,rgba(4,35,49,.1),rgba(3,37,51,.54) 55%,rgba(2,25,39,.72))":"linear-gradient(180deg,rgba(3,29,43,.02),rgba(3,29,43,.08) 55%,rgba(2,20,32,.58))"}}/>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}>
    <g fill="#c6f5ef">{Array.from({length:46},(_,i)=><circle key={i} cx={(i*173+Math.sin(t*.3+i)*10)%1080} cy={(i*229-t*(5+i%4)+3000)%1920} r={1+i%3} opacity={.07+(i%3)*.045}/>)}</g>
    <g opacity={.045+Math.sin(t*.7)*.012} fill="#f1ffc5"><path d="M290 0 360 0 800 1600 700 1650Z"/><path d="M610 0 640 0 980 1400 930 1480Z"/></g>
    {!macro?<g transform={`translate(${Math.sin(t*.8)*8},0)`} fill="none" strokeLinecap="round"><path d="M30 1700 Q190 1460 80 1250 M90 1580 Q160 1520 175 1430 M95 1490 Q45 1410 60 1370" stroke="#113d47" strokeWidth="20"/><path d="M1060 1810 Q934 1580 1040 1400" stroke="#224e55" strokeWidth="26"/></g>:null}
  </svg>
</>;

const Prey: React.FC<{t:number; hit:number; x?:number; y?:number}> = ({t,hit,x=946,y=1022}) => {
  const stunned=t>=hit;const response=blend(t,hit,hit+.32);const tail=stunned?0:Math.sin(t*16)*12;
  return <g transform={`translate(${x+response*35} ${y+Math.sin(t*2)*(stunned?1:7)+response*25}) rotate(${response*78})`}>
    <defs><linearGradient id="preyColor" x2=".3" y2="1"><stop stopColor="#ffe49a"/><stop offset=".5" stopColor="#d4a74d"/><stop offset="1" stopColor="#88794b"/></linearGradient></defs>
    <path d={`M23 -12 L60 ${-25+tail} L49 0 L60 ${25+tail} L23 12Z`} fill="#bd9350" stroke="#556c61" strokeWidth="2"/>
    <path d="M-39 0 Q-30 -25 4 -21 Q36 -18 34 0 Q25 22 -4 21 Q-27 17 -39 0Z" fill="url(#preyColor)" stroke="#556c61" strokeWidth="2.5"/>
    <path d="M-4 -20 7 -34 16 -17 M-4 19 12 29 17 16" fill="#aa8a4b" stroke="#65715a" strokeWidth="2"/>
    <path d="M-6 -13 Q7 0 -6 13 M6 -12 Q20 0 8 12" fill="none" stroke="#dfc57d" strokeWidth="2" opacity=".65"/>
    <circle cx="-23" cy="-5" r="5.5" fill="#173a41"/><circle cx="-24" cy="-7" r="1.8" fill="#f4f7df"/>
  </g>;
};

const Bubble: React.FC<{x:number;y:number;r:number; heat?:number}> = ({x,y,r,heat=0}) => r>.5 ? <g>
  <defs><radialGradient id="bubbleSkin" cx="32%" cy="25%"><stop stopColor="#c9f9ec" stopOpacity=".16"/><stop offset=".7" stopColor="#234e68" stopOpacity=".04"/><stop offset="1" stopColor="#b7f7f3" stopOpacity=".32"/></radialGradient><radialGradient id="bubbleHeat"><stop stopColor="#fffbe0"/><stop offset=".24" stopColor="#ffe49b"/><stop offset="1" stopColor="#e79644" stopOpacity="0"/></radialGradient></defs>
  <ellipse cx={x} cy={y} rx={r} ry={r*.87} fill="url(#bubbleSkin)" stroke="#c8f4ed" strokeWidth={r>100?4:2.5}/>
  <path d={`M${x-r*.65} ${y-r*.27} Q${x-r*.2} ${y-r*.98} ${x+r*.44} ${y-r*.57}`} fill="none" stroke="#efffee" strokeWidth={r>100?6:3} strokeLinecap="round" opacity=".8"/>
  {heat>0?<circle cx={x} cy={y} r={r*.65} fill="url(#bubbleHeat)" opacity={heat}/>:null}
</g>:null;

const Jet: React.FC<{t:number; start:number; x?:number; y?:number}> = ({t,start,x=772,y=1016}) => {
  const dt=t-start;if(dt<0||dt>2.1)return null;
  return <g opacity={Math.min(1,dt*8)*(1-blend(dt,1.4,2.1))}>
    <path d={`M${x} ${y} Q${x+90} ${y-12} ${x+range(dt,0,.7,0,200)} ${y}`} fill="none" stroke="#c8f5ef" strokeWidth="8"/>
    {[0,1,2,3,4,5].map(i=>{const f=(dt*1.8+i/6)%1;return <ellipse key={i} cx={x+f*215} cy={y+Math.sin(i*2+dt*8)*8} rx={5+f*6} ry="2" fill="#e4fff3" opacity={1-f}/>;})}
  </g>;
};

const World: React.FC<{t:number; payoff?:boolean; wave?:boolean}> = ({t,payoff=false,wave=false}) => {
  const snap=payoff?26.5:wave?12.9:.94;
  const collapse=payoff?29.25:wave?13.2:1.36;
  const hit=collapse+(wave?.85:.28);
  const walk=payoff?range(t,29.7,31.5,0,85):wave?0:range(t,0,.8,-45,0);
  const recoil=t>=snap&&t<snap+.35?Math.sin((t-snap)*45)*Math.exp(-(t-snap)*12)*11:0;
  const opening=55*(1-blend(t,snap-.2,snap));
  const radius=t>=snap+.06&&t<collapse?range(t,snap+.1,collapse-.06,3,payoff?48:37)*(1-blend(t,collapse-.07,collapse)):0;
  const ring=range(t,collapse,collapse+(wave?2.6:.8),0,620);
  return <>
    <Habitat t={t} angle={wave?-.8:0}/>
    <div style={{position:"absolute",inset:0,transform:wave?"translate(-25px,20px) rotate(-5deg) scale(1.04)":"none",transformOrigin:"50% 50%"}}>
      <div style={{position:"absolute",left:10+walk+recoil,top:730+Math.sin(t*1.4)*4,transform:`rotate(${payoff?range(t,29.7,31.5,0,-3):range(t,0,.8,-3,0)}deg)`,transformOrigin:"42% 65%"}}>
        <RecoveryShrimp frame={Math.round(t*30)} scale={1.18} clawOpenDeg={payoff&&t>30?range(t,30,31.5,0,20):opening}/>
      </div>
      <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}>
        <Jet t={t} start={snap+.04}/>
        <Bubble x={838} y={1016} r={radius}/>
        {ring>0&&ring<620?<g fill="none" opacity={1-ring/620}><ellipse cx="838" cy="1016" rx={ring} ry={ring*.64} stroke="#d8f8ed" strokeWidth="7"/><ellipse cx="838" cy="1016" rx={ring*.72} ry={ring*.48} stroke="#6fccc8" strokeWidth="3"/></g>:null}
        {t>=collapse&&t<collapse+.067?<circle cx="838" cy="1016" r="9" fill="#fff5cf"/>:null}
        <Prey t={t} hit={hit}/>
      </svg>
    </div>
  </>;
};

const ClawShot: React.FC<{t:number}> = ({t}) => {
  const open=55*(1-blend(t,4.42,4.7));
  return <><Habitat t={t} macro/>
    <div style={{position:"absolute",left:-810,top:370,transform:`scale(${range(t,4,7.25,2.6,2.8)})`,transformOrigin:"0 0"}}>
      <RecoveryShrimp frame={Math.round(t*30)} clawOpenDeg={open} cutawayMode={t>4.0} plungerGlow={.4+.3*Math.sin(t*2)**2}/>
    </div>
    <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}><Jet t={t} start={4.7} x={785} y={1010}/></svg>
    <Replay/>
  </>;
};

const Replay: React.FC<{heat?:boolean}> = ({heat=false}) => <div style={{position:"absolute",left:80,top:260,color:"#dbf2e8",fontFamily:"Segoe UI, sans-serif",fontSize:28,letterSpacing:3}}>{heat?"COLLAPSE INSTANT · TIME EXPANDED":"SLOW REPLAY"}</div>;

const BubbleShot: React.FC<{t:number; heat?:boolean}> = ({t,heat=false}) => {
  const collapse=heat?19.67:12.73;
  const age=heat?t-16.7:t-7.25;
  const growing=heat?range(t,16.7,17.7,150,200):range(t,8.25,10.35,4,190);
  const squeeze=heat?blend(t,17.7,19.67):blend(t,11.25,12.73);
  const r=t<collapse?growing*(1-squeeze)+5:squeeze>.99?5:0;
  const ring=range(t,collapse,collapse+.55,0,700);
  const flash=heat && t>=collapse && t<collapse+.1 ? 1:0;
  return <><Habitat t={t} macro/>
    <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}><g transform={`translate(540 930) scale(${heat?range(t,16.7,19.5,1,3.8):1}) translate(-540 -930)`}>
      <g opacity=".14" fill="none" stroke="#a2dfdf" strokeWidth="3">{[0,1,2,3].map(i=><path key={i} d={`M-60 ${650+i*180} Q400 ${550+i*180+Math.sin(t+i)*25} 1140 ${700+i*180}`}/>)}</g>
      {Array.from({length:18},(_,i)=>{const angle=i*Math.PI/9;const dist=(heat?360:330)-squeeze*140+Math.sin(t*2+i)*5;return <g key={i} opacity={.16+squeeze*.25}><ellipse cx={540+Math.cos(angle)*dist} cy={930+Math.sin(angle)*dist*.82} rx={7+squeeze*6} ry="3" fill="#9bdcd8" transform={`rotate(${i*20} ${540+Math.cos(angle)*dist} ${930+Math.sin(angle)*dist*.82})`}/></g>;})}
      {!heat&&age<1.7?<path d={`M-50 940 Q240 ${900+Math.sin(t*3)*8} ${range(age,0,1.7,100,550)} 930`} fill="none" stroke="#b8e9e5" strokeWidth="9" opacity={1-blend(age,1,1.7)}/>:null}
      <Bubble x={540} y={930} r={r} heat={flash}/>
      {t>=collapse&&t<collapse+.1?<circle cx="540" cy="930" r={heat?4:3} fill="#fff4d8"/>:null}
      {ring>0&&ring<700?<ellipse cx="540" cy="930" rx={ring} ry={ring*.8} fill="none" stroke="#d4f5e9" strokeWidth="6" opacity={1-ring/700}/>:null}
      {heat&&t>19.8?<g opacity={1-blend(t,20.2,21.7)}>{Array.from({length:7},(_,i)=><circle key={i} cx={540+Math.cos(i*.9)*(9+(t-19.8)*12)} cy={930+Math.sin(i*.9)*(9+(t-19.8)*12)} r={1.5} fill="#c7eee7"/>)}</g>:null}
    </g></svg><Replay heat={heat}/>
  </>;
};

const SurroundingShot: React.FC<{t:number}> = ({t}) => <>
  <Habitat t={t}/>
  <div style={{position:"absolute",left:range(t,21.7,25.4,35,90),top:range(t,21.7,25.4,620,720),transform:`scale(${range(t,21.7,25.4,1.32,1.06)})`,transformOrigin:"45% 60%"}}><RecoveryShrimp frame={Math.round(t*30)} clawOpenDeg={8} scale={1.12}/></div>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}>
    <Bubble x={825} y={960} r={range(t,21.7,23.6,55,5)*(1-blend(t,23.7,24))}/>

    {[0,1,2].map(i=><g key={i} transform={`translate(${200+i*310+t*7} ${500+i*110}) scale(.42)`}><Prey t={t+i} hit={100}/></g>)}
  </svg>
</>;

const Captions: React.FC<{t:number}> = ({t}) => {
  const index=words.findIndex(w=>t>=w.start-.03&&t<w.end+.04);
  if(index<0)return null;
  let start=Math.floor(index/4)*4;let end=Math.min(start+4,words.length);
  // End a group at sentence boundaries rather than leaking the next thought.
  for(let i=start;i<index;i++)if(/[.!?]$/.test(words[i].word))start=i+1;
  for(let i=index;i<end;i++)if(/[.!?]$/.test(words[i].word)){end=i+1;break;}
  return <div style={{position:"absolute",left:80,right:180,top:1320,textAlign:"center",fontFamily:"Segoe UI, sans-serif",fontSize:70,fontWeight:750,lineHeight:1.13,color:"#fff7df",textShadow:"0 3px 7px #022537,0 0 18px #022537"}}>{words.slice(start,end).map((w,i)=><React.Fragment key={w.start}>{i?" ":""}<span style={{color:t>=w.start&&t<w.end?"#b8f5ed":"#fff7df"}}>{w.word}</span></React.Fragment>)}</div>;
};

export const PistolShrimpRecovery: React.FC = () => {
  const frame=useCurrentFrame();const {fps}=useVideoConfig();const t=frame/fps;
  return <AbsoluteFill style={{backgroundColor:"#073447",overflow:"hidden"}}>
    <Audio src={staticFile("pistol-shrimp-recovery/master_audio.wav")}/>
    <Sequence name="Reef hunt and non-contact strike" durationInFrames={4*fps}><World t={t}/></Sequence>
    <Sequence name="Claw plunger and moving jet" from={4*fps} durationInFrames={Math.round(7.25*fps)-4*fps}><ClawShot t={t}/></Sequence>
    <Sequence name="Pressure drop and inward collapse" from={Math.round(7.25*fps)} durationInFrames={Math.round(13.05*fps)-Math.round(7.25*fps)}><BubbleShot t={t}/></Sequence>
    <Sequence name="Pressure wave reaches the prey" from={Math.round(13.05*fps)} durationInFrames={Math.round(16.7*fps)-Math.round(13.05*fps)}><World t={t} wave/><Replay/></Sequence>
    <Sequence name="Inside the collapse" from={16.7*fps} durationInFrames={5*fps}><BubbleShot t={t} heat/></Sequence>
    <Sequence name="Pull back to the surrounding sea" from={21.7*fps} durationInFrames={3.7*fps}><SurroundingShot t={t}/></Sequence>
    <Sequence name="Return to the hunt and payoff" from={25.4*fps}><World t={t} payoff/></Sequence>
    <div style={{position:"absolute",left:80,top:195,fontFamily:"Segoe UI, sans-serif",fontSize:27,fontWeight:650,letterSpacing:4,color:"#d2eee5",opacity:.85}}>UNKNOWNENERGY</div>
    <Captions t={t}/>
  </AbsoluteFill>;
};
