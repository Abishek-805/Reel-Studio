const sequence=(n:number)=>Array.from({length:n},(_,i)=>i);
export const Drop=({x,y,r,q=1}:{x:number;y:number;r:number;q?:number})=><g transform={'translate('+x+' '+y+') scale('+r/100+' '+q*r/100+')'}>
<circle r="99" fill="url(#dew)" stroke="#ceffeb" strokeWidth="2"/>
<path d="M-75 -38Q-62 -82 -11 -80Q-52 -61 -59 -35Z" fill="white" opacity=".89"/>
<circle cx="-59" cy="-19" r="6" fill="white"/>
<path d="M8 86Q53 85 78 35Q62 69 8 86" fill="#edffb3"/>
</g>;
export const Leaf=({f}:{f:number})=><g transform={'translate('+(-40+11*Math.cos(f*.018))+' 0)'}>
<path d="M-100 240Q49 -28 575 4Q1033 -4 1260 120L1340 1178L-100 1178Z" fill="url(#ridge)" stroke="#bcf579" strokeWidth="8"/>
<path d="M-86 239Q225 19 576 34T1296 143Q877 -3 541 5Q76 2 -86 239" fill="#cdf885" opacity=".7"/>
{sequence(19).map(i=><g key={i} transform={'translate('+(i*85-164)+' '+(Math.pow(i-8,2)*1.95)+') rotate('+(i-7)*2+')'}>
<path d="M0 60Q54 140 -101 342M4 152Q29 106 65 88M-27 217Q-10 144 -34 97M-47 256Q0 210 30 202" stroke="#bad759" opacity=".35" strokeWidth="4" fill="none"/>
<path d="M5 62Q60 141 -96 344" stroke="#163d35" opacity=".25" strokeWidth="9" fill="none"/>
</g>)}
<path d="M-100 240Q49 -28 575 4Q1033 -4 1260 120L1340 1178L-100 1178Z" fill="url(#granules)" opacity=".55"/>
{sequence(14).map(i=><Drop key={i} x={i*92} y={55+(i*i*73)%153} r={6+(i*5)%16} q={.68}/>)}
</g>;
export const Frond=({x,y,z,r}:{x:number;y:number;z:number;r:number})=><g transform={'translate('+x+' '+y+') rotate('+r+') scale('+z+')'}>
<path d="M0 0Q-20 -186 0 -391" stroke="#87b54a" strokeWidth="9" fill="none"/>
{sequence(16).map(i=><g key={i} transform={'translate(-8 '+(-i*24)+') scale('+(i%2?-1:1)*(1-i*.039)+' '+(1-i*.039)+')'}>
<path d="M0 0 Q3 -97 157 -138Q131 -54 0 0Z" fill="url(#ridge)" stroke="#729f4d" strokeWidth="2"/>
<path d="M0 0 Q39 -65 146 -128" stroke="#92ad5d" fill="none" strokeWidth="3"/>
</g>)}</g>;
