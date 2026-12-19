from pathlib import Path
src=Path('video-engine/src')
s=(src/'projects/016-brain-freeze-v2/Film.tsx').read_text()
k=(src/'components/Illustration.tsx').read_text()
out=src/'studio-kit';out.mkdir(exist_ok=True)
face=s.split('function Kid(')[1].split(' <path d="M-427')[1].split(' <g transform={`translate(-147 -159)')[0]
face=' <path d="M-427'+face
face=face.replace(' {[-1,1].map(j=><g key={j} transform={`scale(${j} 1)`}><ellipse cx="301"', ' </g><g transform={`translate(0 ${headY}) rotate(${headTilt} 0 180)`}>\n {[-1,1].map(j=><g key={j} transform={`scale(${j} 1)`}><ellipse cx="301"')
face=face.replace('-19-j*(21-13*bite)','-14+j*gazeX').replace('8-13*away','gazeY').replace('58 ${-87','58 ${-87-brow').replace('-155+hurt','-155-brow+hurt').replace('-97-hurt','-97-brow-hurt')
arm=k[k.index(' <path d={`M-339'):k.index(' <path opacity={m(24,28)')].replace('-19+19*bite+16*away','wrist').replace('prop(m(31,34))','prop(cut)').replace('M-355 693','M-355 ${693+shoulder}')
code="""import {move} from '../components/filmMotion';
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
"""+face+' </g>\n'+arm+' </g>\n}\n'
assert code.count('headTilt')==2
(out/'BoyRig.tsx').write_text(code)

