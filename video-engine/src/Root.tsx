import { Composition } from "remotion";
import { CrocodileHiddenAbilities } from "./projects/001-crocodile-hidden-abilities/CrocodileHiddenAbilities";
import { OctopusThreeHearts } from "./projects/002-octopus-three-hearts/OctopusThreeHearts";
import { PistolShrimpPlasmaBubble } from "./projects/003-pistol-shrimp-plasma-bubble/PistolShrimpPlasmaBubble";
import { WoodFrogFreezeSurvival } from "./projects/004-wood-frog-freeze-survival/WoodFrogFreezeSurvival";
import { CrocodileScene } from "./archive/CrocodileScene";
import { HybridCrocodileScene } from "./archive/HybridCrocodileScene";
import { ThreeDemoScene } from "./archive/ThreeDemoScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
        id="WoodFrogFreezeSurvival"
        component={WoodFrogFreezeSurvival}
        durationInFrames={1080}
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
