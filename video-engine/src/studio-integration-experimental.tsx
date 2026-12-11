import { Composition, registerRoot } from "remotion";
import { BlinkPreviewV2 } from "./projects/006-studio-experiment-blink/BlinkPreviewV2";

const StudioIntegration = () => <Composition id="StudioIntegrationBlinkV2" component={BlinkPreviewV2} width={1080} height={1920} fps={30} durationInFrames={402}/>;
registerRoot(StudioIntegration);
