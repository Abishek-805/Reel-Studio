import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { easeInOutCubic, easeOutExpo } from "../../animations/primitives";
import { ArticulatedPistolShrimp } from "../../components/ArticulatedPistolShrimp";

export const Scene5Payoff: React.FC = () => {
  const frame = useCurrentFrame();

  // Beat 1 (0..82f): Core temperature callout (>5,000 K inside microscopic bubble flash)
  // Beat 2 (82..171f): Smooth transition back to reef burrow as pistol shrimp secures stunned prey
  const isCoreBeat = frame < 82;
  const pullFade = interpolate(frame, [74, 96], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const shrimpAdvanceX = interpolate(frame, [82, 165], [-30, 145], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const cameraScale = interpolate(frame, [0, 82, 171], [1.14, 1.05, 1.0], {
    easing: easeInOutCubic,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#021220", overflow: "hidden" }}>
      {/* Seamless blend from deep macro chamber back to coral reef seafloor */}
      <Img
        src={staticFile("pistol-shrimp-plasma-bubble/hydro_abyss_bg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: (1 - pullFade) * 0.78,
        }}
      />
      <Img
        src={staticFile("pistol-shrimp-plasma-bubble/reef_floor_bg.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: pullFade,
          transform: `scale(${cameraScale})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(2,13,24,0.62) 0%, rgba(4,24,38,0.22) 48%, rgba(2,12,22,0.84) 100%)",
        }}
      />

      {/* Beat 1: Core Temperature Highlight (verified >5,000 K inside bubble) */}
      {pullFade < 0.98 && (
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", inset: 0, opacity: 1 - pullFade }}
        >
          <defs>
            <radialGradient id="coreHeatGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#fde047" />
              <stop offset="72%" stopColor="#f97316" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={540} cy={1010} r={145} fill="url(#coreHeatGlow)" />
          <circle
            cx={540}
            cy={1010}
            r={165}
            fill="none"
            stroke="#fb923c"
            strokeWidth={3.5}
            strokeDasharray="10 10"
          />
          <text
            x={540}
            y={782}
            textAnchor="middle"
            fill="#fde047"
            fontSize={44}
            fontWeight={900}
            fontFamily="system-ui, sans-serif"
          >
            &gt; 5,000 K CORE
          </text>
          <text
            x={540}
            y={826}
            textAnchor="middle"
            fill="#e0f2fe"
            fontSize={24}
            fontWeight={700}
            fontFamily="system-ui, sans-serif"
          >
            Inside the microscopic bubble flash
          </text>
        </svg>
      )}

      {/* Beat 2: Reef seafloor ambush payoff */}
      {pullFade > 0.05 && (
        <div style={{ position: "absolute", inset: 0, opacity: pullFade }}>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <path
              d="M -20 1230 Q 260 1185 560 1218 T 1120 1200 L 1120 1940 L -20 1940 Z"
              fill="#071929"
              opacity={0.95}
            />
            {/* Expanding echo rings fading out over stunned reef fish */}
            <g transform="translate(825, 1020) rotate(155)">
              <ellipse cx={0} cy={0} rx={52} ry={24} fill="#eab308" stroke="#422006" strokeWidth={3} />
              <polygon points="-48,0 -82,-22 -74,0 -82,22" fill="#f59e0b" stroke="#422006" strokeWidth={2.5} />
              <circle cx={28} cy={-5} r={6} fill="#0f172a" />
            </g>
          </svg>
          <div style={{ position: "absolute", left: 48 + shrimpAdvanceX, top: 790 }}>
            <ArticulatedPistolShrimp frame={frame} clawOpenDeg={6} scale={0.94} facing={1} />
          </div>
        </div>
      )}

      {/* Closing UnknownEnergy header */}
      <div style={{ position: "absolute", top: 215, left: 72, right: 170 }}>
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: isCoreBeat ? "rgba(250, 204, 21, 0.2)" : "rgba(56, 189, 248, 0.2)",
            border: isCoreBeat ? "1.5px solid #facc15" : "1.5px solid #38bdf8",
            color: isCoreBeat ? "#fde047" : "#7dd3fc",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 14,
          }}
        >
          {isCoreBeat ? "EXTREME CAVITATION ENERGY" : "PHYSICS OVER BRUTE FORCE"}
        </div>
        <h2
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: 50,
            fontWeight: 900,
            lineHeight: 1.08,
            fontFamily: "system-ui, sans-serif",
            textShadow: "0 4px 18px rgba(0,0,0,0.8)",
          }}
        >
          {isCoreBeat ? "Hotter Inside Than 5,000 K" : "One Snap. Pure Physics."}
        </h2>
      </div>
    </AbsoluteFill>
  );
};
