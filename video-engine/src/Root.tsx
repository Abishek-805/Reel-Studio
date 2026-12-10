import { Composition } from "remotion";
import { CrocodileHiddenAbilities } from "./components/CrocodileHiddenAbilities";
import { CrocodileScene } from "./components/CrocodileScene";
import { HybridCrocodileScene } from "./components/HybridCrocodileScene";
import { ThreeDemoScene } from "./components/ThreeDemoScene";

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
