const {bundle}=require('@remotion/bundler'),{selectComposition,renderStill,openBrowser}=require('@remotion/renderer');
const path=require('path'),fs=require('fs'),sp=require('child_process'),films=require('./films.json');
(async()=>{
const serveUrl=await bundle({entryPoint:path.resolve('src/Thumbnail.tsx')});
const puppeteerInstance=await openBrowser('chrome');
try{
 for(const film of films){
 const dest='../projects/'+film.folder+'/v2/',r=dest+'renders/';
 if(!fs.existsSync(r+'YouTube.mp4')||(fs.existsSync(r+'cover-instagram-safe.png')&&!process.argv.includes(film.folder)))continue;
 const data=JSON.parse(fs.readFileSync(dest+'thumbnail.json','utf8'));
 const buf=sp.execFileSync('ffmpeg',['-v','error','-ss',String(data.frame/30),'-i',r+'YouTube.mp4','-frames:v','1','-f','image2pipe','-vcodec','png','-'],{maxBuffer:15000000});
 for(const [name,format,scale] of [['thumbnail-youtube','Landscape',data.scale],['cover-vertical','Portrait',data.vertical.scale],['cover-instagram-safe','Portrait',data.instagram.scale]]){
 const inputProps={art:'data:image/png;base64,'+buf.toString('base64'),topLine:data.lines[0],bottomLine:data.lines[1],scale,focusX:data.focus[0],focusY:data.focus[1]};
 const composition=await selectComposition({serveUrl,puppeteerInstance,id:format,inputProps});
 await renderStill({serveUrl,puppeteerInstance,composition,inputProps,output:r+name+'.png',imageFormat:'png',overwrite:true});
 }
 console.log(film.folder)
 }
}finally{await puppeteerInstance.close({silent:true})}
})().catch(e=>{console.error(e);process.exit(1)})
