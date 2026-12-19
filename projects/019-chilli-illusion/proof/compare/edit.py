import subprocess as sp
for k,beats in [('B',[0,1.94,3.66,5.16,7.96,9.24,10.4]),('A',[0,1.54,3.36,4.86,7.82,9.1,10.24]),('C',[0,2.06,3.92,5.44,8.64,10.06,11.28])]:
 t=[round(x*30) for x in beats]
 filters=[]
 for i,src in enumerate([22,132,208,285,560,694]):
  size=t[i+1]-t[i]
  d=size/30
  filters.extend([f'[0:v]trim=start_frame={src}:end_frame={src+size},setpts=PTS-STARTPTS[v{i}]',f'[1:a]atrim=start={src/30}:duration={d},asetpts=PTS-STARTPTS,afade=in:d=0.02,afade=out:st={d-.04}:d=0.04[a{i}]'])
 filters+=[''.join(f'[v{i}][a{i}]' for i in range(6))+'concat=n=6:v=1:a=1[v][fx]','[fx]volume=0.62[bed]','[2:a]aresample=48000,volume=1.22,apad[voice]','[bed][voice]amix=duration=first:normalize=0,alimiter=limit=0.81:level=false:latency=true[a]']
 out=f'proof/compare/Chilli-{k}.mp4'
 sp.run(['ffmpeg','-n','-loglevel','error','-i','proof/v3/proof.mp4','-i','proof/v3/sfx-bed-audition.wav','-i',f'samples/{k}/audio/dry.wav','-filter_complex',';'.join(filters),'-map','[v]','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','16','-threads','4','-r','30','-c:a','aac','-ar','48000','-b:a','192k','-movflags','+faststart',out],check=True)
 print(out,flush=True)
