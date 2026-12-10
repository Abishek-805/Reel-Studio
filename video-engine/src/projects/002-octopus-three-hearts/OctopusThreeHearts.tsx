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
import captionsJson from "../../../public/octopus-three-hearts/narration.captions.json";
import { KineticCaptions } from "../../components/KineticCaptions";
import { Scene1Hook } from "./Scene1Hook";
import { Scene3ThreeHearts as Scene2ThreeHeartsFast } from "./Scene3ThreeHearts";
import { Scene2CopperBlood as Scene3BlueBloodFast } from "./Scene2CopperBlood";
import { Scene4JetPause } from "./Scene4JetPause";
import { Scene5Payoff } from "./Scene5Payoff";

const CAPTIONS = captionsJson as Caption[];

export const OctopusThreeHearts: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progressPct = Math.min(100, (frame / durationInFrames) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16" }}>
      <Audio src={staticFile("octopus-three-hearts/master_audio.wav")} />

      <Series>
        <Series.Sequence durationInFrames={236}>
          <Scene1Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={239}>
          <Scene2ThreeHeartsFast />
        </Series.Sequence>
        <Series.Sequence durationInFrames={231}>
          <Scene3BlueBloodFast />
        </Series.Sequence>
        <Series.Sequence durationInFrames={317}>
          <Scene4JetPause />
        </Series.Sequence>
        <Series.Sequence durationInFrames={177}>
          <Scene5Payoff />
        </Series.Sequence>
      </Series>

      {/* Top Retention Progress Bar */}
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
            backgroundColor: "#38bdf8",
          }}
        />
      </div>

      {/* Word-Synchronised Captions */}
      <KineticCaptions captions={CAPTIONS} bottom={345} highlightColor="#38bdf8" />
    </AbsoluteFill>
  );
};
