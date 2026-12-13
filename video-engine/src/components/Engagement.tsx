import {interpolate,useCurrentFrame} from 'remotion';
import {move} from './filmMotion';

export function Engagement({start,follow=false,legacy=false}:{start:number;follow?:boolean;legacy?:boolean}){
 const t=useCurrentFrame()-start;
 if(t<0||(legacy&&t>=60))return null;
 const press=legacy?23:40,bell=legacy?30:56;
 const show=move(t,0,8)*(legacy?1-move(t,52,60):1);
 const pulse=(a:number,b:number)=>interpolate(t,[a,a+3,a+6],[1,b,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const navy='#0b192c';
 return <div style={{position:'absolute',left:142,top:1210,width:696,height:248,borderRadius:36,background:'#faf8f4',color:navy,opacity:show,transform:`translateY(${36*(1-show)}px)`,boxShadow:'0 12px 36px #0006',fontFamily:'Segoe UI,sans-serif'}}>
 <div style={{display:'flex',alignItems:'center',gap:22,margin:'20px 40px 12px'}}>
 <svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="45" fill={navy}/><path d="M51 16L23 50H43L38 75L68 38H47Z" fill="none" stroke="#ffb52e" strokeWidth="5" strokeLinejoin="round"/></svg>
 <div style={{fontSize:38,fontWeight:800}}>UnknownEnergy<div style={{fontSize:29,fontWeight:500,color:'#51627a'}}>Discover the unknown.</div></div></div>
 <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:42}}>
 <svg width="62" height="62" viewBox="0 0 48 48" style={{transform:`scale(${pulse(10,1.24)})`}}><path d={follow?"M24 42L6 24C-5 8 14 0 24 13C34 0 53 8 42 24Z":"M12 21H5V41H12ZM15 21Q23 14 23 5Q31 3 29 18H39Q44 18 41 27L37 39Q36 43 15 40Z"} stroke={navy} strokeWidth="3" fill={t>=13?'#ffb52e':'none'}/></svg>
 <div style={{transform:`scale(${pulse(press-3,.91)})`,background:t>=press?navy:'#d82225',color:'white',fontSize:37,fontWeight:800,width:292,textAlign:'center',lineHeight:'94px',borderRadius:22}}>{follow?'Follow':'Subscribe'}</div>
 {!follow&&<svg width="62" height="62" viewBox="0 0 48 48" style={{transform:`rotate(${t>=bell&&t<bell+6?18*Math.sin((t-bell)*1.57):0}deg)`}}><path d="M6 35Q11 31 11 20A13 13 0 0 1 37 20Q37 31 42 35Z M19 39Q24 48 29 39" stroke={navy} strokeWidth="3" fill={t>=bell?'#ffb52e':'none'}/></svg>}
 </div></div>
}

