import {useId,type ReactNode} from 'react';
import {Stage,Kitchen} from '../components/Illustration';
import {move} from '../components/filmMotion';
export const ticks=(n:number)=>Array.from({length:n},(_,i)=>i);
export const tr=(x:number,y:number,s=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+s+')';
export interface CounterProps{frame:number;children:ReactNode;light?:number;zoom?:number;backdrop?:ReactNode}
// 024 and 023 use the existing 017 stage. Aim the camera at (496,780).
export function Counter({frame,children,light=.23,zoom=1,backdrop}:CounterProps){
 return <svg width="1080" height="1920"><Stage/>{backdrop??<Kitchen f={frame}/>}
 <rect width="1080" height="1920" fill="#09182b" opacity={Math.max(0,Math.min(.9,light))}/>
 <g transform={tr(496,780,Math.max(.3,zoom))}>{children}</g></svg>
}
export interface Travel {from:number;to:number;start:number;end:number;bob?:number}
export function depth(f:number,{from,to,start,end,bob=0}:Travel){
 const elapsed=Math.max(0,f-end);
 return from+(to-from)*move(f,start,Math.max(start+1,end))+bob*Math.sin(elapsed*.27)*Math.exp(-elapsed*.082);
}
export interface VesselProps{children?:ReactNode;surface?:number;distortion?:number;ripple?:number;shadowY?:number;label?:string}
// 680 x 780 vessel, local origin at centre. y increases downward. Supply already posed contents.
export function GlassLiquidRig({children,surface=-202,distortion=1.032,ripple=0,shadowY,label}:VesselProps){
 const id='cup'+useId().replace(/[^a-z0-9]/gi,'');
 const w=Math.min(240,Math.max(-291,surface)),clip='url(#'+id+')',wet='url(#'+id+'W)',dry='url(#'+id+'D)';
 const shell='M-331 -337L-294 296Q-285 372 0 370T294 296L331 -337Z';
 return <g><defs><clipPath id={id}><path d={shell}/></clipPath>
 <clipPath id={id+'W'}><rect x="-354" y={w} width="708" height="777"/></clipPath>
 <clipPath id={id+'D'}><rect x="-354" y="-870" width="708" height={870+w}/></clipPath>
 <linearGradient id={id+'L'} x2=".22" y2="1">{['#b5ffff','#45c2d5','#247a9e','#123c62'].map((c,k)=><stop key={c} stopColor={c} offset={k/3}/>)}</linearGradient></defs>
 <ellipse cy="374" rx="364" ry="35" fill="#130f1d" opacity=".63"/>
 <g clipPath={clip}><path d={shell} fill="url(#glass)" opacity=".56"/>
 <rect x="-349" y={w} width="698" height="700" fill={'url(#'+id+'L)'} opacity=".91"/>
 <ellipse cy={w} rx="331" ry={24+9*Math.sin(ripple)} fill="#bdfbfd" opacity=".83"/>
 {shadowY!==undefined&&<ellipse cy="303" rx={124+shadowY*.13} ry="22" fill="#081829" opacity={.24+shadowY*.00044}/>}
 <g clipPath={dry}>{children}</g><g clipPath={wet}><g transform={'scale('+Math.max(.94,Math.min(1.1,distortion))+' 1)'}>{children}</g>
 <path d={'M-330 '+w+'q310 45 660 0V370H-330Z'} fill="#188ccc" opacity=".13"/>
 <path d={'M-322 '+w+'q319 '+(37+9*Math.sin(ripple))+' 644 0'} stroke="#caffff" fill="none" strokeWidth="6" opacity=".84"/></g></g>
 <path d={shell} fill="none" stroke="#cafbfc" strokeWidth="10" opacity=".8"/>
 <ellipse cy="-337" rx="331" ry="39" fill="url(#glass)" fillOpacity=".35" stroke="#f4fffd" strokeWidth="10"/>
 <path d="M-284 -259L-254 214M265 -251L255 -82M-208 316Q-24 368 173 324" fill="none" stroke="#fff" strokeWidth="17" strokeLinecap="round" opacity=".6"/>
 {label&&<text x="0" y="-261" fontSize="44" fontWeight="bold" fontFamily="Arial" textAnchor="middle" fill="#fff" stroke="#113856" strokeWidth="9" paintOrder="stroke">{label}</text>}
 </g>
}

