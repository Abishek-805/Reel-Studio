import {move} from '../../components/filmMotion';
const fruit="M0 -270C-155 -371 -368 -252 -336 -20S-183 349 -64 300Q0 277 67 301C201 341 318 151 339 -29S201 -381 0 -270Z";
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const {sin,cos}=Math;
export function Apple({t}:{t:number}){
 const cut=move(t,2,19),brown=move(t,24,72);
 return <g>
 <defs>
 {['#fe5a37','#fffad4','#247f72','#994935'].map((c,i)=><radialGradient id={'ap'+i} key={i} cx=".36" cy=".29" r=".81"><stop stopColor={c}/><stop offset="1" stopColor={['#850b30','#edc070','#091b32','#572137'][i]}/></radialGradient>)}
 <clipPath id="flesh"><path d={fruit} transform="scale(.93)"/></clipPath></defs>
 <rect width="1080" height="1920" fill="url(#ap2)"/>
 {seq(18).map(i=><circle key={i} cx={530+520*sin(i*34)} cy={530+465*cos(i)} r={20+i*4} fill="#fff9ab" opacity=".07"/>)}
 <path d="M0 996H1080V1920H0Z" fill="url(#ap3)"/>
 {seq(23).map(i=><path key={i} d={`M0 ${1000+i*24}q288 ${30*sin(i)} 568 0t520 0`} fill="none" stroke="#fbc68c" strokeWidth="4" opacity=".22"/>)}
 <ellipse cx="501" cy="1110" rx="379" ry="54" fill="#250e26" opacity=".66"/>
 <g transform={`translate(490 795) rotate(${-8*cut})`}>
 <path d="M0 -246Q-18 -351 59 -418" stroke="#673821" strokeWidth="33" fill="none"/>
 <path d="M9 -334Q-74 -486 -254 -411Q-174 -272 9 -334" fill="#a1ca4d"/><path d="M7 -333L-202 -399" stroke="#518333" strokeWidth="7"/>
 <path d={fruit} fill="url(#ap0)" stroke="#ff8b59" strokeWidth="6"/>
 <g clipPath="url(#flesh)">
 <path d={fruit} fill="url(#ap1)"/>
 {seq(95).map(i=><ellipse key={i} cx={290*sin(i*79)} cy={268*cos(i*41)} rx={brown*(36+i%8*6)} ry={brown*(26+i%6*9)} fill="#a04c0f" opacity={brown*.23}/>)}
 {seq(300).map(i=><circle key={i} cx={305*sin(i*42)} cy={296*cos(i*47)} r={2+i%4} fill="#a85e15" opacity={.08+.33*brown}/>)}
 <path d="M0 -256Q-5 -86 -75 -22Q-104 54 -5 110L0 286L12 102Q112 37 69 -19Q5 -100 0 -256" fill="#bd782c" opacity=".33"/>
 {[-1,1].map(j=><path key={j} transform={`scale(${j} 1)`} d="M28 -33C93 31 37 86 23 37Q15 15 28 -33" fill="#542c21"/>)}
 <g transform={`translate(${cut*737} ${cut*180})`}><path d={fruit} fill="url(#ap0)"/><path d="M-255 -64Q-252 -181 -161 -211" stroke="white" opacity=".55" strokeLinecap="round" strokeWidth="39" fill="none"/></g>
 </g></g></g>
}
