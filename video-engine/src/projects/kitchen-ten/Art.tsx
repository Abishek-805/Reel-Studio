import {Stage,Kitchen,Signal,Actor} from '../../components/Illustration';
import {move as m} from '../../components/filmMotion';
const {sin,cos,PI}=Math;
const N=(n:number)=>Array.from({length:n},(_,i)=>i);
const tr=(x:number,y:number,s=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+s+')';
const paint=(id:string)=>'url(#'+id+')';
const colors={jade:['#e2f779','#79ca45','#198653','#064d40'],berry:['#fff099','#ff7854','#da244d','#680e42'],gold:['#ffffbf','#ffd352','#ef891b','#973719'],white:['#fffce8','#fbe6b4','#d59a63','#925240'],ink:['#103450','#247886','#19415a','#081832'],vine:['#8b525b','#522644','#281636','#180d23'],pool:['#a1fffb','#38b8da','#137bab','#113966'],sugar:['#fefcff','#c5e7fa','#8499cc','#334a86'],copper:['#ffe2a0','#dc8249','#892d4b','#331a36']};
const defs=<defs>{Object.entries(colors).map(([id,c])=><radialGradient key={id} id={id} cx=".32" cy=".22" r=".86">{c.map((v,j)=><stop key={j} offset={j/3} stopColor={v}/>)}</radialGradient>)}
<linearGradient id="tenGlass">{['#60d5ec','#ffffff','#54b0ce','#09466b','#a3e9f5'].map((c,i)=><stop key={i} offset={i/4} stopColor={c} stopOpacity={i===1?.28:.16}/>)}</linearGradient>
<clipPath id="jar"><path d="M-333 -390H333L284 290Q280 345 0 345T-284 290Z"/></clipPath></defs>
const label=(s:string,y=-388)=><text textAnchor="middle" fontFamily="Arial" fontSize="50" fontWeight="bold" fill="#fff6d8" stroke="#102335" strokeWidth="9" paintOrder="stroke" y={y}>{s}</text>
const shadow=<ellipse cy="366" rx="374" ry="42" fill="#081327" opacity=".47"/>
const dot=(x:number,y:number,r:number,c='gold',k=0)=><circle key={k} cx={x} cy={y} r={r} fill={paint(c)}/>
function Bubble({x,y,r}:{x:number;y:number;r:number}){return <g transform={tr(x,y,r/50)}><circle r="49" fill="url(#tenGlass)" stroke="#c9fcff" strokeWidth="4"/><path d="M-32 -16Q-25 -35 -5 -36" fill="none" stroke="white" strokeWidth="9" strokeLinecap="round"/><circle cx="29" cy="20" r="6" fill="white"/></g>}
function Cup({children,red=false}:{children:React.ReactNode;red?:boolean}){return <>{shadow}<g clipPath="url(#jar)"><rect x="-350" y="-224" width="700" height="575" fill={paint(red?'berry':'pool')} opacity=".82"/><ellipse cy="-224" rx="322" ry="42" fill={red?'#ff7153':'#b1ffff'} opacity=".75"/>{children}</g><path d="M-333 -390L-284 287Q-280 364 0 364T284 287L333 -390Z" fill="url(#tenGlass)" stroke="#a0e4f8" strokeWidth="8"/><ellipse cy="-390" rx="333" ry="44" fill="url(#tenGlass)" stroke="#c4f2ff" strokeWidth="9"/><path d="M-283 -304L-246 230M269 -291L252 -93" stroke="white" strokeOpacity=".48" strokeWidth="21" strokeLinecap="round"/></>}
type T={b:number;u:number;f:number};
function Leaf({cut=0}:{cut?:number}){
return <g transform="rotate(-28)"><path d="M-342 16Q-279 2 -202 9" stroke="#72b345" strokeWidth="28" fill="none"/>
{[-1,1].map(j=><g key={j} transform={'scale(1 '+j+')'}><path d={'M-255 0 '+N(21).map(i=>'L'+(-246+i*26)+' '+(Math.sin(i*.157)*180)+'l-7 -16').join(' ')+'L317 0Z'} fill="url(#jade)" stroke="#225537" strokeWidth="4"/>{N(8).map(i=><path key={i} d={'M'+(-226+56*i)+' 0 q64 23 95 '+(138*sin(.42+i*.32))} fill="none" stroke="#d2f57d" strokeWidth="6" opacity=".63"/>)}</g>)}<path d="M-258 0H282" stroke="#d9fe95" strokeWidth="9"/><circle cx="278" r={91*cut} fill="#123751"/></g>}
function Mint({b,u,f}:T){
 const a=m(u,.12,.76);
 if(b===2&&u<.53)return <g transform="translate(-497 -789)"><Actor t={u*96} prop={cut=><g transform={tr(67,22,.41,26)}><clipPath id="chew"><rect x="-345" y="-242" width={681-222*cut} height="484"/></clipPath><g clipPath="url(#chew)"><Leaf/></g></g>}/></g>;
 if(b===5)return <g transform="translate(-500 -905)"><Signal t={u*129}/></g>;
 if(b===3||b===4)return <><g transform={tr(0,0,1+.09*u)}>{N(21).map(i=><g key={i} transform={tr((i-10)*52,25*cos(i))}><path d="M0 -80V80" stroke="#bf5960" strokeWidth="26"/>{dot(0,80,27,'copper')}{dot(0,-80,27,'copper')}</g>)}
 {[-1,1].map(j=><g key={j} transform={'scale('+j+' 1) translate('+55*a+' 0)'}><path d="M0 -40C96 -152 -80 -290 126 -208S112 -46 176 105Q186 236 58 223L0 40Z" fill="url(#pool)" stroke="#86fbeb" strokeWidth="9"/><path d="M89 -154Q53 -60 102 155" fill="none" stroke="#caf8ff" strokeWidth="21"/></g>)}
 {N(6).map(i=>dot(19*sin(i),-262+30*i+480*a,16,'sugar',i))}
 {b===4?<g transform={tr(-322+171*a,-329+183*a,.24,84*a)}><Leaf/></g>:null}</g>{label(b===3?'Cooling':'Menthol')}</>;
 return <>{b===1?<><path d="M-263 8H263L198 321Q0 373 -198 321Z" fill="url(#copper)"/>{N(5).map(i=><g key={i} transform={tr(-213+i*104,-90+55*cos(i),.63,i*51+5*sin(.04*f))}><Leaf/></g>)}</>:<g transform={tr(0,15*sin(f*.06),1.16+.08*a,9*sin(f*.033))}><Leaf cut={0}/>{b===2?N(16).map(i=>dot(124+169*sin(i*37)*a,-76-247*a*cos(i*19),13*a,'jade',i)):<path d={'M-237 127L'+(-237+457*a)+' '+(127-240*a)} stroke="#bdffff" strokeWidth="10" opacity={sin(PI*u)}/>}</g>}</>
}
function Candy({b,u,f}:T){
 const pop=b===0?m(u,.37,.52):b===4?m(u,.35,.55):b>=5?1:0;
 const peel=b===1?m(u,0,.65):b>1?1:0;
 return <>{(b===0||b===6)&&<path d="M-600 270Q-32 -154 600 274V916H-600" fill="url(#berry)" stroke="#ff9187" strokeWidth="17"/>}
 <g transform={tr(0,(b===0||b===6?-94:0)-80*sin(pop*PI),b===0?.84:b===6?.68:1+.08*u,6*sin(f*.05)+16*pop)}>
 <path d="M-290 -133L-104 -278 183 -224 317 -32 193 229 -89 265 -306 76Z" fill="url(#berry)" stroke="#ffbb91" strokeWidth="12"/>
 <path d="M-290 -133L-104 -278 183 -224 95 -123 -169 -67Z" fill="#ffc697" opacity=".7"/>
 <path d="M-306 76L-169 -67 95 -123 317 -32 193 229 -89 265Z" fill="#ab1040" opacity=".5"/>
 <path d="M-254 -142L-93 -241 102 -206" fill="none" stroke="#fff8d5" strokeWidth="15"/>
 {N(3).map(i=>{const v=i===0?pop:b===5?m(u,.12+(i-1)*.5,.32+(i-1)*.5):b===6?1:0;
 return <g key={i} transform={tr([-111,110,10][i],[-64,-27,101][i])} opacity={.28+.72*peel}>
 <Bubble x={0} y={0} r={(1-v)*[93,54,69][i]}/>
 {N(10).map(j=>dot((38+306*v)*sin(j*25+f*.039),(38+306*v)*cos(j*25+f*.039),9*(1-v),'white',j))}</g>})}
 {b===3?<path d={'M-304 -133L-104 -278 183 -224 317 -32 193 229 -89 265 -306 76Z'} pathLength="1" strokeDasharray={u+' 1'} stroke="#a8f7ff" strokeWidth={12+52*u} fill="none"/>:null}
 {pop>0&&<path d="M-116 -56L-187 -95 -179 -148 -251 -190" stroke="#fff3c0" strokeWidth={pop*14} fill="none"/>}
 </g>{b===2&&label('Carbon dioxide')}</>
}
function Raisin({b,u,f}:T){
 const size=b===1||b===2||b===3?2.38:1;
 const charge=[m(u,.35,.7),.17,.15+.85*u,1,1,1-m(u,.08,.48),m(u,.02,.48)][b];
 const y=[-269+541*m(u,0,.41)-205*m(u,.64,1),0,0,0,236-467*m(u,0,1),-221+477*m(u,.35,.98),255-488*m(u,.42,1)][b];
 return <Cup>{N(19).map(i=><Bubble key={i} x={250*sin(i*53)} y={305-(i*159+f*2.8)%503} r={5+i%8}/>)}
 <g transform={tr(0,y,size,18*sin(.041*f))}><path d="M-94 -32C-125 -107 31 -97 76 -56S103 72 49 79S-82 86 -94 -32Z" fill="url(#vine)" stroke="#39112a" strokeWidth="6"/>
 {N(8).map(i=><path key={i} transform={tr(-71+i*19,7*cos(i))} d="M0 -53q-18 32 1 48T-1 57" stroke={i%2?'#854950':'#38162e'} strokeWidth="9" strokeLinecap="round" fill="none"/>)}
 <path d="M-77 -39Q-50 -80 -17 -59" stroke="#da9068" fill="none" strokeWidth="7"/>
 {N(12).map(i=><Bubble key={i} x={98*sin(i*.524)} y={84*cos(i*.524)} r={charge*(17+6*sin(i*37))}/>)}
 {b===3&&<ellipse rx="122" ry="108" strokeDasharray="12 7" stroke="#ffe799" strokeWidth="3" fill="none" opacity={m(u,.04,.52)}/>}</g></Cup>
}
function Egg({b,u,f}:T){
 const egg=<><path d="M-135 34C-135 -51 -73 -185 0 -185S135 -51 135 34A135 135 0 1 1 -135 34" fill="url(#white)" stroke="#ffcd87" strokeWidth="5"/>
 {N(26).map(i=><ellipse key={i} cx={86*sin(345*i)} cy={117*cos(i*23)} rx={2+i%6} ry={4+i%5} fill="#a95b39" opacity=".64"/>)}</>
 if(b===3)return <g transform={tr(0,23,.52,10*m(u,.1,.8))}><path d="M-780 284H780" stroke="#e9c88a" strokeWidth="34"/>{[-1,1].map(j=><g key={j} transform={tr(j*404,-79,1,-10*m(u,.1,.8))}><Cup>{j>0&&N(36).map(i=>dot(223*sin(i*7),235*cos(i*5)+46,7,'white',i))}</Cup>{label(j>0?'Salt water':'Plain water',-493)}</g>)}<path d="M0 285l-125 298h250Z" fill="url(#gold)"/></g>
 const y=[u<.5?-155+302*m(u,0,.45):105-211*m(u,.5,1),0,0,0,-302+404*m(u,.05,.85),72,84-196*m(u,.05,.72)+11*sin(17*u)][b];
 return <><Cup>{b===2?N(110).map(i=><rect key={i} width="13" height="14" fill="#fff" transform={tr(204*sin(i)*u,-401+702*((u*2+i*.341)%1),1,8*f)} opacity={1-u}/>):<g transform={tr(0,y,1,9*sin(.038*f))}>{egg}</g>}</Cup>
 {b===5&&<g transform={tr(185,200)}><path d={'M0 0v-'+(168+167*u)+'l-32 47m32 -47l32 47'} fill="none" stroke="#ffd049" strokeWidth="18"/></g>}
 {(b===0||b===2)&&<g transform='translate(0 0)'>{label(b===0&&u<.5?'Plain water':'Salt water',-263)}</g>}</>
}
function Ice({b,u,f}:T){
 if(b>=2&&b<=4){const v=b===2?0:b===3?m(u,.08,.92):1;
 return <>{N(6).map(i=>{const a=PI*i/3,x=244*sin(a),y=244*cos(a);return <g key={i} transform={tr(x*(.62+.38*v)+52*(1-v)*cos(f*.049+i),y*(.62+.38*v)+41*(1-v)*sin(f*.052+i),1,i*60+f*.5)}>{dot(-41,43,26,'sugar')}{dot(41,43,26,'sugar')}{dot(0,0,52,'pool')}</g>})}<circle r={239+91*v} fill="none" stroke="#b3faff" strokeWidth="7" strokeDasharray="12 12"/>{label(b===2?'Liquid water':b===3?'Freezing':'More space',-424)}</>}
 const y=b===0?-173+242*m(u,0,.56)-202*m(u,.76,1):b===5?51:(b===6?51:-80)-(b===6?165:34)*m(u,0,.43)+12*sin(.081*f)
 return <Cup><g transform={tr(0,y,1,12*sin(f*.036))}><rect x="-158" y="-136" width="316" height="307" rx="39" fill="url(#sugar)" stroke="#c0ffff" strokeWidth="10"/><path d="M-151 -91L-81 -34 104 -42 155 -109M-81 -34L-97 153" stroke="#eefeff" strokeWidth="13" fill="none"/><path d="M-61 18L56 -20 -25 121Z" fill="#eeffff" opacity=".53"/>{N(14).map(i=><Bubble key={i} x={78*sin(i*31)} y={51+55*cos(i*35)} r={4+i%6}/>)}</g>
 {b===0&&<rect x="-76" y={y-731-445*m(u,.57,.79)} width="152" height="600" rx="75" fill="url(#white)"/>}<path d="M-322 -224Q0 -176 322 -224V362H-322" fill="#138fc2" opacity=".3"/></Cup>
}
function Tea({b,u,f}:T){
 const wiped=b===1?m(u,.06,.97):0,grow=b===2?m(u,0,.85):1;
 if(b>=3&&b<6)return <><path d="M-680 -850H-124V1240H-680" fill="url(#berry)"/><rect x="-124" y="-860" width="64" height="2240" fill="url(#tenGlass)" stroke="#a6eeff" strokeWidth="6"/>
 {N(27).map(i=>{const v=b===5?m(u,i*.015,.64+i*.011):0;return dot(9+(1-v)*(184+172*sin(f*.04+i*73)),(1-v)*397*cos(i*31+f*.022),12,'sugar',i)})}
 {b===5&&<Bubble x={14} y={0} r={99*m(u,.4,1)}/>}{label('Water vapour')}</>
 return <><Cup red><g transform={tr(87,-94+9*sin(f*.053),1,f*.13)}>{dot(0,0,136)}{N(9).map(i=><path key={i} d="M0 0V126" stroke="#fff6b6" strokeWidth="8" transform={'rotate('+40*i+')'}/>)}</g></Cup>
 {N(36).map(i=>{const x=232*sin(i*371),y=223*cos(i*731)+57;return x> -270+530*wiped?<Bubble key={i} x={x} y={y} r={grow*(7+i%14)}/>:null})}
 {b===1&&<rect x={-561+838*wiped} y="-291" width="311" height="650" rx="41" fill="url(#sugar)"/>}
 {(b===0||b===6)&&<><Bubble x={-80} y={b===0?-127+147*u:-45+357*m(u,.48,1)} r={b===0?62:55+24*u}/>{b===6&&<Bubble x={-83} y={-192+150*m(u,0,.41)} r={38*(1-m(u,.3,.47))}/>}</>}</>
}
function Paper({b,u,f}:T){
 const micro=b>=2&&b<=4,h=b===0?0:b===1?u*.35:b===5?.82:.84+.13*u;
 if(micro)return <>{N(9).map(i=><g key={i} transform={tr(i*107-433,0)}>{N(5).map(j=><path key={j} d={'M'+(j*8)+' -890q'+64*sin(i)+' 366 0 721t0 792'} stroke={j%2?'#edcfa0':'#fff9cf'} fill="none" strokeWidth="13"/>)}</g>)}
 {N(8).map(i=>{const y=339-669*(b===2?0:b===3?.32*u:.32+.68*u)+52*sin(i*43+f*.04);return <g key={i} transform={tr(i*107-364,y)}><path d="M-39 0Q0 46 39 0V800H-39Z" fill="#3dcfed" opacity=".8"/>{N(9).map(j=>dot(15*sin(j+f*.05),53+j*48,16,'pool',j))}</g>})}</>
 return <><g transform={tr(0,321,.89)}><Cup><g/></Cup></g><g transform={tr(0,b===0?-91+95*m(u,0,.68):4)}><rect x="-202" y="-495" width="404" height="704" fill="#fffde6" rx="13"/>
 {N(40).map(i=><rect key={i} x={-201+i*10} y={205-h*618+16*sin(i*7)*h} width="11" height={Math.max(0,h*(618-16*sin(i*7)))} fill="#22b4d9"/>)}
 {N(6).map(i=>N(3).map(j=><path key={i*3+j} transform={tr(j*121-121,i*114-420)} d="M-49 0L0 -49 49 0 0 49Z" fill="none" stroke="#957b63" opacity=".25" strokeWidth="5"/>))}
 <rect x="-758" y="-448" width="737" height="129" rx="63" fill="url(#white)"/></g></>
}
function Pepper({b,u,f}:T){
 const contact=b===0?m(u,.17,.6):b===1?1-m(u,0,.36):b===2?0:b<5?.28*m(u,0,.9):m(u,.07,.88)
 return <g transform={tr(0,0,b===2?1.53:1)}>{dot(0,0,426,'white')}{dot(0,0,368,'pool')}
 <circle r={35+302*contact} fill="#ffd65c" opacity={b>=3?.18:.04} stroke="#f1ffff" strokeWidth="7"/>
 {N(128).map(i=>{const a=i*2.4+.012*sin(f*.04+i),r=301*Math.sqrt((i+.5)/128),d=r+contact*(338-r-22*sin(i*61));return <path key={i} transform={tr(d*cos(a),d*sin(a),.55+(i%5)*.18,i*47+61*contact)} d="M-7 -10L9 -8 11 5 -2 11 -10 4Z" fill="#341e22" stroke="#916143" strokeWidth="3"/>})}
 {b<4&&<g transform={tr(0,b===2?-25:-270+270*m(u,0,.22)-290*m(u,.51,.96),1,-28)}><rect x="-68" y="-735" width="136" height="770" fill="url(#white)" rx="67"/>{b!==1&&dot(0,10,30,'gold')}</g>}
 {b>=3&&b<=5&&[-1,1].map(j=><path key={j} transform={'scale('+j+' 1)'} d={'M10 0H'+(j===1?258:92)+'l-29 -26m29 26l-29 26'} stroke="#fff7c7" strokeWidth="13" fill="none"/>)}</g>
}
function Mayo({b,u,f}:T){
 const a=m(u,.12,.91)
 if(b>=3&&b<=5)return <>{b===3?N(7).map(i=><g key={i} transform={tr(64*sin(i+f*.05)*a,-396+i*126)}><ellipse rx={32+22*a} ry={99-45*a} fill="url(#gold)"/></g>):[-1,1].map(j=><g key={j} transform={tr(j*(211-(b===5?49*sin(PI*u):0)),25*sin(.05*f+j))}>{dot(0,0,147)}
 {N(30).map(i=><g key={i} opacity={b===4?m(u,i*.021,i*.021+.32):1} transform={tr(0,0,1,12*i+f*.1)}><path d="M-5 -151V-116M5 -151V-115" stroke="#9c5227" strokeWidth="6"/>{dot(0,-158,12,'pool')}</g>)}</g>)}{b===4&&label('Lecithin')}</>
 if(b===0&&u<.52)return <Cup><rect x="-325" y="-225" width="650" height={167*m(u,0,.48)} fill="url(#gold)"/>{N(23).map(i=>dot(235*sin(i*24),210*cos(i)-222*m(u,0,.5),13,'gold',i))}</Cup>
 const y=b===6?-260*a:0
 return <>{shadow}<path d="M-427 -35Q-342 385 0 346Q342 385 427 -35" fill="url(#pool)"/><ellipse cy="-35" rx="425" ry="116" fill="url(#sugar)"/><ellipse cy="-28" rx="386" ry="91" fill={paint(b===1?'gold':'white')}/>
 {b===1&&dot(-83,20,88)}
 {b===2&&<path d="M-200 -690Q-204 -200 -40 4" stroke="#ffb415" fill="none" strokeWidth={19+5*sin(f)}/>}
 <g transform={tr(116*sin(f*.166)*(b===6?.13:1),y,1,21+12*sin(f*.166))}><rect x="-42" y="-860" width="84" height="590" rx="37" fill="url(#copper)"/>
 {N(5).map(i=><ellipse key={i} cy="-124" rx={30+i*24} ry="164" stroke="#dffbfc" fill="none" strokeWidth="9" transform={'rotate('+8*sin(i+f*.2)+')'}/>)}</g>
 {(b===6||b===0)&&<path d={'M-194 0Q-88 -56 0 '+(y-81)+'Q53 -61 205 0'} fill="url(#white)"/>}</>
}
function Jelly({b,u,f}:T){
 if(b===1)return <>{[-1,1].map(j=><g key={j} transform={tr(204*j,16+14*sin(f*.08+j),.86)}>{j===1?<><rect x="-175" y="-161" width="350" height="347" fill="url(#sugar)" rx="31"/><ellipse rx="173" ry="62" cy="-159" fill="#3b1d34"/><ellipse rx="128" ry="45" cy={-165-94*u} fill="none" stroke="#ffe158" strokeWidth="54"/></>:<><ellipse rx="163" ry="215" fill="url(#gold)"/>{N(7).map(i=><path key={i} d={'M-126 '+(-136+i*44)+'l63 31 63 -31 63 31 63 -31'} stroke="#934e16" opacity=".64" strokeWidth="11" fill="none"/>)}{N(5).map(i=><path key={i} transform={tr(0,-180,1,32*i-64)} d="M0 0Q-94 -87 0 -231Q67 -119 0 0" fill="url(#jade)"/>)}</>}{label(j===1?'Canned':'Fresh',315)}</g>)}</>;
 const net=b===2||b===4||b===5
 if(net)return <>{N(29).map(i=><Bubble key={i} x={377*sin(i*3.7+f*.006)} y={322*cos(i*1.2+f*.012)} r={12+i%11}/>)}
 {N(5).map(i=> <g key={i} transform={tr(0,147*i-271,1,i%2?27:-27)}>{[-1,1].map(j=><path key={j} transform={'scale('+j+' 1) translate('+(b===4?154*m(u,.1+i*.11,.53+i*.11):0)+' 0)'} d={'M0 0q84 '+(44*sin(i+f*.05))+' 150 0t199 0'} fill="none" stroke="#f59292" strokeWidth="22" strokeLinecap="round"/>)}</g>)}
 {b!==2&&<path transform={tr(0,-283+563*u,b===5?.84:1,f*2)} d={b===4?'M0 0L59 -25A65 65 0 1 0 59 25Z':'M-75 0Q-27 -99 52 -25T-16 59Z'} fill="url(#gold)"/>}{label(b===2?'Gelatin':b===4?'Bromelain':'After canning')}</>
 if(b===3)return <><g transform={tr(0,-102-137*u,1,8*sin(f*.06))}>{dot(0,0,213)}{dot(0,0,74,'ink')}{N(18).map(i=><path key={i} d="M0 -86V-199" transform={'rotate('+20*i+')'} stroke="#fff490" opacity=".65" strokeWidth="8"/>)}</g>{dot(0,246*u,56*u)}{label('Bromelain',354)}</>
 return <>{[-1,1].map(j=>{const v=j<0?m(u,0,.42):0;return <g key={j} transform={tr(j*220,158)}><ellipse rx="216" ry="78" fill="url(#sugar)"/>
 <g transform={'scale('+(1+.21*v)+' '+(1-.91*v)+') skewX('+(14*sin(23*u)*Math.exp(-3*u))+')'}><path d="M-169 0L-130 -235Q0 -319 130 -235L169 0Q0 81 -169 0" fill="url(#berry)"/>{N(5).map(i=><ellipse key={i} cx={55*i-110} cy="-111" rx="26" ry="126" fill="#ffbc99" opacity=".22"/>)}<ellipse cy="-237" rx="130" ry="49" fill="#ff9877"/><ellipse cy="-238" rx="78" ry="29" fill="none" stroke="#ffe374" strokeWidth="25"/></g>
 <text y="-369" textAnchor="middle" fill="white" fontSize="49" fontFamily="Arial" fontWeight="bold">{j<0?'Fresh':'Canned'}</text></g>})}</>
}
const scenes=[Mint,Candy,Raisin,Egg,Ice,Tea,Paper,Pepper,Mayo,Jelly]
export function Art({index,b,u,f}:T&{index:number}){
 const Scene=scenes[index],home=index===0&&[0,1,2,6].includes(b),z=1+.045*sin(u*PI);
 return <svg width="1080" height="1920"><Stage/>{defs}
 {home?<Kitchen f={f}/>:<><rect width="1080" height="1920" fill={paint('ink')}/>{N(37).map(i=><circle key={i} cx={512+555*sin(i*31)} cy={799+821*cos(i*42)+22*sin(f*.01+i)} r={4+i%8*4} opacity=".064" fill="#fffcc4"/>)}<path d="M0 1119Q500 1071 1080 1119V1920H0" fill="#071e35" opacity=".29"/></>}
 <g transform={tr(497,789,z)}><Scene b={b} u={u} f={f}/></g>
 <defs><linearGradient id="edge" x2="0" y2="1"><stop stopColor="#071726" stopOpacity=".91"/><stop offset=".37" stopColor="#031127" stopOpacity="0"/><stop offset=".62" stopColor="#031127" stopOpacity="0"/><stop offset="1" stopColor="#041125" stopOpacity=".98"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#edge)"/></svg>
}

