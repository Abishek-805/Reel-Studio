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
  easeOutExpo,
  parallaxShift,
  springProgress,
  waveCycle,
} from "../../animations/primitives";
import { ArticulatedOctopus } from "../../components/ArticulatedOctopus";

const BUBBLES = [
  { x: 180, y: 1280, r: 6, phase: 0 },
  { x: 310, y: 1120, r: 4, phase: 12 },
  { x: 760, y: 1220, r: 7, phase: 25 },
  { x: 860, y: 980, r: 5, phase: 8 },
  { x: 460, y: 890, r: 4, phase: 18 },
];

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });

  // Dynamic camera push -> jet burst pullback -> chest zoom on question
  const cameraScale = interpolate(frame, [0, 58, 120, 190, 236], [1.02, 1.12, 1.05, 1.08, 1.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const bgShiftX = parallaxShift(progress, 0.45, 65);

  // Beat 1 (0..55): 3 hearts glowing on seabed -> Beat 2 (55..115): Sudden siphon jet burst!
  const swimPose = interpolate(frame, [52, 96, 190, 230], [0, 1, 0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const jetBlast = frame >= 60 && frame <= 165 ? 0.65 + 0.35 * Math.sin(frame * 0.38) : 0;
  const jetSurgeX = interpolate(frame, [56, 150, 230], [0, 85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const octoY = interpolate(frame, [0, 48, 120, 230], [20, -18, -75, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) + 6 * waveCycle(frame, 50);

  // Beat 3 (108..195): Main heart pauses during jet swim ("its main heart can actually stop beating")
  const mainHeartPaused = frame >= 108 && frame <= 198;
  const bBeat = Math.max(0, Math.sin(frame * 0.3));
  const sBeat = mainHeartPaused ? 0 : Math.max(0, Math.sin(frame * 0.3 - 0.8));

  const badgePop = springProgress(frame, fps, 0, 14, 175);
  const pausePop = springProgress(frame, fps, 108, 14, 180);
  const questionPhase = frame >= 194;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020c18", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: cameraScale, transformOrigin: "540px 980px" }}>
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
                "linear-gradient(180deg, rgba(2,12,24,0.44) 0%, rgba(4,24,42,0.18) 48%, rgba(2,10,18,0.8) 100%)",
            }}
          />
        </AbsoluteFill>

        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          {/* Ambient Volcanic Seabed Shelf */}
          <path
            d="M -40 1375 Q 240 1312 520 1338 Q 810 1362 1120 1308 L 1120 1920 L -40 1920 Z"
            fill="#071928"
            stroke="#1e3a5f"
            strokeOpacity={0.5}
            strokeWidth={3}
          />

          {BUBBLES.map((b, idx) => {
            const floatY = (frame * 3.0 + b.phase * 18) % 380;
            return (
              <circle
                key={idx}
                cx={b.x + 10 * waveCycle(frame, 48, b.phase)}
                cy={b.y - floatY}
                r={b.r}
                fill="#67e8f9"
                fillOpacity={0.38 * (1 - floatY / 380)}
              />
            );
          })}

          <ArticulatedOctopus
            translateX={jetSurgeX}
            translateY={octoY}
            scale={1.06}
            crawlPhase={frame * 0.18}
            swimPose={swimPose}
            cutawayAlpha={0.88}
            branchialBeat={bBeat}
            systemicBeat={sBeat}
            systemicPaused={mainHeartPaused}
            jetBlast={jetBlast}
          />
        </svg>
      </AbsoluteFill>

      {/* Immediate Hook Title */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          right: 170,
          scale: 0.92 + 0.08 * badgePop,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "rgba(4, 16, 28, 0.88)",
            border: `2px solid ${mainHeartPaused ? "#f97316" : "rgba(56, 189, 248, 0.58)"}`,
            borderRadius: 999,
            padding: "10px 22px",
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: mainHeartPaused ? "#fb923c" : "#38bdf8",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          {questionPhase ? "Why Three Hearts?" : mainHeartPaused ? "Main Heart Pauses Mid-Swim" : "3 Hearts · 1 Stops"}
        </div>
        <div
          style={{
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 62,
            fontWeight: 900,
            lineHeight: 1.08,
            color: "#f8fafc",
            textShadow: "0 8px 28px rgba(0, 0, 0, 0.72)",
          }}
        >
          {questionPhase ? "Why Does It Need Three?" : "3 Hearts. 1 Can Stop."}
        </div>

        {mainHeartPaused && (
          <div
            style={{
              marginTop: 18,
              display: "inline-block",
              backgroundColor: "rgba(124, 45, 18, 0.9)",
              border: "2px solid #f97316",
              borderRadius: 14,
              padding: "10px 20px",
              fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
              fontSize: 25,
              fontWeight: 800,
              color: "#fed7aa",
              scale: 0.9 + 0.1 * pausePop,
            }}
          >
            SYSTEMIC HEART: PAUSED
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
