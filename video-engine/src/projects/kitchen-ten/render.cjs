const {bundle}=require('@remotion/bundler'),{selectComposition,renderMedia,renderStill,openBrowser}=require('@remotion/renderer');
const path=require('path'),fs=require('fs'),sp=require('child_process'),films=require('./films.json');
const ff=(...args)=>sp.execFileSync('ffmpeg',['-v','error','-n',...args],{stdio:'inherit'});
(async()=>{
 const serveUrl=await bundle({entryPoint:path.join(__dirname,'Entry.tsx')});
 const puppeteerInstance=await openBrowser('chrome');
 try{
 for(const [index,film] of films.entries()){
 if(process.argv.length>3&&!process.argv.slice(3).includes(String(index+1)))continue;
 const dest='../projects/'+film.folder+'/',r=dest+'renders/',p=dest+'proof/';
 let get=async suffix=>({serveUrl,puppeteerInstance,composition:await selectComposition({serveUrl,puppeteerInstance,id:'Film'+index+suffix})});
 const y=await get('Y');
 console.log('Start',film.folder,new Date().toISOString());
 if(process.argv[2]==='proof'){
 for(const b of [0,1,2,3,4,5,6]){
 const frame=Math.round(.43*film.starts[b]+.57*film.starts[b+1]);
 await renderStill({...y,frame,output:p+b+'.png',imageFormat:'png',overwrite:true,scale:[0,3,6].includes(b)?1:.33});
 }
 continue;}
 const part=async(type,opts,frameRange)=>{
 const out=p+type+'.mp4';
 if(!fs.existsSync(out)){
 await renderMedia({...opts,codec:'h264',muted:true,concurrency:2,crf:16,x264Preset:'veryfast',imageFormat:'jpeg',jpegQuality:94,frameRange,outputLocation:out,overwrite:false,onProgress:({renderedFrames:n})=>{if(n&&n%250===0)console.log(film.folder,n)}});
 }};
 await part('body',y,[0,film.n-1]);
 for(const id of ['YouTube','Follow']){
 if(fs.existsSync(r+id+'.mp4'))continue;
 await part(id,id==='Follow'?await get('F'):y,[film.n,film.n+77]);
 fs.writeFileSync(p+'parts.txt',"file 'body.mp4'\nfile '"+id+".mp4'\n");
 ff('-f','concat','-safe','0','-i',p+'parts.txt','-i','public/'+film.folder+'/'+id+'.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-ar','48000','-b:a','192k','-movflags','+faststart',r+id+'.mp4');
 }
 console.log('Done',film.folder,new Date().toISOString());
 }
 }finally{await puppeteerInstance.close({silent:true})}
})().catch(e=>{console.error(e);process.exit(1)})
