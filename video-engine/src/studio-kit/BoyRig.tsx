import {move} from '../components/filmMotion';
const {sin,cos,PI}=Math;
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
// Head, hair, torso and expression paths from 016 v2 Kid. Forearm and grip from Illustration.Actor.
// Mount under Stage in a 1080 x 1920 SVG. Supply a prop with grip (0,0), bite target (180,0).
export interface BoyProps {
 frame:number; contact:number; prop:(cut:number)=>React.ReactNode;
 expression?:'cool'|'surprise'; gaze?:[number,number]; eyelid?:number; eyebrows?:number;
 mouth?:number; head?:[number,number]; shoulders?:number; wristAngle?:number;
 anticipation?:number; reaction?:number; recovery?:number;
}
const unit=(x:number)=>Math.max(0,Math.min(1,x));
export function BoyRig({frame,contact,prop,expression='cool',gaze,eyelid,eyebrows,mouth,head,shoulders,wristAngle,anticipation=22,reaction=16,recovery=51}:BoyProps){
 const t=frame-contact,a=Math.max(8,anticipation),r=Math.max(10,reaction);
 const bite=move(t,-a,0),away=move(t,6,29),cut=move(t,1,5);
 const jerk=sin(PI*move(t,r,r+24)),wake=move(t,r,r+12)-move(t,r+25,Math.max(r+37,recovery));
 const hurt=expression==='surprise'?.32*wake:0;
 const blink=unit(eyelid??(sin(PI*move(t,-4,7))+(expression==='cool'?.77*jerk:0)));
 const open=unit(mouth??(move(t,-13,-2)-move(t,0,6)+.24*sin(PI*move(t,6,16))+.24*wake));
 const [gx,gy]=gaze??[-14+14*away,11-16*away],gazeX=30*unit((gx+15)/30)-15,gazeY=26*unit((gy+13)/26)-13;
 const brow=eyebrows??(23*wake),[headY,headTilt]=head??[-18*wake,-5*(1-bite)+6*jerk],shoulder=shoulders??(-13*wake);
 const wrist=(wristAngle??-21)*(1-bite)+16*away;
 const x=-331+151*bite-108*away,y=347-189*bite+167*away-50*sin(PI*bite);
 return <g transform={`translate(508 ${785+4*sin(frame*.09)})`}><g transform={`translate(0 ${shoulder})`}>
 <path d="M-427 805L-404 479Q-400 361 -115 304H114Q405 378 413 495L477 816V1300H-452Z" fill="url(#shirt)"/>
 <path d="M-130 343Q0 537 127 343" fill="#aa2940" stroke="#ffcf80" strokeWidth="42"/>
 <path d="M-94 210V349Q0 455 94 349V210" fill="#bf5940"/>
 </g><g transform={`translate(0 ${headY}) rotate(${headTilt} 0 180)`}>
 {[-1,1].map(j=><g key={j} transform={`scale(${j} 1)`}><ellipse cx="301" cy="32" rx="75" ry="94" fill="url(#skin)"/><path d="M315 20Q353 -19 345 41L326 71" fill="none" stroke="#aa463c" strokeWidth="13" strokeLinecap="round"/></g>)}
 <path d="M-308 -131Q-321 -348 4 -357Q317 -363 302 -116L289 70Q271 254 85 307Q2 344 -102 298Q-281 233 -291 65Z" fill="url(#skin)" stroke="#853343" strokeWidth="6"/>
 <path d="M-301 2Q-362 -52 -353 -199C-446 -303 -304 -449 -201 -393C-120 -496 55 -464 121 -392Q298 -445 335 -287Q419 -206 299 7L260 -157Q224 -172 211 -243Q-65 -180 -219 -245L-270 -120Z" fill="url(#hair)"/>
 {N(6).map(i=><g key={i} transform={`translate(${-260+i*101} ${-245-70*sin(i*.63)+9*jerk*cos(i)}) rotate(${-32+i*9})`}><ellipse rx="109" ry="100" fill="url(#hair)"/><path d="M-72 -24Q-26 -96 56 -59" stroke="#97505a" strokeWidth="14" opacity=".53" fill="none" strokeLinecap="round"/></g>)}
 {[-1,1].map(j=><g key={j} transform={`scale(${j} 1)`}>
 <ellipse cx="201" cy="92" rx="98" ry="62" fill="url(#blush)" opacity=".66"/>
 <path d={`M58 ${-87-brow+hurt*28}Q142 ${-155-brow+hurt*70} 220 ${-97-brow-hurt*28}`} fill="none" stroke="#402031" strokeWidth="28" strokeLinecap="round"/>
 <g transform={`translate(138 4) scale(1 ${1-.99*blink})`}>
 <path d="M-83 7Q-59 -104 42 -60Q82 -42 88 4Q8 80 -83 7" fill="#fffae4"/>
 <g transform={`translate(${-14+j*gazeX} ${gazeY})`}><circle r="48" fill="url(#eye)"/><circle r="31" fill="#130f25"/><circle cx="-13" cy="-15" r="13" fill="white"/><circle cx="16" cy="12" r="6" fill="white"/></g></g>
 <path d={`M55 10Q110 ${-143+177*blink} 222 ${-9+14*blink}`} stroke="#36192b" fill="none" strokeWidth="15" strokeLinecap="round"/>
 {N(5).map(i=><circle key={i} cx={129+i*18} cy={90+12*sin(7*i)} r="4" fill="#b85644"/>)}
 </g>)}
 <path d="M-23 66Q-43 102 19 94" fill="none" stroke="#be543e" strokeWidth="10" strokeLinecap="round"/>
 <path d={`M-91 158Q0 ${186-85*hurt-124*open} 91 158Q0 ${244-138*hurt+46*open} -91 158`} fill="#591735" stroke="#932e3a" strokeWidth="8"/>
 <path opacity={open} d="M-74 158Q0 128 74 158Q0 194 -74 158" fill="#fff3d5"/>
 </g>
 <path d={`M-339 493Q-445 718 -364 735Q-300 767 -265 523`} stroke="#dc543a" strokeWidth="100" fill="none"/>
 <path d={`M-355 ${693+shoulder}Q-362 484 ${x-53} ${y+63}`} stroke="url(#skin)" strokeWidth="117" strokeLinecap="round" fill="none"/>
 <g transform={`translate(${x} ${y}) rotate(${wrist})`}>
 <ellipse cx="-57" cy="49" rx="83" ry="98" fill="url(#skin)"/>
 {prop(cut)}
 {N(3).map(i=><rect key={i} x={-111+i*30} y={-34+i*6} width="36" height="82" rx="18" fill="url(#skin)" stroke="#ad5040" strokeWidth="3"/>)}
 <rect x="-46" y="24" width="92" height="48" rx="24" fill="url(#skin)" transform="rotate(-23)"/>
 </g>
 </g>
}
