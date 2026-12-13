import {AbsoluteFill,Composition,Img,registerRoot,useVideoConfig} from 'remotion';

type Props={art:string;topLine:string;bottomLine:string;focusX:number;focusY:number;scale:number};
const defaults:Props={art:'',topLine:'',bottomLine:'',focusX:490,focusY:740,scale:1};
function fit(line:string,available:number,limit:number){
 const units=Array.from(line.toUpperCase()).reduce((sum,ch)=>
  sum+(/[MW]/.test(ch)?.96:/[I !.]/.test(ch)?.34:.74),0);
 return Math.min(limit,available/units);
}

function Portrait({art,topLine,bottomLine,focusX,focusY,scale}:Props){
 const top=fit(topLine,858,112),bottom=fit(bottomLine,858,190);
 const photo={position:'absolute' as const,width:1080*scale,height:1920*scale,
  left:540-focusX*scale,top:754-focusY*scale};
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 38%,#30596b,#102b40 45%,#061326 82%)',color:'white',textAlign:'center'}}>
  <Img src={art} style={{...photo,filter:'blur(75px)',opacity:.26}}/>
  <AbsoluteFill style={{background:'linear-gradient(#07182c88,transparent 30%,transparent 55%,#07162a 86%)'}}/>
  <div style={{position:'absolute',inset:0,maskImage:'radial-gradient(ellipse 57% 35% at 50% 40%,black 64%,transparent 94%)'}}>
   <Img src={art} style={{...photo,maskImage:'linear-gradient(transparent 15%,black 17%,black 62%,transparent 66%)'}}/>
  </div>
  <div style={{position:'absolute',top:183,width:'100%',font:'900 29px Arial',letterSpacing:6,textShadow:'0 2px 6px #001'}}><span style={{color:'#ffc455'}}>UNKNOWN</span>ENERGY</div>
  <div style={{position:'absolute',top:1198,width:'100%',fontFamily:'Arial Black, Arial',fontWeight:900,lineHeight:.94,letterSpacing:'-.04em',textShadow:'0 6px 18px #001',whiteSpace:'nowrap'}}>
   <div style={{fontSize:top}}>{topLine}</div>
   <div style={{fontSize:bottom,color:'#ffb52e'}}>{bottomLine}</div>
  </div>
 </AbsoluteFill>;
}
function Artwork(props:Props){
 const {width}=useVideoConfig();
 if(width===1080)return <Portrait {...props}/>;
 const {art,topLine,bottomLine,focusX,focusY,scale}=props;
 const size=695,cx=895,cy=360,zoom=size/1080*scale,available=525;
 const font=Math.min(fit(topLine,available,146),fit(bottomLine,available,146));
 return <AbsoluteFill style={{background:`radial-gradient(circle at ${cx}px ${cy}px,#25536a,#102b40 38%,#07162a 78%)`,fontFamily:'Arial',color:'#fff'}}>
  <div style={{position:'absolute',left:cx-size/2,top:cy-size/2,width:size,height:size,overflow:'hidden',
   maskImage:'radial-gradient(ellipse 51% 50%, black 74%, transparent 99%)'}}>
   <Img src={art} style={{position:'absolute',width:1080*zoom,height:1920*zoom,maskImage:"linear-gradient(transparent 15%,black 17%,black 66%,transparent 68%)",left:size/2-focusX*zoom,top:size/2-focusY*zoom}}/>
  </div>
  <div style={{position:'absolute',left:82,width:530,textAlign:'left',top:90,fontWeight:900,fontSize:25,letterSpacing:5,textShadow:'0 2px 5px #001'}}><span style={{color:'#ffc455'}}>UNKNOWN</span>ENERGY</div>
  <div style={{position:'absolute',left:85,width:available,top:374,transform:'translateY(-50%)',fontFamily:'Arial Black, Arial',fontSize:font,fontWeight:900,lineHeight:.98,letterSpacing:'-.045em',whiteSpace:'nowrap',textAlign:'left',textShadow:'0 6px 14px #0019'}}>
   <div>{topLine}</div><div style={{color:'#ffb52e'}}>{bottomLine}</div>
  </div>
 </AbsoluteFill>;
}
registerRoot(()=> <>
 <Composition id="Landscape" component={Artwork} defaultProps={defaults} durationInFrames={1} fps={30} width={1280} height={720}/>
 <Composition id="Portrait" component={Artwork} defaultProps={defaults} durationInFrames={1} fps={30} width={1080} height={1920}/>
</>);

