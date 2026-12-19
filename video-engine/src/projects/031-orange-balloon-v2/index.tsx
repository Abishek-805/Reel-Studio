import {Composition, registerRoot} from 'remotion';
import {OrangeBalloonV2YouTube, OrangeBalloonV2Follow} from './Film';
const spec={width:1080,height:1920,durationInFrames:868,fps:30};
registerRoot(()=> <><Composition id="OrangeD" component={OrangeBalloonV2YouTube} {...spec}/><Composition id="OrangeFollowD" component={OrangeBalloonV2Follow} {...spec}/></>);
