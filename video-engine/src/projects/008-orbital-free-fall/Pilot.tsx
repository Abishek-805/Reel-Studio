import {poseTrack} from '../../components/poseTrack';
const ink='#102238',navy='#284564',suit='url(#fabric)',gold='#ff9627',metal='url(#metal)';
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
export const Paint=()=> <defs>
{[['fabric','#fffde9','#ecf6ff','#a0c3db','#4e779d','#a1edff'],['metal','#3c5062','#a1bdcd','#eef7fa','#5a7894','#203444'],['glass','#032136','#061426','#11466a','#3188ac','#91f5ff'],['amber','#ffe99a','#ffb62e','#f67821','#bf4116','#ffd46b']].map(([id,...c])=><linearGradient key={id} id={id} x2={id==='glass'?'15%':'100%'} y2={id==='glass'?'100%':'10%'}>{c.map((v,i)=><stop key={v} offset={i/4} stopColor={v}/>)}</linearGradient>)}
<radialGradient id="red" cx=".32" cy=".23" r=".83">{['#ffae57','#ff4027','#d01130','#800d2b','#f64730'].map((v,i)=><stop key={v} offset={i/4} stopColor={v}/>)}</radialGradient>
</defs>;
export const Apple=({angle=0})=><g transform={'rotate('+angle+')'} stroke="#590f2b" strokeWidth="2">
<path fill="url(#red)" d="M0 -34 C55 -64 65 -5 31 37 Q21 48 1 41 Q-22 49 -32 34 C-69 -22 -34 -53 0 -34Z"/>
<path d="M-24 -31Q-37 -26 -36 -10Q-26 -22 -17 -25Z" fill="#fff6c2" stroke="none"/>
<path d="M0 -29Q-2 -45 -12 -54" fill="none" stroke="#563621" strokeWidth="5"/>
<path d="M-3 -41Q1 -63 33 -58Q22 -34 -3 -41Z" fill="#95db49" stroke="#244929"/><path d="M0 -41L24 -55" stroke="#3c7a38"/>
</g>;
const limb=(w:number,h:number)=><g>
<rect x={-w} y={-w*.65} width={2*w} height={h+w} rx={w*.87} fill={suit}/>
{seq(4).map(i=><path key={i} transform={'translate(0 '+(h-54+i*15)+')'} d={'M'+(-w)+' 0 q12 13 '+w+' 8 l-22 6 Q'+(-w-9)+' 12 '+(-w)+' 0 M'+w+' -5 l-25 13 25 -3'} fill="#6f91ae" stroke="none"/>)}
<rect x={-w-1} y={h-7} width={w*2+2} height="20" rx="7" fill={metal}/>
<rect x={-w+2} y="11" width={w*2-4} height="14" rx="4" fill="url(#amber)" strokeWidth="1"/>
</g>;
const Leg=({side,t}:{side:number;t:number})=><g transform={'translate('+side*48+' 140) scale('+side+' 1) rotate('+(-21+10*Math.sin(t*1.1+side*2)+side*10)+')'}>
{limb(46,119)}
<g transform={'translate(0 123) rotate('+(25*side+13*Math.cos(t+side))+')'}>
{limb(39,103)}
<rect x="-29" y="-21" width="58" height="48" rx="17" fill={suit}/>
<path fill={suit} d="M-36 106H34L42 131Q94 144 77 171L-35 167Q-45 146 -36 106Z"/>
<path fill={navy} d="M-40 157L81 161 77 178 -38 174Z"/>
<path d="M-24 124L28 126M-23 136L36 139" stroke={navy} strokeWidth="8"/>
</g></g>;
const open=poseTrack([[0,0],[9,-.08],[24,1],[879,1],[909,0],[930,0]]);
const Hand=({k}:{k:number})=><g>
<path fill={suit} d="M-12 -26Q21 -32 55 -16L60 11Q20 34 -12 19Z"/>
{seq(4).map(i=><g key={i} transform={'translate('+(34-i*3)+' '+(-13+i*9)+') rotate('+(-31+i*6+k*29)+')'}>
<rect x="0" y="-8" width={53-i*3} height="16" rx="8" fill={suit} strokeWidth="2"/>
<path d="M21 -6V6M33 -6V5" strokeWidth="1.5"/>
</g>)}
<path d="M6 1Q13 -38 42 -33Q54 -29 41 -18L24 -1" fill={suit} transform={'rotate('+k*27+' 6 0)'}/>
</g>;
export const Pilot=({f}:{f:number})=>{
const t=f/30,k=open(f),wave=Math.sin(t*1.54),bend=f>=190&&f<471?31:k*(15+6*wave),look=k*(6+7*Math.sin(t*1.9));
return <g stroke={ink} strokeWidth="3.4" strokeLinejoin="round">
<rect x="-115" y="-87" width="196" height="222" rx="28" fill={metal}/>
<path d="M-104 -61V80" stroke="#dfffff" strokeWidth="6"/>
<Leg t={t} side={-1}/><Leg t={t} side={1}/>
<g transform={'translate(-85 -17) rotate('+(39+15*wave)+')'}>{limb(39,122)}
<g transform={'translate(0 121) rotate('+(-25+33*Math.cos(t*.96))+')'}>{limb(33,103)}<g transform="translate(0 117) rotate(86)"><Hand k={.55}/></g></g></g>
<path d="M-78 -67Q-120 -34 -85 43L-91 124Q-65 174 0 170Q62 175 93 125L81 39Q123 -34 72 -67Z" fill={suit}/>
<path d="M-86 97Q0 117 87 97L89 124Q0 145 -88 122Z" fill={navy}/>
<rect x="-26" y="107" width="49" height="27" rx="6" fill={metal}/>
<path d="M-52 64C-121 55 -135 140 -80 150" stroke={ink} strokeWidth="19" fill="none"/><path d="M-52 64C-121 55 -135 140 -80 150" stroke="#ebaf4b" strokeWidth="12" strokeDasharray="4 1" fill="none"/>
<rect x="-59" y="-24" width="124" height="101" rx="17" fill={suit}/>
<rect x="-47" y="-12" width="100" height="47" rx="7" fill={navy}/>
{seq(5).map(i=><rect key={i} x={-36+i*16} y="1" width="9" height="22" rx="2" fill={i>2?gold:'#75edf9'} stroke="none"/>)}
{[-30,36].map(x=><circle key={x} cx={x} cy="55" r="10" fill={metal}/>)}
<ellipse cy="-56" rx="92" ry="29" fill={metal}/>
<g transform={'rotate('+look+' 0 -60)'}>
<path fill={suit} d="M-101 -107C-142 -293 88 -310 108 -177Q125 -89 66 -63Q-57 -37 -101 -107Z"/>
<path d="M-81 -196Q-46 -259 36 -238" stroke="white" strokeWidth="9" fill="none"/>
<g transform={'translate('+(15+look*1.3)+' -151)'}>
<path d="M-85 -27C-78 -93 76 -92 87 -31Q110 76 1 74Q-104 73 -85 -27Z" fill={ink} stroke={navy} strokeWidth="7"/>
<path d="M-77 -24C-65 -83 71 -81 80 -26Q97 62 5 66Q-92 63 -77 -24Z" fill="url(#glass)" stroke="url(#amber)" strokeWidth="6"/>
<path d="M-61 33Q8 -6 71 16Q3 6 -54 40" fill="#79eaff" stroke="none"/>
<path d="M-60 -23Q-45 -53 7 -49L-6 -39Q-36 -35 -50 -15Z" fill="#f6ffff" opacity=".85" stroke="none"/>
<path d="M40 -37L62 -29L66 -17L47 -24Z" fill="#ffdb90" stroke="none"/>
</g>
<rect x="-116" y="-178" width="36" height="76" rx="16" fill={metal}/><rect x="-114" y="-161" width="17" height="39" rx="7" fill={gold}/>
</g>
<g transform={'translate(90 -22) rotate('+(-59+bend)+')'}>{limb(42,141)}
<circle r="30" cy="17" fill={navy}/><path fill={gold} d="M-21 27L3 -4L21 28 1 17Z" stroke="none"/>
<g transform={'translate(0 141) rotate('+(-66+4*k*wave)+')'}>{limb(35,122)}
<rect x="-37" y="108" width="74" height="25" rx="6" fill="url(#amber)"/>
<g transform={'translate(0 140) rotate('+(125-bend)+')'}><Hand k={k}/></g></g></g>
</g>};

