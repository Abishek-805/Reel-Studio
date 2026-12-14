import {OnionRev,OnionRevFollow} from "./projects/011-onion-v3/Film";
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
import { Composition } from "remotion";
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

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="OnionRev" component={OnionRev} durationInFrames={1050} {...vertical} />
      <Composition id="Apple006" component={Apple006} durationInFrames={1020} {...vertical} />
      <Composition id="GumSeries" component={GumSeries} durationInFrames={1080} {...vertical} />
      <Composition id="Gum005" component={Gum005} durationInFrames={990} {...vertical} />
      <Composition id="Onion004" component={Onion004} durationInFrames={1140} {...vertical} />
      <Composition id="OnionRevFollow" component={OnionRevFollow} durationInFrames={1050} {...vertical} />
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
    </>
  );
};
