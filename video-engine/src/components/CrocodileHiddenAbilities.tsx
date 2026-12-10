import React from "react";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  Series,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import captionsJson from "../../public/crocodile-hidden-abilities/narration.captions.json";
import { KineticCaptions } from "./KineticCaptions";
import { Scene1Hook } from "../scenes/Scene1Hook";
import { Scene2PalatalValve } from "../scenes/Scene2PalatalValve";
import { Scene3ToothReplacement } from "../scenes/Scene3ToothReplacement";
import { Scene4ISOSensors } from "../scenes/Scene4ISOSensors";
import { Scene5Payoff } from "../scenes/Scene5Payoff";

const CAPTIONS = captionsJson as Caption[];

export const CrocodileHiddenAbilities: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progressPct = Math.min(100, (frame / durationInFrames) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "#040b14" }}>
      <Audio src={staticFile("crocodile-hidden-abilities/master_audio.wav")} />

      <Series>
        <Series.Sequence durationInFrames={128}>
          <Scene1Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={376}>
          <Scene2PalatalValve />
        </Series.Sequence>
        <Series.Sequence durationInFrames={286}>
          <Scene3ToothReplacement />
        </Series.Sequence>
        <Series.Sequence durationInFrames={198}>
          <Scene4ISOSensors />
        </Series.Sequence>
        <Series.Sequence durationInFrames={212}>
          <Scene5Payoff />
        </Series.Sequence>
      </Series>

      {/* Subtle Top Retention Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 184,
          left: 72,
          right: 170,
          height: 6,
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.16)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: "#facc15",
          }}
        />
      </div>

      {/* Word-Synchronised Captions inside Platform Safe Zone */}
      <KineticCaptions captions={CAPTIONS} bottom={345} />
    </AbsoluteFill>
  );
};
