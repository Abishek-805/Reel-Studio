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

export const Scene2CopperBlood: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Beat A (0..188): Iron-Red Hemoglobin vs Copper-Blue Hemocyanin
  // Beat B (188..399): Cold low-O2 abyss efficiency vs lower capacity -> rising pumping pressure
  const beatTransition = interpolate(frame, [175, 208], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const bgDriftY = interpolate(frame, [0, durationInFrames], [0, -55]);
  const copperTurn = interpolate(frame, [105, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const pressureRise = interpolate(frame, [215, 345], [0.22, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const badgePop = springProgress(frame, fps, 0, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020b16", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: 1.1, translate: `0px ${bgDriftY}px` }}>
        <Img
          src={staticFile("octopus-three-hearts/deep_abyss_bg.png")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(2,11,22,0.58) 0%, rgba(4,20,36,0.34) 52%, rgba(2,9,18,0.84) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* BEAT A: Unboxed Iron vs Copper Blood Molecule Comparison */}
      <AbsoluteFill style={{ opacity: 1 - beatTransition }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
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
              <stop offset="55%" stopColor={copperTurn > 0.3 ? "#0ea5e9" : "#64748b"} />
              <stop offset="100%" stopColor="#0c4a6e" />
            </radialGradient>
          </defs>

          <ellipse cx={500} cy={920} rx={440} ry={340} fill="url(#s2BgGlow)" />

          {/* Left: Human Iron Hemoglobin */}
          <g transform={`translate(300, ${845 + 8 * waveCycle(frame, 55)})`}>
            <circle cx={0} cy={0} r={126} fill="#3f0d1c" fillOpacity={0.35} stroke="#fb7185" strokeOpacity={0.45} strokeWidth={2.5} />
            <circle cx={0} cy={0} r={88} fill="url(#redCellGrad)" stroke="#fecdd3" strokeWidth={2.5} />
            {/* Orbiting O2 molecules */}
            {[0, 90, 180, 270].map((deg, idx) => {
              const rad = ((deg + frame * 1.4) * Math.PI) / 180;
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

          {/* Right: Octopus Copper Hemocyanin */}
          <g transform={`translate(715, ${845 + 8 * waveCycle(frame, 55, 22)})`}>
            <circle
              cx={0}
              cy={0}
              r={136}
              fill="#0c4a6e"
              fillOpacity={0.28 + 0.35 * copperTurn}
              stroke="#38bdf8"
              strokeOpacity={0.55 + 0.35 * copperTurn}
              strokeWidth={3}
            />
            <circle cx={0} cy={0} r={92} fill="url(#blueCellGrad)" stroke="#bae6fd" strokeWidth={3} />
            {[0, 72, 144, 216, 288].map((deg, idx) => {
              const rad = ((deg - frame * 1.6) * Math.PI) / 180;
              return (
                <circle
                  key={idx}
                  cx={Math.cos(rad) * 114}
                  cy={Math.sin(rad) * 114}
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

          {/* Blood Flow Ribbons below molecules */}
          <path
            d="M 160 1120 Q 300 1075 440 1120"
            fill="none"
            stroke="#fb7185"
            strokeWidth={18}
            strokeLinecap="round"
            strokeOpacity={0.85}
          />
          <path
            d="M 575 1120 Q 715 1075 855 1120"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={18}
            strokeLinecap="round"
            strokeOpacity={0.45 + 0.55 * copperTurn}
          />
        </svg>

        {/* Clean Uncluttered Comparison Labels */}
        <div
          style={{
            position: "absolute",
            left: 100,
            top: 525,
            width: 380,
            textAlign: "center",
            backgroundColor: "rgba(6, 15, 28, 0.88)",
            border: "2px solid #fb7185",
            borderRadius: 18,
            padding: "14px 18px",
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 900, color: "#fb7185", fontFamily: "system-ui, sans-serif" }}>
            HUMAN · IRON
          </div>
          <div style={{ fontSize: 23, fontWeight: 600, color: "#e2e8f0", fontFamily: "system-ui, sans-serif", marginTop: 2 }}>
            Hemoglobin turns blood red
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 508,
            top: 525,
            width: 382,
            textAlign: "center",
            backgroundColor: "rgba(6, 15, 28, 0.88)",
            border: "2px solid #38bdf8",
            borderRadius: 18,
            padding: "14px 18px",
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 900, color: "#38bdf8", fontFamily: "system-ui, sans-serif" }}>
            OCTOPUS · COPPER
          </div>
          <div style={{ fontSize: 23, fontWeight: 600, color: "#e2e8f0", fontFamily: "system-ui, sans-serif", marginTop: 2 }}>
            Hemocyanin turns blood blue
          </div>
        </div>
      </AbsoluteFill>

      {/* BEAT B: Cold-Water Advantage vs Lower O2 Capacity -> Gill Pressure Drop */}
      <AbsoluteFill style={{ opacity: beatTransition }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs>
            <linearGradient id="pressureFill" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="65%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
          </defs>

          <ellipse cx={500} cy={920} rx={440} ry={340} fill="url(#s2BgGlow)" />

          {/* Left Section: O2 Capacity Bar Comparison */}
          <text x={115} y={585} fill="#e2e8f0" fontSize={28} fontWeight={800} fontFamily="system-ui, sans-serif">
            OXYGEN CARRIED PER DROP
          </text>
          <rect x={115} y={615} width={495} height={46} rx={14} fill="#1e293b" />
          <rect x={115} y={615} width={460} height={46} rx={14} fill="#fb7185" />
          <text x={135} y={646} fill="#ffffff" fontSize={23} fontWeight={800} fontFamily="system-ui, sans-serif">
            Iron Hemoglobin (High O2)
          </text>

          <rect x={115} y={682} width={495} height={46} rx={14} fill="#1e293b" />
          <rect x={115} y={682} width={185} height={46} rx={14} fill="#38bdf8" />
          <text x={315} y={713} fill="#bae6fd" fontSize={23} fontWeight={800} fontFamily="system-ui, sans-serif">
            Copper Hemocyanin (Lower)
          </text>

          {/* Animated Circulating Vessel Loop */}
          <path
            d="M 155 885 C 155 805, 560 805, 560 885 C 560 965, 155 965, 155 885 Z"
            fill="none"
            stroke="#0c4a6e"
            strokeWidth={32}
          />
          <path
            d="M 155 885 C 155 805, 560 805, 560 885 C 560 965, 155 965, 155 885 Z"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={10}
            strokeDasharray="24 22"
            strokeDashoffset={-frame * 8}
            strokeLinecap="round"
          />

          {/* Three Synchronized Pump Icons Overcoming Gill Pressure Drop */}
          {[250, 360, 470].map((px, i) => {
            const pScale = 1 + 0.16 * Math.max(0, Math.sin(frame * 0.25 - i * 0.7));
            return (
              <g key={i} transform={`translate(${px}, 1055) scale(${pScale})`}>
                <ellipse cx={0} cy={0} rx={30} ry={36} fill="#0ea5e9" stroke="#e0f2fe" strokeWidth={2.5} />
                <text x={0} y={8} textAnchor="middle" fill="#ffffff" fontSize={24} fontWeight={900} fontFamily="system-ui, sans-serif">
                  {i + 1}
                </text>
              </g>
            );
          })}
          <text x={360} y={1142} textAnchor="middle" fill="#67e8f9" fontSize={25} fontWeight={800} fontFamily="system-ui, sans-serif">
            GILL VESSELS NEED 3-HEART PRESSURE
          </text>

          {/* Right Side Rising Blood Pressure Gauge */}
          <rect x={720} y={620} width={88} height={470} rx={44} fill="#0f172a" stroke="#38bdf8" strokeWidth={3} />
          <rect
            x={734}
            y={1075 - pressureRise * 440}
            width={60}
            height={pressureRise * 440}
            rx={30}
            fill="url(#pressureFill)"
          />
          <text x={764} y={590} textAnchor="middle" fill="#facc15" fontSize={27} fontWeight={900} fontFamily="system-ui, sans-serif">
            PRESSURE
          </text>
        </svg>
      </AbsoluteFill>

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
        Blue Copper Blood · Hemocyanin
      </div>
    </AbsoluteFill>
  );
};
