import { Composition } from "remotion";
import { CrocodileHiddenAbilities } from "./projects/001-crocodile-hidden-abilities/CrocodileHiddenAbilities";
import { OctopusThreeHearts } from "./projects/002-octopus-three-hearts/OctopusThreeHearts";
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
