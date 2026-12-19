from fixture import *
run('node','node_modules/@remotion/cli/remotion-cli.js','render','src/ChilliAcceptance.tsx','Proof',(p/'chilli-v2.mp4').resolve(),'--scale=0.5','--concurrency=2','--overwrite=false','--log=error')

