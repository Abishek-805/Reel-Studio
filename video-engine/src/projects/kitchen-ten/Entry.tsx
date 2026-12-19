import {Composition,registerRoot,useCurrentFrame} from 'remotion';
import {StudioMaster,vertical} from '../../components/StudioMaster';
import {Art} from './Art';
import films from './films.json';
function Episode({index,follow}:{index:number;follow:boolean}){
 const f=useCurrentFrame(),film=films[index],s=film.starts;
 let b=0;while(b<6&&f>=s[b+1])b++;
 const u=Math.min(1,(f-s[b])/(s[b+1]-s[b]));
 return <StudioMaster words={film.words} platform={follow?'instagram':'youtube'} audio={{mix:film.folder+'/'+(follow?'Follow':'YouTube')+'.wav'}}>
 <Art index={index} f={f} b={b} u={u}/>
 </StudioMaster>
}
const Root=()=> <>{films.map((film,index)=>[true,false].map(follow=><Composition key={film.folder+follow} id={'Film'+index+(follow?'F':'Y')} component={Episode} defaultProps={{index,follow}} {...vertical} durationInFrames={film.n+78}/>))}</>
registerRoot(Root);
