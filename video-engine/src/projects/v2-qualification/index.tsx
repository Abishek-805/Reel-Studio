import {registerRoot,Composition,useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {Counter,tr,ticks} from '../../studio-kit/GlassLiquidRig';
import {move} from '../../components/filmMotion';

function Magnet({flip=0}:{flip?:number}){
 return <g transform={'rotate('+flip+')'}>
 <rect x="-159" y="-84" width="318" height="168" rx="23" fill="#131f35"/>
 {['#3768b8','#dd4646'].map((color,i)=><g key={color} transform={tr(i?77:-77,0)}>
 <rect x="-77" y="-80" width="154" height="149" rx="15" fill={i?'#902936':'#19497c'}/>
 <rect x="-77" y="-81" width="154" height="130" rx="15" fill={color}/>
 <path d="M-64 -63 H62" stroke="white" opacity=".45" strokeWidth="8" strokeLinecap="round"/>
 <text y="16" textAnchor="middle" fontFamily="Segoe UI" fontSize="88" fontWeight="900" fill="#ffffed">{i?'N':'S'}</text></g>)}
 <rect x="-5" y="-80" width="10" height="147" fill="#fffde9"/>
 </g>
}
const lines:[number,number,string][]=[[0,43,'A push without touching?'],[45,84,'Like poles repel.'],[86,126,'Flip one magnet.'],[128,177,'Opposite poles attract.']];
const words=lines.flatMap(([start,end,text])=>text.split(' ').map((w,i,arr)=>{
 const t=(end-start)/arr.length;
 return {text:' '+w,startMs:(start+i*t)*1000/30,endMs:(start+(i+1)*t)*1000/30,timestampMs:null,confidence:null};
}));
function Demo(){
 const f=useCurrentFrame();
 const left=-267+147*move(f,0,33)-147*move(f,58,83)+103*move(f,120,146);
 const flip=180*(1-move(f,85,118));
 const right=136+148*move(f,12,49)-130*move(f,118,146);
 const push=move(f,13,25)*(1-move(f,40,55)),pull=move(f,119,129)*(1-move(f,136,146));
 return <StudioMaster platform="clean" audio={{mix:''}} words={words} >
 <Counter frame={f} zoom={.85}>
 <g transform="translate(0 254)"><defs><linearGradient id="track" x2="0" y2="1"><stop stopColor="#244658"/><stop offset="1" stopColor="#0f1b2c"/></linearGradient></defs>
 <rect x="-485" y="-151" width="970" height="351" rx="36" fill="#091727"/>
 <rect x="-485" y="-201" width="970" height="382" rx="36" stroke="#608299" strokeWidth="6" fill="url(#track)"/>
 {ticks(37).map(i=><path key={i} d={'M'+(i*25-450)+' 110v'+(i%4?12:24)} stroke="#b7d2dc" strokeWidth="4"/>)}
 {[left,right].map((x,i)=><g key={i} transform={tr(x,0)}>
 <ellipse cy="73" rx="168" ry="27" opacity=".35"/>
 <Magnet flip={i?flip:0}/></g>)}
 <g opacity={push+pull} transform={tr(right,-270,1,pull>0?180:0)}>
 <path d="M-85 0H75M35 -35L75 0L35 35" stroke="#ffbd47" strokeWidth="18" strokeLinecap="round" fill="none"/></g>
 </g></Counter></StudioMaster>
}
registerRoot(()=><Composition id="MagnetDemo" width={1080} height={1920} fps={30} durationInFrames={360} component={Demo}/>);


