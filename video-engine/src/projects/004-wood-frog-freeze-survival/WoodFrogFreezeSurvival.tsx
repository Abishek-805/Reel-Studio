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
import captionsJson from "../../../public/wood-frog-freeze-survival/narration.captions.json";
import { KineticCaptions } from "../../components/KineticCaptions";
import { Scene1Hook } from "./Scene1Hook";
import { Scene2WinterFreeze } from "./Scene2WinterFreeze";
import { Scene3CellShield } from "./Scene3CellShield";
import { Scene4SyrupProtection } from "./Scene4SyrupProtection";
import { Scene5SpringThaw } from "./Scene5SpringThaw";

const CAPTIONS = captionsJson as Caption[];

export const WoodFrogFreezeSurvival: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progressPct = Math.min(100, (frame / durationInFrames) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "#04101e" }}>
      <Audio src={staticFile("wood-frog-freeze-survival/master_audio.wav")} />

      <Series>
        <Series.Sequence durationInFrames={219}>
          <Scene1Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={273}>
          <Scene2WinterFreeze />
        </Series.Sequence>
        <Series.Sequence durationInFrames={231}>
          <Scene3CellShield />
        </Series.Sequence>
        <Series.Sequence durationInFrames={159}>
          <Scene4SyrupProtection />
        </Series.Sequence>
        <Series.Sequence durationInFrames={198}>
          <Scene5SpringThaw />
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
