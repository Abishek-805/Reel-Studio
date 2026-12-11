import React from 'react';
import {AbsoluteFill, Audio, Img, Interactive, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import captions from './cinematic-captions.json';

// Controlled geometry keeps the moving finger/plunger attached to the same claw.
// The explanatory event is deliberately expanded in time, not a physics simulation.
const Shrimp: React.FC<{close: number; time: number}> = ({close,time}) => <g stroke="#704135" strokeWidth="2.8" strokeLinejoin="round">
  <defs>
    <linearGradient id="shell" x2="0.2" y2="1"><stop stopColor="#f9c591"/><stop offset=".4" stopColor="#cc794e"/><stop offset="1" stopColor="#713d36"/></linearGradient>
    <linearGradient id="claw" x2=".3" y2="1"><stop stopColor="#fbd3a2"/><stop offset=".5" stopColor="#da885b"/><stop offset="1" stopColor="#805040"/></linearGradient>
    <pattern id="shellPaint" width="90" height="65" patternUnits="userSpaceOnUse" viewBox="330 830 80 50"><image href={staticFile('pistol-shrimp-cinematic-experimental/shell-source.png')} width="1080" height="1920"/></pattern>
    <pattern id="clawPaint" width="85" height="70" patternUnits="userSpaceOnUse" viewBox="550 840 70 60"><image href={staticFile('pistol-shrimp-cinematic-experimental/shell-source.png')} width="1080" height="1920"/></pattern>
  </defs>
  <path d="M190 880 Q140 810 85 835 L118 890 65 915 132 935 105 980 Q175 974 201 925" fill="url(#shell)"/>
  <path d="M165 877 C224 831 287 805 337 821 L362 879 C303 881 245 931 190 937Z" fill="url(#shell)"/>
  <path d="M189 865 Q214 892 204 929 M217 848 Q244 879 232 912 M247 835 Q273 864 264 899 M278 826 Q303 850 297 885 M308 820 Q333 841 330 878" fill="none" stroke="#f7bd8b"/>
  <path d="M318 816 C363 773 439 774 487 816 L517 867 461 902 359 891Z" fill="url(#shell)"/>
  <g fill="url(#shellPaint)" stroke="none" opacity=".25">
    <path d="M165 877 C224 831 287 805 337 821 L362 879 C303 881 245 931 190 937Z"/>
    <path d="M318 816 C363 773 439 774 487 816 L517 867 461 902 359 891Z"/>
  </g>
  <g fill="none" stroke="#e7ae79" strokeWidth="1.8" opacity=".7">
    <path d="M344 812 Q398 785 457 815 M350 824 Q399 800 469 832 M359 838 Q400 820 474 850 M371 851 Q414 838 467 863"/>
    <path d="M174 888 Q198 905 196 927 M184 879 Q209 894 205 922 M223 848 Q244 860 244 902 M268 833 Q294 844 291 882 M310 824 Q334 840 333 870"/>
    <path d="M145 881 96 854 M144 901 90 914 M151 917 120 955"/>
  </g>
  <path d="M479 803 L551 800 496 822" fill="url(#shell)"/>
  <g transform={`rotate(${Math.sin(time*1.7)*1.8} 465 820)`}><path d="M462 817 Q532 716 659 735 M470 829 Q560 768 714 791" stroke="#e8bf92" strokeWidth="3" fill="none"/></g>
  <g fill="none" stroke="#cb8c64" strokeWidth="6" strokeLinecap="round">
    <path d="M347 872 316 947 360 983 M383 882 372 958 417 984 M421 885 438 948 489 963 M456 874 495 920 535 914"/>
    <path d="M465 852 512 892 553 867"/>
  </g>
  <g fill="#bd825b" strokeWidth="1.5"><circle cx="316" cy="947" r="3.5"/><circle cx="372" cy="958" r="3.5"/><circle cx="438" cy="948" r="3.5"/><circle cx="495" cy="920" r="3.5"/></g>
  <path d="M453 843 Q498 820 523 850 L544 879 514 896 477 874" fill="url(#shell)"/>
  <g transform="translate(518 854)">
    <path d="M0 0 Q58 -85 146 -53 C201 -35 233 17 229 66 L155 56 Q177 13 145 8 L111 42 46 53Z" fill="url(#claw)"/>
    <path d="M0 0 Q58 -85 146 -53 C201 -35 233 17 229 66 L155 56 Q177 13 145 8 L111 42 46 53Z" fill="url(#clawPaint)" opacity=".23" stroke="none"/>
    <path d="M49 -10 Q97 -46 143 -30" stroke="#f5d2a3" strokeWidth="6" fill="none"/>
    <g transform={`rotate(${39*(1-close)} 47 43)`}>
      <path d="M47 43 Q115 51 164 78 L230 66 Q197 125 145 126 75 118 47 74Z" fill="url(#claw)"/>
      <path d="M47 43 Q115 51 164 78 L230 66 Q197 125 145 126 75 118 47 74Z" fill="url(#clawPaint)" opacity=".23" stroke="none"/>
      <path d="M127 82 L133 61 Q136 43 151 42 Q171 42 176 63 L181 79Z" fill="#f0b47e"/>
    </g>
    <circle cx="47" cy="53" r="12" fill="#996049"/>
  </g>
  <path d="M469 807 478 779" stroke="#985839" strokeWidth="6"/>
  <circle cx="480" cy="776" r="10" fill="#182a2a"/>
  <circle cx="483" cy="773" r="2.5" fill="#fce8b7" stroke="none"/>
</g>;

const MarineShot: React.FC<{macro?: boolean; guide?: boolean; detail?: boolean; timeOffset?: number}> = ({macro=false,guide=false,detail=false,timeOffset=0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame/fps+timeOffset;
  const snapAt = macro ? 1.1 : 0.65;
  const close = interpolate(t,[snapAt-.12,snapAt],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const phase = t-(macro ? 5.12 : snapAt);
  const collapseAt = macro ? 3.34 : 1.03;
  const jetPhase = macro ? (t-1.15)/5.4 : phase;
  const bubble = interpolate(phase,macro ? [0,.9,3.18,3.34] : [.05,.65,.95,1.03],[0,36,48,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const wave = interpolate(phase,[collapseAt,collapseAt+.72],[0,430],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const reaction = Math.max(0,phase-1.3);
  const stunned = phase>=1.3;
  const tail = stunned ? 0 : Math.sin(t*10)*7;
  const camera = detail ? 'translate(-2000 -1650) scale(2.8)' : macro ? 'translate(-1080 -900) scale(2.1)' : 'translate(20 40) scale(.94)';
  return <AbsoluteFill style={{background:guide?'#eee8dc':'#103f46'}}>
    {!guide ? <Img src={staticFile('pistol-shrimp-cinematic-experimental/environment-water.png')} style={{position:'absolute',width:'177.24%',height:'177.24%',left:'-40%',top:'-41.7%',objectFit:'fill',opacity:.72}}/>:null}
    <Img src={staticFile('pistol-shrimp-cinematic-experimental/shell-source.png')} style={{display:'none'}}/>
    <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}>
      <defs>
        <radialGradient id="water"><stop stopColor="#3d8588" stopOpacity=".1"/><stop offset="1" stopColor="#082d38" stopOpacity=".85"/></radialGradient>
        <pattern id="grain" width="19" height="23" patternUnits="userSpaceOnUse"><circle cx="3" cy="7" r="1" fill="#f2e0ba"/><circle cx="14" cy="19" r=".7" fill="#092b35"/></pattern>
      </defs>
      {!guide ? <rect width="1080" height="1920" fill="url(#water)"/>:null}
      {!guide ? <g opacity=".08" fill="#d4eee0"><path d="M80 0 420 0 990 1920 720 1920Z"/><path d="M470 0 570 0 1080 1500 990 1720Z"/></g>:null}
      <g transform={camera}>
        <g transform={`translate(${interpolate(t,[snapAt-.2,snapAt,snapAt+.1,snapAt+.4],[0,5,-3,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})} ${Math.sin(t*1.2)*2})`}><Shrimp close={close} time={t}/></g>
        {jetPhase>0 && jetPhase<.75 ? <path d={`M747 912 Q${780+jetPhase*100} ${900-Math.sin(t*9)*7} ${780+jetPhase*220} 912`} stroke="#d4f7ed" strokeWidth={8-jetPhase*6} opacity={.8-jetPhase*.7} fill="none"/> : null}
        {bubble>0 ? <g><ellipse cx="880" cy="912" rx={bubble} ry={bubble*.8} stroke="#daf6e9" strokeWidth="3" fill="#a5e0d0" fillOpacity=".13"/><path d={`M${880-bubble*.6} 903 Q880 ${912-bubble} ${880+bubble*.4} 895`} stroke="#eef7d6" fill="none" strokeWidth="3"/></g> : null}
        {wave>0 ? <ellipse cx="880" cy="912" rx={wave} ry={wave*.84} stroke="#c4edda" strokeWidth="5" fill="none" opacity={1-wave/430}/> : null}
        {phase>collapseAt-.01 && phase<collapseAt+.07 ? <circle cx="880" cy="912" r="13" fill="#fff3cd"/> : null}
        {!macro ? <g transform={`translate(${stunned ? interpolate(reaction,[0,.12,.6],[0,26,34],{extrapolateRight:'clamp'}) : -t*4} ${stunned ? interpolate(reaction,[0,.15,.8],[0,8,15],{extrapolateRight:'clamp'}) : Math.sin(t*4)*2}) rotate(${stunned ? interpolate(reaction,[0,.1,.65],[0,18,25],{extrapolateRight:'clamp'}) : 0} 1010 915)`}>
          <path d={`M1034 904 L1065 ${889+tail} L1059 917 L1068 ${939+tail} L1036 922Z`} fill="#b7a079" stroke="#62776d" strokeWidth="3"/>
          <path d="M975 904 Q1005 885 1034 904 Q1040 915 1036 922 Q1001 938 975 919Z" fill="#c3ad81" stroke="#62776d" strokeWidth="3"/><circle cx="990" cy="909" r="4" fill="#183c3f"/>
        </g>:null}
      </g>
      {!guide ? <rect width="1080" height="1920" fill="url(#grain)" opacity=".12"/>:null}
      {!guide ? Array.from({length:35},(_,i)=><circle key={i} cx={(i*193)%1080} cy={(i*241-frame*(.12+i%3*.07)+2200)%1920} r={1+i%3} fill="#b7e1d1" opacity={.12+i%4*.04}/>):null}
    </svg>
    {macro && !detail && t<1.6 ? <div style={{position:'absolute',left:85,top:240,color:'#cce5da',fontSize:30,fontFamily:'Arial',letterSpacing:3}}>SLOW REPLAY</div>:null}
  </AbsoluteFill>;
};

export const CinematicOpening: React.FC<{guide?: boolean}> = ({guide=false}) => {
  const {fps}=useVideoConfig();
  if(guide) return <MarineShot guide/>;
  return <AbsoluteFill>
    <Sequence name="Habitat action" durationInFrames={4.4*fps}><MarineShot/></Sequence>
    <Sequence name="Claw mechanism replay" from={4.4*fps} durationInFrames={5.6*fps}><MarineShot macro/></Sequence>
    <Sequence name="Bubble collapse macro" from={10*fps} durationInFrames={3.4*fps}><MarineShot macro detail timeOffset={5.6}/></Sequence>
    <Audio src={staticFile('pistol-shrimp-cinematic-experimental/opening.wav')}/>
    <OpeningCaptions/>
    <Interactive.Div name="Unapproved experiment" style={{position:'absolute',left:85,top:160,color:'#dce8db',fontFamily:'Arial',fontSize:27,letterSpacing:4}}>UNAPPROVED · STYLE EXPERIMENT</Interactive.Div>
  </AbsoluteFill>;
};

const OpeningCaptions: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const caption=captions.find(c=>frame/fps>=c.start && frame/fps<c.end);
  return caption ? <div style={{position:'absolute',left:95,right:180,top:1320,textAlign:'center',fontFamily:'Arial',fontWeight:700,fontSize:64,lineHeight:1.12,color:'#fff6df',textShadow:'0 3px 6px #082e38, 0 0 16px #082e38'}}>{caption.text}</div>:null;
};
