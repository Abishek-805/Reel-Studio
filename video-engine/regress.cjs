const {bundle}=require('@remotion/bundler'), {selectComposition,renderStill}=require('@remotion/renderer');
(async()=>{
const serveUrl=await bundle({entryPoint:require.resolve('./src/index.ts')});
for(const [id,key,frames] of [['PopcornRelease','010',[30,1002]],['Bread010','017',[30,864]],['Soda007','014',[30,180]]]){
const composition=await selectComposition({serveUrl,id});
for(const frame of frames)await renderStill({composition,serveUrl,frame,scale:1/3,output:'../production/portable/current-'+key+'-'+frame+'.png'});
}
})().catch(e=>{console.error(e);process.exitCode=1})
