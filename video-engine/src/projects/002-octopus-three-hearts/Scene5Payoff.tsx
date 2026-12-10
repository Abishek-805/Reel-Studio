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

const PILLS = [
  { label: "01 · 2 Gill + 1 Systemic Heart", color: "#38bdf8", start: 10 },
  { label: "02 · Copper-Blue Hemocyanin", color: "#67e8f9", start: 46 },
  { label: "03 · Crawls to Save Stamina", color: "#facc15", start: 84 },
];

export const Scene5Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });

  // Ease back to Scene 1 camera framing for smooth loop
  const cameraScale = interpolate(progress, [0, 1], [1.11, 1.0]);
  const bgShiftX = parallaxShift(progress, 0.4, 52);

  // Settle smoothly from swim posture into steady seafloor crawling
  const settlePose = interpolate(frame, [0, 48], [0.55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const octoX = interpolate(progress, [0, 1], [-55, 0]);
  const octoY = interpolate(progress, [0, 1], [-36, -14]) + 6 * waveCycle(frame, 52);

  const bBeat = Math.max(0, Math.sin(frame * 0.22));
  const sBeat = Math.max(0, Math.sin(frame * 0.22 - 0.7));
  const badgePop = springProgress(frame, fps, 0, 18, 160);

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
            crawlPhase={frame * 0.14}
            swimPose={settlePose}
            cutawayAlpha={0.58}
            branchialBeat={bBeat}
            systemicBeat={sBeat}
          />
        </svg>
      </AbsoluteFill>

      {/* Summary Takeaway Pills */}
      <div
        style={{
          position: "absolute",
          top: 345,
          left: 72,
          right: 170,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {PILLS.map((pill, idx) => {
          const pop = springProgress(frame, fps, pill.start, 16, 160);
          return (
            <div
              key={idx}
              style={{
                backgroundColor: "rgba(5, 16, 28, 0.9)",
                border: `2px solid ${pill.color}`,
                borderRadius: 18,
                padding: "18px 26px",
                fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
                fontSize: 30,
                fontWeight: 800,
                color: pill.color,
                opacity: pop,
                scale: 0.92 + 0.08 * pop,
                boxShadow: "0 12px 28px rgba(0, 0, 0, 0.5)",
              }}
            >
              {pill.label}
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          scale: 0.92 + 0.08 * badgePop,
          backgroundColor: "rgba(4, 16, 28, 0.88)",
          border: "2px solid rgba(56, 189, 248, 0.58)",
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: "#38bdf8",
          textTransform: "uppercase",
        }}
      >
        Built to Crawl · Engineered for the Deep
      </div>
    </AbsoluteFill>
  );
};
