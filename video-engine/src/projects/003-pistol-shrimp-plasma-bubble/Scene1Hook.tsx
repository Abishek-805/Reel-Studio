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
import { ArticulatedPistolShrimp } from "../../components/ArticulatedPistolShrimp";

const DUST = [
  { x: 140, y: 1200, r: 4, phase: 0 },
  { x: 320, y: 980, r: 5, phase: 12 },
  { x: 610, y: 1120, r: 4, phase: 22 },
  { x: 820, y: 890, r: 6, phase: 7 },
  { x: 760, y: 1320, r: 4, phase: 19 },
];

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });

  // 0-42f: claw cocks wide (52 deg), 42-46f: SNAP SHUT, 110-190f: slow replay hint, 190-267f: tight claw zoom
  const clawOpenDeg = interpolate(frame, [0, 34, 42, 46, 170, 267], [38, 54, 54, 0, 0, 26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  // Micro camera recoil on snap (f46..58), then zoom toward snapping claw (f190..267)
  const recoil = frame >= 45 && frame <= 60 ? 10 * Math.sin((frame - 45) * 0.9) * Math.exp(-(frame - 45) * 0.16) : 0;
  const cameraScale = interpolate(frame, [0, 44, 115, 190, 267], [1.03, 1.08, 1.04, 1.07, 1.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const cameraShiftX = interpolate(frame, [190, 267], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const bgShiftX = parallaxShift(progress, 0.45, 70);

  // Jet + bubble sequence right at f46..98
  const bubbleProgress = interpolate(frame, [46, 68, 72], [0, 1, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const bubbleVisible = frame >= 46 && frame <= 73;
  const flashOpacity = frame >= 70 && frame <= 80 ? interpolate(frame, [70, 72, 80], [0, 0.95, 0]) : 0;
  const shockRingR = interpolate(frame, [70, 115], [16, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const shockOpacity = frame >= 70 && frame <= 118 ? interpolate(frame, [70, 74, 118], [0, 0.9, 0]) : 0;

  // Target fish stunned at f72
  const fishStunned = frame >= 72;
  const fishX = fishStunned
    ? interpolate(frame, [72, 118, 267], [760, 860, 880], { extrapolateRight: "clamp", easing: easeOutExpo })
    : interpolate(frame, [0, 72], [800, 755]);
  const fishY = fishStunned
    ? 860 + interpolate(frame, [72, 125], [0, 85], { extrapolateRight: "clamp" })
    : 860 + 10 * waveCycle(frame, 44);
  const fishTilt = fishStunned
    ? interpolate(frame, [72, 92], [0, 148], { extrapolateRight: "clamp", easing: easeOutExpo })
    : -6 * waveCycle(frame, 36);

  const badgePop = springProgress(frame, fps, 0, 14, 175);
  const debunkOpacity =
    frame >= 112
      ? interpolate(frame, [112, 126, 250, 267], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#031524", overflow: "hidden" }}>
      {/* Parallax reef floor background */}
      <div
        style={{
          position: "absolute",
          inset: -60,
          transform: `translate(${bgShiftX + recoil + cameraShiftX * 0.4}px, 0px) scale(${cameraScale})`,
        }}
      >
        <Img
          src={staticFile("pistol-shrimp-plasma-bubble/reef_floor_bg.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(2,13,24,0.48) 0%, rgba(4,24,38,0.16) 44%, rgba(2,14,24,0.82) 100%)",
          }}
        />
      </div>

      {/* Main action stage */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${cameraShiftX + recoil}px, 0px) scale(${cameraScale})`,
          transformOrigin: "54% 58%",
        }}
      >
        {/* Dark sandy seabed ledge anchoring bottom */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path
            d="M -20 1230 Q 260 1185 560 1218 T 1120 1200 L 1120 1940 L -20 1940 Z"
            fill="#071929"
            opacity={0.94}
          />
          {DUST.map((d, idx) => {
            const floatY = d.y - ((frame * 1.1 + d.phase * 14) % 240);
            return (
              <circle
                key={idx}
                cx={d.x + 12 * Math.sin((frame + d.phase) * 0.05)}
                cy={floatY}
                r={d.r}
                fill="#bae6fd"
                fillOpacity={0.35}
              />
            );
          })}
        </svg>

        {/* Articulated Pistol Shrimp */}
        <div style={{ position: "absolute", left: 68, top: 760 }}>
          <ArticulatedPistolShrimp
            frame={frame}
            clawOpenDeg={clawOpenDeg}
            scale={0.96}
            facing={1}
          />
        </div>

        {/* High-velocity water jet, hollow bubble & shockwave burst ahead of claw nozzle */}
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {frame >= 44 && frame <= 74 && (
            <g opacity={interpolate(frame, [44, 50, 74], [0, 0.9, 0])}>
              <line x1={635} y1={985} x2={745} y2={978} stroke="#7dd3fc" strokeWidth={7} strokeLinecap="round" />
              <line x1={640} y1={995} x2={730} y2={992} stroke="#e0f2fe" strokeWidth={4} strokeLinecap="round" />
            </g>
          )}
          {bubbleVisible && (
            <circle
              cx={695 + bubbleProgress * 55}
              cy={982}
              r={10 + bubbleProgress * 34}
              fill="rgba(186, 230, 253, 0.25)"
              stroke="#7dd3fc"
              strokeWidth={4}
            />
          )}
          {shockOpacity > 0 && (
            <g opacity={shockOpacity}>
              <circle
                cx={750}
                cy={982}
                r={shockRingR}
                fill="none"
                stroke="#e0f2fe"
                strokeWidth={7}
              />
              <circle
                cx={750}
                cy={982}
                r={shockRingR * 0.72}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={4}
              />
            </g>
          )}
          {flashOpacity > 0 && (
            <circle cx={750} cy={982} r={42} fill="#fef9c3" opacity={flashOpacity} />
          )}

          {/* Target reef fish */}
          <g transform={`translate(${fishX}, ${fishY}) rotate(${fishTilt})`}>
            <ellipse cx={0} cy={0} rx={52} ry={24} fill="#eab308" stroke="#422006" strokeWidth={3} />
            <polygon points="-48,0 -82,-22 -74,0 -82,22" fill="#f59e0b" stroke="#422006" strokeWidth={2.5} />
            <circle cx={28} cy={-5} r={6} fill="#0f172a" />
            <circle cx={30} cy={-7} r={2} fill="#ffffff" />
          </g>
          {fishStunned && (
            <text
              x={fishX}
              y={fishY - 46}
              textAnchor="middle"
              fill="#fde047"
              fontSize={28}
              fontWeight={900}
              fontFamily="system-ui, sans-serif"
            >
              STUNNED!
            </text>
          )}
        </svg>
      </div>

      {/* Hook typography (inside safe zones x: 72..900, y: 215..420) */}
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
            backgroundColor: frame >= 46 && frame <= 125 ? "rgba(251, 146, 60, 0.24)" : "rgba(56, 189, 248, 0.2)",
            border: frame >= 46 && frame <= 125 ? "1.5px solid #fb923c" : "1.5px solid #38bdf8",
            color: frame >= 46 && frame <= 125 ? "#fed7aa" : "#7dd3fc",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.5,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 14,
          }}
        >
          {frame >= 188
            ? "HOW DOES IT WORK?"
            : frame >= 112
              ? "NOT CLAWS HITTING"
              : "ALPHEUS PISTOL SHRIMP"}
        </div>
        <h1
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: 54,
            fontWeight: 900,
            lineHeight: 1.08,
            fontFamily: "system-ui, -apple-system, sans-serif",
            textShadow: "0 4px 20px rgba(0,0,0,0.8)",
          }}
        >
          {frame >= 112 ? "Shockwave Bubble Snap." : "1 Bubble. Instant Stun."}
        </h1>
        {debunkOpacity > 0 && (
          <div
            style={{
              marginTop: 14,
              opacity: debunkOpacity,
              display: "inline-block",
              padding: "8px 16px",
              borderRadius: 12,
              backgroundColor: "rgba(3, 18, 30, 0.86)",
              border: "1.5px solid rgba(56, 189, 248, 0.65)",
              color: "#e0f2fe",
              fontSize: 24,
              fontWeight: 800,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            Sound comes from bubble collapse — not shell impact
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
