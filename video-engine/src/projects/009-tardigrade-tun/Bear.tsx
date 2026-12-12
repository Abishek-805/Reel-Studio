const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export const Pigments=()=> <defs>
{[['skin','#fff6a3','#ffcb59','#db8426','#a54a1e','#633025','#de923a'],['gold','#fff3bb','#ffd960','#eb9c32','#ac5422','#7c361d','#eebb60'],['limb','#fae89e','#ffcb59','#ee9628','#b2551b','#73311e','#d99835'],['ridge','#d6dc4f','#689b29','#358342','#196445','#134335','#102d30']].map(([id,...c])=><linearGradient id={id} key={id} x1="0" x2={id==='limb'?'96%':'8%'} y1="0" y2={id==='limb'?'30%':'100%'}>{c.map((v,i)=><stop key={i} offset={i/5} stopColor={v}/>)}</linearGradient>)}
<radialGradient id="dew" cx=".39" cy=".33" r=".72"><stop stopColor="#beffff" stopOpacity=".05"/><stop offset=".6" stopColor="#58b1b9" stopOpacity=".25"/><stop offset=".83" stopColor="#164c55" stopOpacity=".7"/><stop offset="1" stopColor="#aeffff"/></radialGradient>
<radialGradient id="glow"><stop stopColor="#ffffbc" stopOpacity=".78"/><stop offset="1" stopColor="#fff095" stopOpacity="0"/></radialGradient>
<pattern id="granules" patternUnits="userSpaceOnUse" width="79" height="69">{seq(49).map(i=><ellipse key={i} cx={(i*i*4.684)%79} cy={(i*23.63)%69} rx={1+i%4*.56} ry={.75+i%3*.62} fill={i%3?'#fff8bd':'#763417'} opacity={.09+i%4*.038}/>)}</pattern>
</defs>;
type State={f:number;pack:number;tuck:number;fiber:number;fail?:number;reach?:number;stride?:number};
const leg=(i:number,far:boolean,s:State)=>{
 const rear=i===0, phase=s.f*.143+i*2.42+(far?Math.PI:0),move=(s.stride??0)*(1-s.tuck),leading=!far&&i===3;
 const lift=move*Math.max(0,Math.sin(phase)),t=clamp(s.tuck+(far?.045:0)-(leading?s.reach??0:0));
 const x=[-204,-76,64,193][i]+(far?43:0),angle=(rear?32:-13)+(rear?28:-38)*t+Math.cos(phase)*19*move-(leading?32*(s.reach??0):0);
 return <g key={i} transform={'translate('+x+' '+(57+(rear?23:0)-t*36-18*lift)+') rotate('+angle+') scale('+(far?.8:1)+' '+((1-.91*t)*(far?.99:1))+')'} opacity={1-clamp((t-.73)*4)}>
 <path d="M-39 -5C-40 21 -33 37 -31 47Q-36 63 -23 71Q-24 99 -9 108Q18 116 23 95Q36 80 28 61Q43 53 36 32L38 2" fill={far?'#884223':'url(#limb)'} stroke="#65331f" strokeWidth="3"/>
 <path d="M-32 41Q-6 56 27 45M-25 67Q-12 79 16 73M-16 88Q-8 96 11 92" fill="none" stroke="#813b1a" strokeWidth="4" opacity=".58"/>
 <path d="M-28 16L-20 37M-19 52L-16 63" stroke="#fff7bb" strokeWidth="5" opacity={far?.14:.68} strokeLinecap="round"/>
 {[-12,8].map(j=><g key={j} transform={'translate('+j+' 101) scale('+(rear?-1:1)+' 1)'}><path d="M-5 -3 Q-13 11 -8 26 Q-5 13 2 9 Q10 18 5 28 Q21 17 8 -2Z" fill="#ffefb7" stroke="#5f3820" strokeWidth="2.5"/></g>)}
 </g>
};
const outline="M-274 55 Q-316 -39 -249 -82 Q-217 -110 -164 -99 Q-113 -138 -47 -116 Q26 -138 89 -108 Q156 -123 197 -91 Q250 -93 277 -42 Q302 -30 300 9 Q299 43 260 54 Q240 88 184 83 Q141 109 80 89 Q8 116 -56 91 Q-124 113 -178 88 Q-251 101 -274 55Z";
export const Bear=(s:State)=>{
 const {f,pack:p,tuck,fiber,fail=0}=s;
 const breath=Math.sin(f*.11)*(1-p)*(1-fail);
 const sy=1-.36*p-.7*fail+.015*breath;
 return <g transform={'translate(0 '+(77*tuck+34*p+122*fail+19+(s.reach??0)*17)+' ) scale('+(1-.55*p+.09*fail)+' '+sy+')'}>
 {seq(4).map(i=>leg(i,true,s))}
 <path d={outline} fill="url(#skin)" stroke="#652d19" strokeWidth="5"/>
 {seq(4).map(i=><g key={i} transform={'translate('+(-214+126*i)+' '+[0,-15,-15,-4][i]+')'}>
 <path d="M-57 40 Q-99 -59 -33 -87Q15 -112 65 -80 Q39 -31 52 26Q73 76 31 88 Q-38 110 -57 40" fill="url(#gold)" opacity=".79"/>
 <path d="M-46 -65Q-23 -98 32 -88Q-12 -81 -46 -49Z" fill="#fffcc1" opacity=".86"/>
 <path d="M61 -79 Q19 -29 53 45Q35 -18 66 -37 Q56 -2 69 29 Q61 -29 81 -59Z" fill="#883710" opacity={.32+.43*p}/>
 <path d="M55 -62Q36 -23 54 26 M-47 3Q-38 55 6 60" fill="none" stroke="#fff89c" strokeWidth="4" opacity=".38"/>
 {seq(3).map(k=><path key={k} d={'M'+(-49+k*14)+' -70 q-22 65 8 127'} fill="none" stroke="#833b1f" strokeWidth={5+k} opacity={p*.46}/>)}
 </g>)}
 <path d={outline} fill="url(#granules)"/>
 <path d="M-253 -72Q-214 -107 -165 -96Q-89 -129 -46 -111Q33 -133 86 -105Q162 -117 197 -86" stroke="#fff9ba" strokeWidth="6" opacity=".8" fill="none"/>
 <g transform={'translate('+(223-28*p)+' '+(breath*4)+') rotate('+(breath*4+15*p)+')'}>
 <path d="M-22 -80Q46 -80 52 -33C99 -7 74 56 38 52Q3 79 -34 68Q-63 2 -22 -80Z" fill="url(#gold)"/>
 <path d="M-22 -80Q46 -80 52 -33M-28 68Q-55 19 -27 -31" fill="none" stroke="#fff6af" strokeWidth="4"/>
 <g opacity={1-p}><ellipse cx="64" cy="9" rx="17" ry="27" fill="#cf7627" stroke="#ffe697" strokeWidth="5"/><ellipse cx="69" cy="10" rx="8" ry="16" fill="#491f19"/>
 {seq(7).map(i=><path key={i} d={'M'+(42-Math.sin(i*.51)*10)+' '+(-16+i*8)+'l12 4'} stroke="#9b4913" strokeWidth="3"/>)}
 <ellipse cx="-6" cy="-32" rx="9" ry="10" fill="#421e16"/><circle cx="-9" cy="-35" r="3" fill="#fff5b7"/></g></g>
 {seq(4).map(i=>leg(i,false,s))}
 {fiber>0?<g opacity={fiber}>
 <path d={outline} fill="#371c29" opacity=".71"/>
 {[-1,1].map(sign=><g key={sign} transform={'scale(1 '+sign+')'}>{seq(4).map(i=><g key={i} transform={'translate('+(-239+i*120)+' 0)'}>
 <path d="M0 45Q61 66 120 38Q62 24 0 45" fill="#ff7955" stroke="#ffc78a" strokeWidth="3"/>
 <path d="M0 44Q63 49 120 38M0 45L60 0L120 38" stroke="#ffae74" fill="none" strokeWidth="5"/>
 <circle cy="44" r="7" fill="#ffedb7"/>
 </g>)}</g>)}
 <path d="M-253 -8Q-127 -23 1 -8T246 -8" fill="none" stroke="#ffd191" strokeWidth="10"/>
 </g>:null}
 </g>
};
