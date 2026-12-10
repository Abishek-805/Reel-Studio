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
  const cameraScale = interpolate(progress, [0, 1], [1.0, 1.12]);
  const bgShiftX = parallaxShift(progress, 0.4, 52);

  const rise = interpolate(frame, [0, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const octoY = interpolate(rise, [0, 1], [38, -14]) + 8 * waveCycle(frame, 52);
  const octoX = interpolate(progress, [0, 1], [-26, 18]);

  const bBeat = Math.max(0, Math.sin(frame * 0.22));
  const sBeat = Math.max(0, Math.sin(frame * 0.22 - 0.7));
  const cutawayHint = 0.25 + 0.14 * Math.sin(frame * 0.12);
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
                "linear-gradient(180deg, rgba(2,12,24,0.46) 0%, rgba(4,24,42,0.18) 48%, rgba(2,10,18,0.78) 100%)",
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
          <path
            d="M 110 1338 Q 220 1280 350 1326 M 720 1344 Q 845 1278 985 1318"
            fill="none"
            stroke="#0f2d44"
            strokeWidth={18}
            strokeLinecap="round"
          />

          {/* Subtle Rising Ocean Bubbles */}
          {BUBBLES.map((b, idx) => {
            const floatY = ((frame * 2.4 + b.phase * 18) % 380);
            return (
              <circle
                key={idx}
                cx={b.x + 10 * waveCycle(frame, 48, b.phase)}
                cy={b.y - floatY}
                r={b.r}
                fill="#67e8f9"
                fillOpacity={0.35 * (1 - floatY / 380)}
              />
            );
          })}

          <ArticulatedOctopus
            translateX={octoX}
            translateY={octoY}
            crawlPhase={frame * 0.14}
            cutawayAlpha={cutawayHint}
            branchialBeat={bBeat}
            systemicBeat={sBeat}
          />
        </svg>
      </AbsoluteFill>

      {/* Immediate Atmospheric Hook Title */}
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
            border: "2px solid rgba(56, 189, 248, 0.58)",
            borderRadius: 999,
            padding: "10px 22px",
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: "#38bdf8",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          Deep-Sea Physiology
        </div>
        <div
          style={{
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.08,
            color: "#f8fafc",
            textShadow: "0 8px 28px rgba(0, 0, 0, 0.72)",
          }}
        >
          One Heart Isn&apos;t Enough.
        </div>
      </div>
    </AbsoluteFill>
  );
};
