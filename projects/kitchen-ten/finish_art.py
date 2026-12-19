from pathlib import Path
p=Path('video-engine/src/projects/kitchen-ten/Art.tsx')
s=p.read_text(encoding='utf-8-sig')
s=s.replace('Stage,Kitchen,Signal','Stage,Kitchen,Signal,Actor').replace(' if(b===5)return <g transform="translate(-500 -905)"',''' if(b===2&&u<.53)return <g transform="translate(-497 -789)"><Actor t={u*96} prop={cut=><g transform={tr(67,22,.41,26)}><clipPath id="chew"><rect x="-345" y="-242" width={681-222*cut} height="484"/></clipPath><g clipPath="url(#chew)"><Leaf/></g></g>}/></g>;
 if(b===5)return <g transform="translate(-500 -905)"''').replace("b===5?1:0;","b>=5?1:0;").replace('b===5?m(u,.12+(i-1)*.5,.32+(i-1)*.5):0','b===5?m(u,.12+(i-1)*.5,.32+(i-1)*.5):b===6?1:0')
s=s.replace("label(b===0&&u<.5?'Plain water':'Salt water',-481)","<g transform='translate(0 0)'>{label(b===0&&u<.5?'Plain water':'Salt water',-263)}</g>").replace('84-254*m','84-196*m').replace('105-256*m','105-211*m').replace('213,-','213,-')
s=s.replace('-122-42*m(u,0,.33)','(b===6?51:-80)-(b===6?165:34)*m(u,0,.43)').replace('163 0','163 0').replace('0,b===0?-91+95*m(u,0,.68):4','0,b===0?-91+95*m(u,0,.68):4').replace('x="-326" y="-573" width="317" height="145" rx="72" fill="url(#white)"','x="-758" y="-448" width="737" height="129" rx="63" fill="url(#white)"').replace('b===2?-25:-270','b===2?-25:-270')
s=s.replace('const net=b===2','''if(b===1)return <>{[-1,1].map(j=><g key={j} transform={tr(204*j,16+14*sin(f*.08+j),.86)}>{j===1?<><rect x="-175" y="-161" width="350" height="347" fill="url(#sugar)" rx="31"/><ellipse rx="173" ry="62" cy="-159" fill="#3b1d34"/><ellipse rx="128" ry="45" cy={-165-94*u} fill="none" stroke="#ffe158" strokeWidth="54"/></>:<><ellipse rx="163" ry="215" fill="url(#gold)"/>{N(7).map(i=><path key={i} d={'M-126 '+(-136+i*44)+'l63 31 63 -31 63 31 63 -31'} stroke="#934e16" opacity=".64" strokeWidth="11" fill="none"/>)}{N(5).map(i=><path key={i} transform={tr(0,-180,1,32*i-64)} d="M0 0Q-94 -87 0 -231Q67 -119 0 0" fill="url(#jade)"/>)}</>}{label(j===1?'Canned':'Fresh',315)}</g>)}</>;
 const net=b===2''')
s=s.replace('b===4?154*m','b===4?154*m').replace('rotate(0)','rotate(0)')
p.write_text(s,encoding='utf8')

