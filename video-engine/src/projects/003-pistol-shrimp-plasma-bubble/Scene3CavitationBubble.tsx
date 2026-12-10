import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { easeInOutCubic, easeOutExpo, waveCycle } from "../../animations/primitives";

export const Scene3CavitationBubble: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.18], {
    easing: easeInOutCubic,
  });

  // Beat 1 (0..62f): Low pressure drops inside jet stream -> Beat 2 (62..138f): Bubble tears open & swells!
  const bubbleGrow = interpolate(frame, [45, 118, 138], [0, 1, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const bubbleRadius = 12 + 128 * bubbleGrow;
  const pressureDropRatio = interpolate(frame, [0, 75], [0.9, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  const pulse = 1 + 0.03 * waveCycle(frame, 20);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020c1a", overflow: "hidden" }}>
      <Img
        src={staticFile("pistol-shrimp-plasma-bubble/hydro_abyss_bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.78,
          transform: `scale(${zoom})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 52% 54%, rgba(56,189,248,0.22) 0%, rgba(2,10,20,0.88) 78%)",
        }}
      />

      {/* Macro hydrodynamic flow & nucleating cavitation cavity */}
      <svg
        width={1080}
        height={1920}
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "54% 55%",
        }}
      >
        <defs>
          <radialGradient id="vaporCore" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.92" />
            <stop offset="38%" stopColor="#7dd3fc" stopOpacity="0.34" />
            <stop offset="85%" stopColor="#0284c7" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.72" />
          </radialGradient>
        </defs>

        {/* Jet shear streamlines curving around expanding bubble */}
        {[-110, -68, -28, 28, 68, 110].map((dy, idx) => {
          const offset = (frame * 14 + idx * 45) % 900;
          const deflect = Math.sign(dy || 1) * (bubbleRadius * 0.65);
          return (
            <path
              key={idx}
              d={`M ${80} ${1020 + dy} Q 540 ${1020 + dy + deflect}, 1000 ${1020 + dy}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth={3.5}
              strokeDasharray="36 24"
              strokeDashoffset={-offset}
              strokeOpacity={0.55}
            />
          );
        })}

        {/* Outward tension shear arrows tearing water apart */}
        {frame >= 18 && frame <= 110 && (
          <g
            opacity={interpolate(frame, [18, 35, 95, 110], [0, 0.9, 0.9, 0])}
            stroke="#fb923c"
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
          >
            <line x1={540} y1={1020 - bubbleRadius - 18} x2={540} y2={1020 - bubbleRadius - 72} />
            <polyline points={`${528},${1020 - bubbleRadius - 56} 540,${1020 - bubbleRadius - 72} ${552},${1020 - bubbleRadius - 56}`} />
            <line x1={540} y1={1020 + bubbleRadius + 18} x2={540} y2={1020 + bubbleRadius + 72} />
            <polyline points={`${528},${1020 + bubbleRadius + 56} 540,${1020 + bubbleRadius + 72} ${552},${1020 + bubbleRadius + 56}`} />
          </g>
        )}

        {/* Expanding hollow vapor cavitation bubble */}
        <g transform={`translate(540, 1020) scale(${pulse})`}>
          <circle r={bubbleRadius + 24} fill="#38bdf8" fillOpacity={0.1} />
          <circle
            r={bubbleRadius}
            fill="url(#vaporCore)"
            stroke="#e0f2fe"
            strokeWidth={4.5}
          />
          {/* Specular crescent highlight */}
          <path
            d={`M ${-bubbleRadius * 0.55} ${-bubbleRadius * 0.25} A ${bubbleRadius * 0.68} ${bubbleRadius * 0.68} 0 0 1 ${-bubbleRadius * 0.12} ${-bubbleRadius * 0.62}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.78}
          />
          <text
            x={0}
            y={8}
            textAnchor="middle"
            fill="#e0f2fe"
            fontSize={24}
            fontWeight={900}
            letterSpacing={1.4}
            fontFamily="system-ui, sans-serif"
            opacity={bubbleGrow}
          >
            VAPOR CAVITY
          </text>
        </g>
      </svg>

      {/* Minimalist qualitative pressure bar (no unverified numerical psi/Pa claims) */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 72,
          right: 170,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: "1.5px solid #38bdf8",
            color: "#7dd3fc",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 18,
          }}
        >
          STEP 2 · CAVITATION DROP
        </div>

        <h2
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: 44,
            fontWeight: 900,
            fontFamily: "system-ui, sans-serif",
            textShadow: "0 4px 16px rgba(0,0,0,0.65)",
          }}
        >
          Water Rips Into a Bubble
        </h2>

        <div style={{ marginTop: 20, maxWidth: 500 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: "#cbd5e1",
              fontSize: 22,
              fontWeight: 800,
              fontFamily: "system-ui, sans-serif",
              marginBottom: 8,
            }}
          >
            <span>JET WATER PRESSURE</span>
            <span style={{ color: pressureDropRatio < 0.3 ? "#fb923c" : "#38bdf8" }}>
              {pressureDropRatio < 0.3 ? "EXTREME LOW" : "DROPPING"}
            </span>
          </div>
          <div
            style={{
              height: 16,
              borderRadius: 999,
              backgroundColor: "rgba(15, 23, 42, 0.78)",
              border: "1.5px solid rgba(148, 163, 184, 0.45)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${pressureDropRatio * 100}%`,
                height: "100%",
                backgroundColor: pressureDropRatio < 0.3 ? "#fb923c" : "#38bdf8",
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
