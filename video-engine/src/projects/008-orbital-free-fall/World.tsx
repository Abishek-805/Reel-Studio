import {useRef,useLayoutEffect} from 'react';
import {staticFile,delayRender,continueRender,cancelRender} from 'remotion';
let source: Promise<Uint8ClampedArray>|undefined;
const map=()=>source??=new Promise((resolve,reject)=>{
const image=new Image();image.onload=()=>{const c=document.createElement('canvas');c.width=2048;c.height=1024;const ctx=c.getContext('2d')!;ctx.drawImage(image,0,0);resolve(ctx.getImageData(0,0,2048,1024).data)};
image.onerror=()=>reject(new Error('Map unavailable'));image.src=staticFile('orbit-v1/map.png')});
const N=1024;
const uv=new Int32Array(N*N),light=new Float32Array(N*N),rim=new Float32Array(N*N);
let prepared=false;
const prepare=()=>{if(prepared)return;
for(let j=0;j<N;j++)for(let i=0;i<N;i++){
const x=(i+.5)/512-1,y=(j+.5)/512-1,z=Math.sqrt(1-x*x-y*y),n=j*N+i;
if(!z)continue;
uv[n]=1+Math.floor(1024+Math.atan2(x,z)*1024/Math.PI)+2048*Math.floor(512+Math.asin(y)*1024/Math.PI);
light[n]=Math.max(.14,Math.min(1.1,.34+.92*(.47*z-.48*x-.7*y)));rim[n]=(1-z)**3;
}prepared=true};
export const World=({x,y,r,f}:{x:number;y:number;r:number;f:number})=>{
const ref=useRef<HTMLCanvasElement>(null);
useLayoutEffect(()=>{
const handle=delayRender('Projecting Earth');
map().then(data=>{
const ctx=ref.current?.getContext('2d');if(ctx){prepare();const im=ctx.createImageData(N,N),p=im.data;
const offset=Math.round(-370+f*.19);
for(let n=0;n<N*N;n++){if(!uv[n])continue;
const idx=(uv[n]-1+offset)*4,i=n*4,l=light[n],h=rim[n];
const water=data[idx+2]>data[idx+1]+13;
p[i]=(data[idx]*.97+4)*l+h*85;p[i+1]=(data[idx+1]*1.24+(water?75:48))*l+h*196;p[i+2]=(data[idx+2]*1.06+(water?136:55))*l+17+h*240;p[i+3]=255}
ctx.putImageData(im,0,0)}
continueRender(handle)}).catch(cancelRender)
},[f]);
return <div style={{position:'absolute',left:x-r,top:y-r,width:r*2,height:r*2,borderRadius:'50%',boxShadow:'0 0 8px 3px #d2ffff,0 0 23px 9px #29bbff,0 0 94px 17px #106deaaa',overflow:'hidden',transform:'rotate(-19deg)'}}><canvas ref={ref} width={N} height={N} style={{width:'100%'}}/><div style={{position:'absolute',inset:0,background:'radial-gradient(circle,transparent 64%,#4bd1ff66 69%,white 71%)'}}/></div>
};
const list=(n:number)=>Array.from({length:n},(_,i)=>i);
export const Stars=({f}:{f:number})=><svg width="1080" height="1920" style={{position:'absolute',background:'radial-gradient(ellipse at 30% 60%,#114465,#081832 48%,#03091b 83%)'}}>
<g transform={'translate('+(-f*.15)+' 0)'}>{list(490).map(i=><circle key={i} cx={(i*873.23)%1260} cy={(i*i*78.176)%1920} r={.6+(i%8)*.18} fill={i%6?'#b8e3ff':'#ffdfa1'} opacity={.55+.31*Math.sin(i*14+f*.033)}/>)}</g></svg>;
export const Station=({cut=false,children}:{cut?:boolean;children?:React.ReactNode})=><g stroke="#09223c" strokeWidth="4" strokeLinejoin="round">
<rect x="-580" y="-18" width="1160" height="36" rx="12" fill="url(#metal)"/>
{[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
{[0,1].map(i=><g key={i} transform={'translate('+(346+i*127)+' 0)'}>
<rect x="-9" y="-228" width="18" height="456" fill="#86a7c4"/>
{[-1,1].map(v=><g key={v} transform={'scale(1 '+v+')'}>
<rect x="-53" y="32" width="106" height="227" fill="#162956" stroke="#ffb45f" strokeWidth="6"/>
{list(8).map(j=><rect key={j} x="-47" y={39+j*27} width="94" height="23" fill={j%2?'#245499':'#214785'} strokeWidth="1"/>)}
<path d="M0 32V259M-26 32V259M26 32V259" stroke="#7cacdc" strokeWidth="2"/>
</g>)}</g>)}
<rect x="192" y="-68" width="104" height="136" rx="22" fill="url(#fabric)"/>
<path d="M254 -66V66 M272 -63V63" stroke="#42627e" strokeWidth="7"/>
<path d="M146 -94L204 -177" stroke="#a6c9d9" strokeWidth="9"/><path d="M146 -94L204 -188M172 -193Q188 -142 240 -163Z" fill="#dfefff"/>
</g>)}
<rect x="-226" y="-149" width="452" height="298" rx="87" fill="url(#fabric)"/>
<rect x="-210" y="-134" width="420" height="268" rx="75" fill={cut?'#102c49':'url(#metal)'}/>
{cut?<><path d="M-182 97H182M-181 -98H181" stroke="#ffb34a" strokeWidth="8"/>{children}</>:<>
{[-155,-116,116,155].map(x=><rect key={x} x={x-7} y="-139" width="14" height="278" rx="6" fill="#ffd084"/>)}
<circle r="99" fill="url(#fabric)"/><circle r="77" fill="url(#glass)" strokeWidth="10"/><path d="M-59 24Q6 -8 68 5" fill="none" stroke="#87ecff" strokeWidth="8"/>
{list(12).map(i=><circle key={i} transform={'rotate('+i*30+')'} cy="-90" r="4" fill="white"/>)}</>}
</g>;

