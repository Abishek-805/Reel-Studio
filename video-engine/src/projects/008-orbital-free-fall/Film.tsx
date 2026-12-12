import {AbsoluteFill,Audio,Img,staticFile,useCurrentFrame} from 'remotion';
import {poseTrack} from '../../components/poseTrack';
import {Apple,Paint,Pilot} from './Pilot';
import {Stars,Station,World} from './World';
import captions from './captions.json';
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const scale=poseTrack([[0,3.1],[24,2.8],[83,1.77],[120,1.82],[166,1.25],[192,1.28],[830,1.26],[885,1.66],[947,1.85]]);
const center=poseTrack([[0,363],[23,320],[79,166],[145,154],[189,115],[830,100],[898,179],[947,192]]);
const tilt=poseTrack([[0,0],[60,-6],[120,3],[192,18],[830,-18],[906,0],[947,6]]);
const appleY=poseTrack([[0,-89],[12,-89,'linear'],[185,-173],[830,-163],[909,-89],[947,-89]]);
const cabin=(f:number)=>{
const z=scale(f),x=540-z*center(f),y=poseTrack([[0,1020],[80,901],[187,754],[830,749],[906,934],[947,940]])(f);
return <>
<Img src={staticFile('orbit-v1/cabin.png')} style={{position:'absolute',height:1920,width:1350,left:-135,transform:'scale('+(1.04+.13*(z-1))+') translateX('+(-center(f)*.18+36)+'px)'}}/>
<AbsoluteFill style={{background:'linear-gradient(#05152633 30%,#00152c22 55%,#020c20d9 82%)'}}/>
<svg width="1080" height="1920" style={{position:'absolute'}}><Paint/>
<g transform={'translate('+x+' '+y+') scale('+z+') rotate('+tilt(f)+')'}>
<Pilot f={f}/>
<g transform={'translate(374 '+appleY(f)+')'}><Apple angle={f<190?-f*.32:(f-909)*.7}/></g>
<g transform={'translate('+(-205+Math.cos(f*.028)*35)+' '+(-169+f%190*.57)+') rotate('+f*1.1+')'} stroke="#152a41" strokeWidth="3">
<rect x="-7" y="-52" width="14" height="98" rx="5" fill="#ffb631"/><path d="M-6 44L0 63L6 44" fill="#ffe6bc"/><rect x="-8" y="-52" width="16" height="15" fill="#fd6553"/>
</g></g></svg></>};
const Arrow=({x,y,len,angle=0,alpha=1}:{x:number;y:number;len:number;angle?:number;alpha?:number})=><g transform={'translate('+x+' '+y+') rotate('+angle+')'} opacity={alpha}>
<path d={'M0 0V'+len+'m-21 -23l21 23 21 -23'} stroke="#071732" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
<path d={'M0 0V'+len+'m-21 -23l21 23 21 -23'} stroke="#ffca54" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none"/></g>;
const cutaway=(f:number)=>{
const z=poseTrack([[190,1.76],[242,1.85],[281,1.88],[331,1.14],[373,1.21],[421,1.8],[471,1.99]])(f);
const x=457+165*(f-190)/282,y=624+244*((f-190)/282)**1.45;
const pull=(from:number)=>clamp((f-from)/10)*clamp((393-f)/15);
return <><Stars f={f}/><World x={600} y={3400} r={2030+(f-190)*.34} f={f}/>
<svg style={{position:'absolute'}} width="1080" height="1920"><Paint/>
<g transform={'translate('+x+' '+y+') scale('+z+')'}>
<Station cut><g transform="translate(-65 -24) scale(.269) rotate(-12)"><Pilot f={f}/></g>
<g transform={'translate(85 -52) scale(.55)'}><Apple angle={-f*.6}/></g>
{f>381?<g opacity={clamp((f-381)/16)} stroke="#8fffff" strokeWidth="3" fill="none"><path d="M85 -22V91" strokeDasharray="6 5"/><path d="M68 -22H102M68 91H102" strokeWidth="5"/></g>:null}
</Station></g>
<Arrow x={x+85*z} y={y-19*z} len={79*z} alpha={pull(224)}/>
<Arrow x={x-63*z} y={y+92*z} len={81*z} alpha={pull(258)}/>
<Arrow x={x+225*z} y={y+85*z} len={82*z} alpha={pull(291)}/>
</svg></>};
const orbit=(f:number)=>{
const zoom=poseTrack([[471,1.63],[543,1.31],[589,1.42],[665,1.2],[735,.95],[789,.95],[832,.93]])(f);
const x=poseTrack([[471,679],[548,694],[614,546],[673,371],[737,503],[763,540]])(f),y=poseTrack([[471,1368],[550,1159],[611,1158],[699,923],[734,845]])(f);
const R=463*zoom;
const theta=poseTrack([[471,-.36,'linear'],[560,-.25,'linear'],[615,0,'linear'],[689,.62,'linear'],[741,1.62,'linear'],[832,6.27]])(f);
const path=R*Math.max(0,theta);
const size=poseTrack([[471,.63],[558,.42],[618,.29],[721,.18],[825,.16]])(f);
return <><Stars f={f}/><World x={x} y={y} r={332*zoom} f={f}/>
<svg style={{position:'absolute'}} width="1080" height="1920"><Paint/>
<g transform={'translate('+x+' '+y+')'}>
{f>=615?<circle r={R} fill="none" stroke="#80f6ff" strokeWidth="6" strokeLinecap="round" transform="rotate(-90)" strokeDasharray={path+' 8000'}/>:null}
{f>585&&f<711?<g opacity={clamp((f-585)/18)*clamp((711-f)/22)}><path d={'M0 '+(-R)+'h800'} stroke="#faf5d3" strokeDasharray="14 14" strokeWidth="4"/></g>:null}
<g transform={'rotate('+theta*180/Math.PI+') translate(0 '+(-R)+')'}>
<g transform={'scale('+size+')'}><Station/></g>
<Arrow x={0} y={size*165+11} len={Math.max(47,131*zoom-size*165-31)} alpha={clamp((f-494)/13)*clamp((728-f)/15)}/>
<Arrow x={size*560+12} y={0} angle={-90} len={124} alpha={clamp((f-569)/16)*clamp((658-f)/21)}/>
</g></g></svg></>};
export const OrbitalFreeFall=()=>{
const f=useCurrentFrame(),t=f/30;
const c=captions.find((v,i)=>t>=v.start&&t<Math.min(v.end+.34,captions[i+1]?.start??31.6));
return <AbsoluteFill style={{backgroundColor:'#04152c'}}>
<Audio src={staticFile('orbit-v1/master.wav')}/>
{f<190||f>=833?cabin(f):f<471?cutaway(f):orbit(f)}
<AbsoluteFill style={{background:'linear-gradient(transparent 62%,#051126c9 78%,#030e2033)'}}/>
<div style={{position:'absolute',top:199,left:80,fontFamily:'Arial',letterSpacing:5,fontWeight:900,fontSize:25,color:'white',textShadow:'0 2px 5px #001'}}><span style={{color:'#ffc455'}}>UNKNOWN</span>ENERGY</div>
{c?<div style={{position:'absolute',top:1330,left:72,width:828,textAlign:'center',fontFamily:'Arial',fontSize:71,lineHeight:1.05,fontWeight:900,letterSpacing:-2,textShadow:'0 5px 8px #000b',WebkitTextStroke:'10px #041329',paintOrder:'stroke fill',color:'#fff'}}>{c.text.split(' ').map((w,i)=><span key={i} style={{color:/apple|fall|gravity|together|crash|sideways|curves|orbit|floating|does\.|around/i.test(w)?'#ffcf52':'white'}}>{w} </span>)}</div>:null}
</AbsoluteFill>};

