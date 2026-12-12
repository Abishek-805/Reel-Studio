import {Composition, registerRoot} from "remotion";
import {PistolShrimpRecovery} from "./projects/003-pistol-shrimp-plasma-bubble/PistolShrimpRecovery";

const RecoveryRoot=()=> <Composition id="PistolShrimpRecoveryV1" component={PistolShrimpRecovery} width={1080} height={1920} fps={30} durationInFrames={945}/>;
registerRoot(RecoveryRoot);
