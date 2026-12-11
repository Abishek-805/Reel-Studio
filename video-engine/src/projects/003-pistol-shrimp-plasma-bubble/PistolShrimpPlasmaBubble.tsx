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
import captionsJson from "../../../public/pistol-shrimp-plasma-bubble/narration.captions.json";
import { KineticCaptions } from "../../components/KineticCaptions";
import { Scene1Hook } from "./Scene1Hook";
import { Scene2PlungerJet } from "./Scene2PlungerJet";
import { Scene3CavitationBubble } from "./Scene3CavitationBubble";
import { Scene4CollapseFlash } from "./Scene4CollapseFlash";
import { Scene5Payoff } from "./Scene5Payoff";

const CAPTIONS = captionsJson as Caption[];

export const PistolShrimpPlasmaBubble: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progressPct = Math.min(100, (frame / durationInFrames) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16" }}>
      <Audio src={staticFile("pistol-shrimp-plasma-bubble/master_audio.wav")} />

      <Series>
        <Series.Sequence durationInFrames={348}>
          <Scene1Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={177}>
          <Scene2PlungerJet />
        </Series.Sequence>
        <Series.Sequence durationInFrames={141}>
          <Scene3CavitationBubble />
        </Series.Sequence>
        <Series.Sequence durationInFrames={249}>
          <Scene4CollapseFlash />
        </Series.Sequence>
        <Series.Sequence durationInFrames={165}>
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
