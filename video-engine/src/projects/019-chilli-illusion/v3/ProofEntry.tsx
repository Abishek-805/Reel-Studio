import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ChilledChilliHero } from "./ChilledChilliHero";
import { YoungBoyCharacter, YoungBoyPayoffScene } from "./YoungBoyCharacter";
import { TRPV1ActivationScene, TRPV1HeatComparisonScene } from "./TRPV1ScientificCutaway";
import { TrigeminalNervePathway } from "./TrigeminalNervePathway";

/**
 * 750-frame (25.0s @ 30fps) silent Owner Review Proof matching proof/v3/storyboard.json.
 * Every scene uses project-local V3 components preserving the Young Boy identity and
 * UnknownEnergy's dimensional vector illustration language.
 */
export const ChilliProofV3: React.FC = () => {
  const f = useCurrentFrame();

  if (f < 105) return <ChilledChilliHero t={f} />;
  if (f < 255) return <YoungBoyCharacter t={f - 105} />;
  if (f < 405) return <TRPV1ActivationScene t={f - 255} />;
  if (f < 525) return <TRPV1HeatComparisonScene t={f - 405} />;
  if (f < 630) return <TrigeminalNervePathway t={f - 525} />;
  return <YoungBoyPayoffScene t={f - 630} />;
};

const StillChilliLift = () => <ChilledChilliHero t={72} />;
const StillBoyCurious = () => <YoungBoyCharacter t={20} />;
const StillBoyBite = () => <YoungBoyCharacter t={62} />;
const StillBoyWince = () => <YoungBoyCharacter t={128} />;
const StillTRPV1 = () => <TRPV1ActivationScene t={110} />;
const StillHeatCompare = () => <TRPV1HeatComparisonScene t={95} />;
const StillSignal = () => <TrigeminalNervePathway t={85} />;
const StillPayoff = () => <YoungBoyPayoffScene t={105} />;

registerRoot(() => (
  <>
    <Composition
      id="ChilliProofV3"
      component={ChilliProofV3}
      durationInFrames={750}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition id="StillChilliLift" component={StillChilliLift} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StillBoyCurious" component={StillBoyCurious} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StillBoyBite" component={StillBoyBite} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StillBoyWince" component={StillBoyWince} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StillTRPV1" component={StillTRPV1} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StillHeatCompare" component={StillHeatCompare} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StillSignal" component={StillSignal} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StillPayoff" component={StillPayoff} durationInFrames={1} fps={30} width={1080} height={1920} />
  </>
));
