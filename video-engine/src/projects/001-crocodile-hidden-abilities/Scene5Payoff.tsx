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
import { ArticulatedCrocodile } from "../../components/ArticulatedCrocodile";

const PILLS = [
  { label: "01 · Watertight Palatal Valve", color: "#38bdf8", start: 9 },
  { label: "02 · 4,000 Replacement Teeth", color: "#a3e635", start: 40 },
  { label: "03 · Fingertip-Sensitive Sensors", color: "#facc15", start: 67 },
];

export const Scene5Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });

  // Zoom back out smoothly toward Scene 1 framing for a natural loop
  const cameraScale = interpolate(progress, [0, 1], [1.14, 1.0]);
  const bgShiftX = parallaxShift(progress, 0.4, 55);
  const crocGlideX = interpolate(progress, [0, 1], [-85, 0]);
  const crocGlideY = interpolate(progress, [0, 1], [48, -12]) + 3.5 * waveCycle(frame, 60);
  const tailSweep = 16 * waveCycle(frame, 44);
  const badgePop = springProgress(frame, fps, 0, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#040b14", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: cameraScale, transformOrigin: "540px 1020px" }}>
        <AbsoluteFill style={{ translate: `${bgShiftX}px 0px`, scale: 1.08 }}>
          <Img
            src={staticFile("crocodile-hidden-abilities/swamp_dusk_bg.png")}
            style={{ width: 1080, height: 1920, objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(4,11,20,0.48) 0%, rgba(8,28,36,0.2) 45%, rgba(4,14,22,0.78) 100%)",
            }}
          />
        </AbsoluteFill>

        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="s5Water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#020b10" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          <ArticulatedCrocodile
            translateX={crocGlideX}
            translateY={crocGlideY}
            tailSwing={tailSweep}
            showLimbs
          />

          <rect x={0} y={1045} width={1080} height={875} fill="url(#s5Water)" />
          <path
            d={`M -60 1045 Q ${240 + 24 * waveCycle(frame, 60)} 1033 540 1046 T 1140 1042`}
            fill="none"
            stroke="#5eead4"
            strokeWidth={4}
            strokeOpacity={0.8}
          />
        </svg>
      </AbsoluteFill>

      {/* Summary Recap Pills */}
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
                backgroundColor: "rgba(5, 16, 26, 0.9)",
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
          backgroundColor: "rgba(5, 16, 26, 0.88)",
          border: "2px solid rgba(94, 234, 212, 0.55)",
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: "#5eead4",
          textTransform: "uppercase",
        }}
      >
        Living Stealth Machine
      </div>
    </AbsoluteFill>
  );
};
