import {Composition,registerRoot,useCurrentFrame} from 'remotion';
import {StudioMaster,vertical} from '../../components/StudioMaster';
import {Scene} from './Scenes';
import films from './films.json';
function Episode({index,follow}:{index:number;follow:boolean}){
 const f=useCurrentFrame(),film=films[index];
 return <StudioMaster words={film.words} platform={follow?'instagram':'youtube'} audio={{mix:film.folder+'/'+(follow?'Follow':'YouTube')+'.wav'}}>
 <Scene f={f}/>
 </StudioMaster>
}
const Root=()=> <>{films.map((film,index)=>[true,false].map(follow=><Composition key={film.folder+follow} id={'Film'+index+(follow?'F':'Y')} component={Episode} defaultProps={{index,follow}} {...vertical} durationInFrames={film.n+78}/>))}</>
registerRoot(Root);
