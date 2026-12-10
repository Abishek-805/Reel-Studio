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
  springProgress,
  waveCycle,
} from "../../animations/primitives";

const ICE_CRYSTALS = [
  { x: 180, y: 690, r: 10 },
  { x: 860, y: 740, r: 12 },
  { x: 250, y: 1180, r: 9 },
  { x: 790, y: 1150, r: 11 },
  { x: 520, y: 640, r: 8 },
];

export const Scene2CopperBlood: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    easing: easeInOutCubic,
  });

  // Vivid electric blue surge right on "flows bright electric blue" (~frame 82..130)
  const copperTurn = interpolate(frame, [62, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  // Cold-water visual cue at ~140..231 ("made for freezing deep water")
  const frostGlow = interpolate(frame, [142, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const badgePop = springProgress(frame, fps, 0, 14, 175);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: zoom, transformOrigin: "540px 920px" }}>
        <AbsoluteFill>
          <Img
            src={staticFile("octopus-three-hearts/deep_abyss_bg.png")}
            style={{ width: 1080, height: 1920, objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,11,22,0.56) 0%, rgba(4,20,36,0.34) 52%, rgba(2,9,18,0.84) 100%)",
            }}
          />
        </AbsoluteFill>

        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <radialGradient id="s2BgGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#051c33" stopOpacity="0.88" />
              <stop offset="75%" stopColor="#041526" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#020b16" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="redCellGrad" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="55%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>
            <radialGradient id="blueCellGrad" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="55%" stopColor={copperTurn > 0.25 ? "#0ea5e9" : "#64748b"} />
              <stop offset="100%" stopColor="#0c4a6e" />
            </radialGradient>
          </defs>

          <ellipse cx={500} cy={920} rx={440} ry={340} fill="url(#s2BgGlow)" />

          {/* Left: Human Iron Hemoglobin */}
          <g transform={`translate(295, ${865 + 8 * waveCycle(frame, 48)})`} opacity={1 - frostGlow * 0.45}>
            <circle cx={0} cy={0} r={126} fill="#3f0d1c" fillOpacity={0.35} stroke="#fb7185" strokeOpacity={0.45} strokeWidth={2.5} />
            <circle cx={0} cy={0} r={88} fill="url(#redCellGrad)" stroke="#fecdd3" strokeWidth={2.5} />
            {[0, 90, 180, 270].map((deg, idx) => {
              const rad = ((deg + frame * 1.8) * Math.PI) / 180;
              return (
                <circle
                  key={idx}
                  cx={Math.cos(rad) * 108}
                  cy={Math.sin(rad) * 108}
                  r={11}
                  fill="#fda4af"
                  stroke="#ffffff"
                  strokeWidth={1.8}
                />
              );
            })}
            <text x={0} y={12} textAnchor="middle" fill="#ffffff" fontSize={44} fontWeight={900} fontFamily="system-ui, sans-serif">
              Fe²⁺
            </text>
          </g>

          {/* Right: Octopus Copper Hemocyanin turning Electric Blue */}
          <g transform={`translate(715, ${865 + 8 * waveCycle(frame, 48, 22)})`}>
            <circle
              cx={0}
              cy={0}
              r={138 + 10 * copperTurn}
              fill="#0ea5e9"
              fillOpacity={0.18 + 0.34 * copperTurn}
              stroke="#38bdf8"
              strokeOpacity={0.55 + 0.45 * copperTurn}
              strokeWidth={3.5}
            />
            <circle cx={0} cy={0} r={96} fill="url(#blueCellGrad)" stroke="#e0f2fe" strokeWidth={3} />
            {[0, 72, 144, 216, 288].map((deg, idx) => {
              const rad = ((deg - frame * 2.1) * Math.PI) / 180;
              return (
                <circle
                  key={idx}
                  cx={Math.cos(rad) * 116}
                  cy={Math.sin(rad) * 116}
                  r={11}
                  fill="#67e8f9"
                  stroke="#e0f2fe"
                  strokeWidth={1.8}
                />
              );
            })}
            <text x={0} y={12} textAnchor="middle" fill="#ffffff" fontSize={44} fontWeight={900} fontFamily="system-ui, sans-serif">
              Cu⁺
            </text>
          </g>

          {/* Pulsing Blood Flow Ribbons below */}
          <path
            d="M 150 1125 Q 295 1080 440 1125"
            fill="none"
            stroke="#fb7185"
            strokeWidth={16}
            strokeLinecap="round"
            strokeOpacity={0.85 - frostGlow * 0.4}
          />
          <path
            d="M 565 1125 Q 715 1080 865 1125"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={18}
            strokeLinecap="round"
            strokeOpacity={0.4 + 0.6 * copperTurn}
          />
          <path
            d="M 565 1125 Q 715 1080 865 1125"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth={6}
            strokeDasharray="18 22"
            strokeDashoffset={-frame * 8}
            strokeLinecap="round"
            opacity={copperTurn}
          />

          {/* Freezing Deep-Water Frost Shimmer (Frames 142..231) */}
          {frostGlow > 0.05 && (
            <g opacity={frostGlow}>
              {ICE_CRYSTALS.map((c, idx) => (
                <g key={idx} transform={`translate(${c.x}, ${c.y + 8 * waveCycle(frame, 40, idx * 9)})`}>
                  <path
                    d={`M 0 ${-c.r} L 0 ${c.r} M ${-c.r} 0 L ${c.r} 0 M ${-c.r * 0.7} ${-c.r * 0.7} L ${c.r * 0.7} ${c.r * 0.7} M ${c.r * 0.7} ${-c.r * 0.7} L ${-c.r * 0.7} ${c.r * 0.7}`}
                    stroke="#bae6fd"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </g>
          )}
        </svg>
      </AbsoluteFill>

      {/* Minimal Floating Labels (No Boxy Dashboard) */}
      <div
        style={{
          position: "absolute",
          left: 115,
          top: 545,
          width: 360,
          textAlign: "center",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 900, color: "#fb7185" }}>HUMAN · IRON</div>
        <div style={{ fontSize: 23, fontWeight: 600, color: "#cbd5e1", marginTop: 4 }}>
          Turns blood red
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 530,
          top: 545,
          width: 365,
          textAlign: "center",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 900, color: "#38bdf8" }}>OCTOPUS · COPPER</div>
        <div style={{ fontSize: 23, fontWeight: 600, color: "#e0f2fe", marginTop: 4 }}>
          {frostGlow > 0.35 ? "Works in freezing depths" : "Flows electric blue"}
        </div>
      </div>

      {/* Scene Badge */}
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
        Blue Copper Blood
      </div>
    </AbsoluteFill>
  );
};
