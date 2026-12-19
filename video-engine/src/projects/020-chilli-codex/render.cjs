const {bundle}=require('@remotion/bundler'),{selectComposition,renderStill,renderMedia}=require('@remotion/renderer'),path=require('path');
(async()=>{
const serveUrl=await bundle({entryPoint:path.resolve('src/projects/020-chilli-codex/Entry.tsx')});
const dest='../projects/020-chilli-codex/renders/';
for(const id of ['YouTube','Follow']){
 const composition=await selectComposition({serveUrl,id});
 if(process.argv[2]==='proof'){
 for(const frame of [125,222,401,493,571,674,815])await renderStill({serveUrl,composition,frame,output:dest+frame+'.png',imageFormat:'png'});
 break;}
 await renderMedia({serveUrl,composition,codec:'h264',concurrency:2,crf:16,audioBitrate:'192k',outputLocation:dest+id+'.mp4',overwrite:false,onProgress:({renderedFrames:n})=>{if(n%100===0)console.log(id,n)}});
}
})().catch(e=>{console.error(e);process.exit(1)})
