import {OnionRev,OnionRevFollow} from "./projects/011-onion-v3/Film";
import {FreezeRev,FreezeRevFollow} from "./projects/016-brain-freeze-v2/Film";
import {Bread010,Bread010Follow} from "./projects/017-bread-rising/Film";
import {Freeze009,Freeze009Follow} from "./projects/016-brain-freeze/Film";
import {Chocolate008,Chocolate008Follow} from "./projects/015-chocolate/Film";
import {Soda007,Soda007Follow} from "./projects/014-soda/Film";
import {Apple006,Apple006Follow} from "./projects/013-apple/Film";
import {GumSeries,GumSeriesFollow} from "./projects/012-gum-v2/Film";
import {Gum005,Gum005Follow} from "./projects/012-gum/Film";
import {Onion004,Onion004Follow} from "./projects/011-onion-tears/Film";
import {vertical} from "./components/StudioMaster";
import {PopcornRelease,PopcornReleaseFollow,FinalTemplate,FinalFollow,TemplateDemo,PopcornV11,PopcornFollow,PopcornCover} from "./projects/010-popcorn/v11/Film";
import {PopcornV10} from "./projects/010-popcorn/v10/Film";
import {PopcornV9} from "./projects/010-popcorn/Revoice9";
import {PopcornV4} from "./projects/010-popcorn/Revoice4";
import {PopcornV3} from "./projects/010-popcorn/Revoice";
import {Popcorn} from "./projects/010-popcorn/Film";
import {WaterBearV3} from "./projects/009-tardigrade-tun/v3/Film";
import {WaterBear} from "./projects/009-tardigrade-tun/Film";
import {OrbitalFreeFall} from "./projects/008-orbital-free-fall/Film";
import { Composition, Still } from "remotion";
import { CrocodileHiddenAbilities } from "./projects/001-crocodile-hidden-abilities/CrocodileHiddenAbilities";
import { OctopusThreeHearts } from "./projects/002-octopus-three-hearts/OctopusThreeHearts";
import { PistolShrimpPlasmaBubble } from "./projects/003-pistol-shrimp-plasma-bubble/PistolShrimpPlasmaBubble";
import { PistolShrimpV3 } from "./projects/003-pistol-shrimp-plasma-bubble/PistolShrimpV3";
import { PistolShrimpV4 } from "./projects/003-pistol-shrimp-plasma-bubble/PistolShrimpV4";
import { PistolShrimpRecovery } from "./projects/003-pistol-shrimp-plasma-bubble/PistolShrimpRecovery";
import { WoodFrogFreezeSurvival } from "./projects/004-wood-frog-freeze-survival/WoodFrogFreezeSurvival";
import { WoodFrogV3 } from "./projects/004-wood-frog-freeze-survival/WoodFrogV3";
import { WoodFrogV4 } from "./projects/004-wood-frog-freeze-survival/WoodFrogV4";
import { MetalFeelsColder } from "./projects/005-metal-feels-colder/MetalFeelsColder";
import { BlinkPreviewScene } from "./projects/006-studio-experiment-blink/BlinkPreviewScene";
import { CrocodileScene } from "./archive/CrocodileScene";
import { HybridCrocodileScene } from "./archive/HybridCrocodileScene";
import { ThreeDemoScene } from "./archive/ThreeDemoScene";
import { ChilliVisualDevA, ChilliVisualDevB, ChilliVisualDevC } from "./projects/019-chilli-illusion/VisualDevStills";
import {
  TestChilliAndBiteV4,
  TestCapsaicinTRPV1V4,
  TestNerveAndPayoffV4,
  TestCameraLayerV4,
  StillV4HeroCold,
  StillV4BoyCurious,
  StillV4BiteContact,
  StillV4BitePullaway,
  StillV4WinceShock,
  StillV4CapsaicinFirst,
  StillV4TRPV1Open,
  StillV4SameSensorCompare,
  StillV4TrigeminalRelay,
  StillV4PayoffAha,
} from "./projects/019-chilli-illusion/v4/ProofEntry";
import { RaisinV2Proof } from "./projects/023-raisins-v2/ProofEntry";
import { RaisinV2YouTube, RaisinV2Follow } from "./projects/023-raisins-v2/Film";
import { TOTAL_FRAMES } from "./projects/023-raisins-v2/cues";
import { PineappleV2Proof } from "./projects/030-pineapple-v2/ProofEntry";
import { PineappleV2EndingPreview } from "./projects/030-pineapple-v2/SubAuditionEntry";
import { PineappleV2YouTube, PineappleV2Follow } from "./projects/030-pineapple-v2/Film";
import {
  PROOF_FRAMES as PINEAPPLE_PROOF_FRAMES,
  TOTAL_FRAMES as PINEAPPLE_TOTAL_FRAMES,
} from "./projects/030-pineapple-v2/cues";
import { OrangeBalloonV1Proof } from "./projects/031-orange-balloon/ProofEntry";
import { OrangeBalloonV1YouTube, OrangeBalloonV1Follow } from "./projects/031-orange-balloon/Film";
import { OrangeBalloonV2YouTube, OrangeBalloonV2Follow } from "./projects/031-orange-balloon-v2/Film";
import { SpoonV2YouTube, SpoonV2Follow, SPOON_V2_TOTAL_FRAMES } from "./projects/032-spoon-temperature-v2/Film";
import {
  PROOF_FRAMES as ORANGE_PROOF_FRAMES,
  TOTAL_FRAMES as ORANGE_TOTAL_FRAMES,
} from "./projects/031-orange-balloon/cues";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="OnionRev" component={OnionRev} durationInFrames={1050} {...vertical} />
      <Composition id="FreezeRev" component={FreezeRev} durationInFrames={1110} {...vertical} />
      <Composition id="Bread010" component={Bread010} durationInFrames={900} {...vertical} />
      <Composition id="Freeze009" component={Freeze009} durationInFrames={930} {...vertical} />
      <Composition id="Chocolate008" component={Chocolate008} durationInFrames={1140} {...vertical} />
      <Composition id="Soda007" component={Soda007} durationInFrames={1050} {...vertical} />
      <Composition id="Apple006" component={Apple006} durationInFrames={1020} {...vertical} />
      <Composition id="GumSeries" component={GumSeries} durationInFrames={1080} {...vertical} />
      <Composition id="Gum005" component={Gum005} durationInFrames={990} {...vertical} />
      <Composition id="Onion004" component={Onion004} durationInFrames={1140} {...vertical} />
      <Composition id="OnionRevFollow" component={OnionRevFollow} durationInFrames={1050} {...vertical} />
      <Composition id="FreezeRevFollow" component={FreezeRevFollow} durationInFrames={1110} {...vertical} />
      <Composition id="Bread010Follow" component={Bread010Follow} durationInFrames={900} {...vertical} />
      <Composition id="Freeze009Follow" component={Freeze009Follow} durationInFrames={930} {...vertical} />
      <Composition id="Chocolate008Follow" component={Chocolate008Follow} durationInFrames={1140} {...vertical} />
      <Composition id="Soda007Follow" component={Soda007Follow} durationInFrames={1050} {...vertical} />
      <Composition id="Apple006Follow" component={Apple006Follow} durationInFrames={1020} {...vertical} />
      <Composition id="GumSeriesFollow" component={GumSeriesFollow} durationInFrames={1080} {...vertical} />
      <Composition id="Gum005Follow" component={Gum005Follow} durationInFrames={990} {...vertical} />
      <Composition id="Onion004Follow" component={Onion004Follow} durationInFrames={1140} {...vertical} />
      <Composition id="PopcornRelease" component={PopcornRelease} durationInFrames={1038} {...vertical} />
      <Composition id="PopcornReleaseFollow" component={PopcornReleaseFollow} durationInFrames={1038} {...vertical} />
      <Composition id="FinalTemplate" component={FinalTemplate} durationInFrames={357} {...vertical} />
      <Composition id="FinalFollow" component={FinalFollow} durationInFrames={357} {...vertical} />
      <Composition id="TemplateDemo" component={TemplateDemo} durationInFrames={255} {...vertical} />
      <Composition id="PopcornV11" component={PopcornV11} durationInFrames={1020} {...vertical} />
      <Composition id="PopcornFollow" component={PopcornFollow} durationInFrames={1020} {...vertical} />
      <Composition id="PopcornCover" component={PopcornCover} durationInFrames={1} {...vertical} />
      <Composition id="PopcornV10" component={PopcornV10} durationInFrames={990} fps={30} width={1080} height={1920} />
      <Composition id="PopcornV9" component={PopcornV9} durationInFrames={990} fps={30} width={1080} height={1920} />
      <Composition id="PopcornV4" component={PopcornV4} durationInFrames={990} fps={30} width={1080} height={1920} />
      <Composition id="PopcornV3" component={PopcornV3} durationInFrames={900} fps={30} width={1080} height={1920} />
      <Composition id="Popcorn" component={Popcorn} durationInFrames={810} fps={30} width={1080} height={1920} />
      <Composition id="WaterBearV3" component={WaterBearV3} durationInFrames={939} fps={30} width={1080} height={1920} />
      <Composition id="WaterBear" component={WaterBear} durationInFrames={1068} fps={30} width={1080} height={1920} />
      <Composition id="OrbitalFreeFall" component={OrbitalFreeFall} durationInFrames={948} fps={30} width={1080} height={1920} />
      <Composition
        id="CrocodileHiddenAbilities"
        component={CrocodileHiddenAbilities}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OctopusThreeHearts"
        component={OctopusThreeHearts}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PistolShrimpPlasmaBubble"
        component={PistolShrimpPlasmaBubble}
        durationInFrames={1080}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PistolShrimpPlasmaBubbleV3"
        component={PistolShrimpV3}
        durationInFrames={636}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PistolShrimpRecoveryV1"
        component={PistolShrimpRecovery}
        durationInFrames={945}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PistolShrimpPlasmaBubbleV4"
        component={PistolShrimpV4}
        durationInFrames={1509}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WoodFrogFreezeSurvival"
        component={WoodFrogFreezeSurvival}
        durationInFrames={1080}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WoodFrogFreezeSurvivalV3"
        component={WoodFrogV3}
        durationInFrames={612}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="WoodFrogFreezeSurvivalV4"
        component={WoodFrogV4}
        durationInFrames={1554}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MetalFeelsColder"
        component={MetalFeelsColder}
        durationInFrames={1410}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="StudioExperimentBlink"
        component={BlinkPreviewScene}
        durationInFrames={375}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CrocodileSmoke"
        component={CrocodileScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CrocodileHybrid"
        component={HybridCrocodileScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ThreeTest"
        component={ThreeDemoScene}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition id="ChilliVisualDevA" component={ChilliVisualDevA} durationInFrames={30} {...vertical} />
      <Composition id="ChilliVisualDevB" component={ChilliVisualDevB} durationInFrames={30} {...vertical} />
      <Composition id="ChilliVisualDevC" component={ChilliVisualDevC} durationInFrames={30} {...vertical} />
      <Composition id="ChilliV4-Test-01-ChilliAndBite" component={TestChilliAndBiteV4} durationInFrames={150} {...vertical} />
      <Composition id="ChilliV4-Test-02-CapsaicinTRPV1" component={TestCapsaicinTRPV1V4} durationInFrames={150} {...vertical} />
      <Composition id="ChilliV4-Test-03-NerveAndPayoff" component={TestNerveAndPayoffV4} durationInFrames={120} {...vertical} />
      <Composition id="ChilliV4-Test-04-CameraLayer" component={TestCameraLayerV4} durationInFrames={90} {...vertical} />
      <Still id="ChilliV4-Still-01-HeroCold" component={StillV4HeroCold} width={1080} height={1920} />
      <Still id="ChilliV4-Still-02-BoyCurious" component={StillV4BoyCurious} width={1080} height={1920} />
      <Still id="ChilliV4-Still-03-BiteContact" component={StillV4BiteContact} width={1080} height={1920} />
      <Still id="ChilliV4-Still-04-BitePullaway" component={StillV4BitePullaway} width={1080} height={1920} />
      <Still id="ChilliV4-Still-05-WinceShock" component={StillV4WinceShock} width={1080} height={1920} />
      <Still id="ChilliV4-Still-06-CapsaicinFirst" component={StillV4CapsaicinFirst} width={1080} height={1920} />
      <Still id="ChilliV4-Still-07-TRPV1Open" component={StillV4TRPV1Open} width={1080} height={1920} />
      <Still id="ChilliV4-Still-08-SameSensorCompare" component={StillV4SameSensorCompare} width={1080} height={1920} />
      <Still id="ChilliV4-Still-09-TrigeminalRelay" component={StillV4TrigeminalRelay} width={1080} height={1920} />
      <Still id="ChilliV4-Still-10-PayoffAha" component={StillV4PayoffAha} width={1080} height={1920} />
      <Composition
        id="RaisinV2Proof"
        component={RaisinV2Proof}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ auditDepth: false }}
      />
      <Composition
        id="RaisinV2YouTube"
        component={RaisinV2YouTube}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RaisinV2Follow"
        component={RaisinV2Follow}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PineappleV2Proof"
        component={PineappleV2Proof}
        durationInFrames={PINEAPPLE_PROOF_FRAMES}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ auditDepth: false }}
      />
      <Composition
        id="PineappleV2EndingPreview"
        component={PineappleV2EndingPreview}
        durationInFrames={210}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PineappleV2YouTube"
        component={PineappleV2YouTube}
        durationInFrames={PINEAPPLE_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PineappleV2Follow"
        component={PineappleV2Follow}
        durationInFrames={PINEAPPLE_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OrangeBalloonV1Proof"
        component={OrangeBalloonV1Proof}
        durationInFrames={ORANGE_PROOF_FRAMES}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ muted: false, auditDepth: false }}
      />
      <Composition
        id="OrangeD" component={OrangeBalloonV2YouTube} durationInFrames={868} fps={30} width={1080} height={1920}
      />
      <Composition id="OrangeFollowD" component={OrangeBalloonV2Follow} durationInFrames={868} fps={30} width={1080} height={1920}/>
      <Composition
        id="OrangeBalloonV1YouTube"
        component={OrangeBalloonV1YouTube}
        durationInFrames={ORANGE_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OrangeBalloonV1Follow"
        component={OrangeBalloonV1Follow}
        durationInFrames={ORANGE_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SpoonV2YouTube"
        component={SpoonV2YouTube}
        durationInFrames={SPOON_V2_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SpoonV2Follow"
        component={SpoonV2Follow}
        durationInFrames={SPOON_V2_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
