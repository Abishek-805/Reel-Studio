import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  easeInOutCubic,
  parallaxShift,
  springProgress,
  waveCycle,
} from "../../animations/primitives";
import { ArticulatedOctopus } from "../../components/ArticulatedOctopus";

export const Scene5Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });

  // Ease smoothly back toward opening ocean framing
  const cameraScale = interpolate(progress, [0, 1], [1.1, 1.0]);
  const bgShiftX = parallaxShift(progress, 0.4, 52);

  const octoX = interpolate(progress, [0, 1], [-18, 0]);
  const octoY = interpolate(progress, [0, 1], [-14, 12]) + 6 * waveCycle(frame, 52);

  const bBeat = Math.max(0, Math.sin(frame * 0.25));
  const sBeat = Math.max(0, Math.sin(frame * 0.25 - 0.7));

  const titlePop = springProgress(frame, fps, 2, 14, 175);
  const punchPop = springProgress(frame, fps, 102, 14, 175);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020c18", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: cameraScale, transformOrigin: "540px 1040px" }}>
        <AbsoluteFill style={{ translate: `${bgShiftX}px 0px`, scale: 1.08 }}>
          <Img
            src={staticFile("octopus-three-hearts/ocean_seabed_bg.png")}
            style={{ width: 1080, height: 1920, objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,12,24,0.48) 0%, rgba(4,24,42,0.22) 48%, rgba(2,10,18,0.8) 100%)",
            }}
          />
        </AbsoluteFill>

        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <path
            d="M -40 1375 Q 240 1312 520 1338 Q 810 1362 1120 1308 L 1120 1920 L -40 1920 Z"
            fill="#071928"
            stroke="#1e3a5f"
            strokeOpacity={0.5}
            strokeWidth={3}
          />
          <ArticulatedOctopus
            translateX={octoX}
            translateY={octoY}
            scale={1.06}
            crawlPhase={frame * 0.16}
            cutawayAlpha={0.85}
            branchialBeat={bBeat}
            systemicBeat={sBeat}
          />
        </svg>
      </AbsoluteFill>

      {/* Crisp Non-Dashboard Memorable Closing Beat */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 72,
          right: 170,
          scale: 0.92 + 0.08 * titlePop,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "rgba(4, 16, 28, 0.88)",
            border: "2px solid rgba(56, 189, 248, 0.58)",
            borderRadius: 999,
            padding: "10px 22px",
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: "#38bdf8",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Three Hearts · Blue Blood
        </div>

        <div
          style={{
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 58,
            fontWeight: 900,
            lineHeight: 1.1,
            color: "#f8fafc",
            textShadow: "0 8px 28px rgba(0, 0, 0, 0.72)",
          }}
        >
          {frame >= 102 ? "Nature Is Strange." : "Built For The Deep."}
        </div>

        {frame >= 102 && (
          <div
            style={{
              marginTop: 12,
              fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
              fontSize: 28,
              fontWeight: 700,
              color: "#facc15",
              scale: 0.94 + 0.06 * punchPop,
            }}
          >
            Three hearts — yet crawling wins.
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
