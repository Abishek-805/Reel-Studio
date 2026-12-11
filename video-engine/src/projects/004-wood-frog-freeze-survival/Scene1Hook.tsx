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
} from "../../animations/primitives";
import { ArticulatedWoodFrog } from "../../components/ArticulatedWoodFrog";

const SNOWFLAKES = [
  { x: 140, y: 220, r: 4, phase: 0, speed: 2.2 },
  { x: 310, y: 420, r: 5, phase: 14, speed: 1.9 },
  { x: 520, y: 180, r: 3.5, phase: 22, speed: 2.4 },
  { x: 740, y: 340, r: 5, phase: 8, speed: 2.0 },
  { x: 890, y: 520, r: 4, phase: 19, speed: 2.3 },
  { x: 240, y: 720, r: 4.5, phase: 31, speed: 1.8 },
  { x: 640, y: 690, r: 4, phase: 12, speed: 2.1 },
];

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });
  const bgShiftX = parallaxShift(progress, 0.4, 55);

  // 0..92f: live heartbeat stops as subzero frost locks in on "heart stops"; 130..180f: spring hint pulse; 175..219f: zoom to torso
  const freezeRatio = interpolate(frame, [8, 96], [0.18, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const heartPulse = frame < 92 ? interpolate(frame, [0, 68, 92], [1, 0.72, 0]) : 0;
  const breathPulse = frame < 86 ? interpolate(frame, [0, 86], [0.9, 0]) : 0;
  const springFlash =
    frame >= 130 && frame <= 182
      ? interpolate(frame, [130, 154, 182], [0, 0.85, 0], { extrapolateRight: "clamp" })
      : 0;

  const cameraScale = interpolate(frame, [0, 96, 175, 219], [1.02, 1.08, 1.08, 1.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const badgePop = springProgress(frame, fps, 0, 14, 175);
  const stoppedHeart = frame >= 92;

  return (
    <AbsoluteFill style={{ backgroundColor: "#04101e", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -60,
          transform: `translate(${bgShiftX}px, 0px) scale(${cameraScale})`,
        }}
      >
        <Img
          src={staticFile("wood-frog-freeze-survival/winter_forest_bg.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(4,16,30,0.52) 0%, rgba(7,25,44,0.18) 46%, rgba(3,12,24,0.86) 100%)",
          }}
        />
      </div>

      {/* Stage & Frog */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${cameraScale})`,
          transformOrigin: "50% 56%",
        }}
      >
        {/* Frosted forest floor moss ledge */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path
            d="M -20 1205 Q 280 1165 560 1198 T 1120 1185 L 1120 1940 L -20 1940 Z"
            fill="#081829"
            opacity={0.95}
          />
          {SNOWFLAKES.map((s, idx) => {
            const y = (s.y + frame * s.speed + s.phase * 25) % 1260;
            const x = s.x + 16 * Math.sin((frame + s.phase) * 0.06);
            return (
              <circle
                key={idx}
                cx={x}
                cy={y}
                r={s.r}
                fill="#e0f2fe"
                fillOpacity={0.72}
              />
            );
          })}
        </svg>

        {/* Warm spring glint aura foreshadowing revival */}
        {springFlash > 0 && (
          <div
            style={{
              position: "absolute",
              left: 190,
              top: 760,
              width: 700,
              height: 460,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(250,204,21,0.34) 0%, rgba(250,204,21,0) 70%)",
              opacity: springFlash,
            }}
          />
        )}

        <div style={{ position: "absolute", left: 190, top: 750 }}>
          <ArticulatedWoodFrog
            frame={frame}
            freezeRatio={freezeRatio}
            heartPulse={heartPulse}
            breathPulse={breathPulse}
            cutawayOpacity={0.95}
            iceCoverage={freezeRatio}
            scale={1.04}
          />
        </div>
      </div>

      {/* Hook Typography inside safe zone */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 72,
          right: 170,
          transform: `scale(${0.92 + 0.08 * badgePop})`,
          transformOrigin: "left top",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: springFlash > 0.25
              ? "rgba(250, 204, 21, 0.22)"
              : stoppedHeart
                ? "rgba(56, 189, 248, 0.2)"
                : "rgba(244, 63, 94, 0.22)",
            border: springFlash > 0.25
              ? "1.5px solid #facc15"
              : stoppedHeart
                ? "1.5px solid #38bdf8"
                : "1.5px solid #fb7185",
            color: springFlash > 0.25 ? "#fde047" : stoppedHeart ? "#7dd3fc" : "#fecdd3",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 14,
          }}
        >
          {springFlash > 0.25
            ? "RESTARTS IN SPRING"
            : stoppedHeart
              ? "HEARTBEAT: STOPPED"
              : "RANA SYLVATICA · WOOD FROG"}
        </div>
        <h1
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: 52,
            fontWeight: 900,
            lineHeight: 1.08,
            fontFamily: "system-ui, -apple-system, sans-serif",
            textShadow: "0 4px 20px rgba(0,0,0,0.8)",
          }}
        >
          {frame >= 174 ? "Frozen Without Dying?" : "Heart Stopped. Still Alive."}
        </h1>
      </div>
    </AbsoluteFill>
  );
};
