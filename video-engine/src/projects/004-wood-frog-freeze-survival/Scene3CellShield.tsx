import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { easeInOutCubic, easeOutExpo, waveCycle } from "../../animations/primitives";

const CELLS = [
  { cx: 400, cy: 900, r: 96 },
  { cx: 680, cy: 920, r: 92 },
  { cx: 540, cy: 1135, r: 102 },
];

const ICE_SHARDS = [
  "240,760 285,720 315,785 268,820",
  "495,735 545,695 588,752 535,795",
  "780,780 845,745 860,820 805,845",
  "508,975 545,945 576,990 538,1022",
  "275,1080 328,1045 362,1108 308,1135",
  "745,1095 812,1065 832,1132 770,1158",
];

export const Scene3CellShield: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.15], {
    easing: easeInOutCubic,
  });
  const iceGrowth = interpolate(frame, [8, 95], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const liverSurge = interpolate(frame, [135, 215], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  const pulse = 1 + 0.025 * waveCycle(frame, 28);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 52%, #0c263f 0%, #051120 55%, #020810 100%)",
        overflow: "hidden",
      }}
    >
      <svg
        width={1080}
        height={1920}
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 53%",
        }}
      >
        <defs>
          <radialGradient id="livingCellGrad" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#d97706" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#78350f" stopOpacity="0.92" />
          </radialGradient>
          <linearGradient id="crystalShard" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Extracellular jagged ice crystals (strictly OUTSIDE membranes) */}
        <g opacity={iceGrowth}>
          {ICE_SHARDS.map((pts, i) => (
            <polygon
              key={i}
              points={pts}
              fill="url(#crystalShard)"
              stroke="#bae6fd"
              strokeWidth={3}
              transform={`scale(${0.85 + 0.15 * iceGrowth})`}
              style={{ transformOrigin: "540px 980px" }}
            />
          ))}
        </g>

        {/* Golden glucose + urea cryoprotectant surge arriving at frame 104+ */}
        {liverSurge > 0.02 && (
          <g opacity={liverSurge}>
            {[385, 540, 695].map((tx, i) => {
              const flowY = interpolate(liverSurge, [0, 1], [665, 895 + i * 25]);
              return (
                <g key={i}>
                  <line
                    x1={540}
                    y1={640}
                    x2={tx}
                    y2={flowY}
                    stroke="#facc15"
                    strokeWidth={6}
                    strokeDasharray="16 12"
                    strokeLinecap="round"
                  />
                  <circle cx={tx} cy={flowY} r={14} fill="#fde047" />
                </g>
              );
            })}
          </g>
        )}

        {/* Living Unfrozen Cells (strictly liquid interior) */}
        {CELLS.map((cell, i) => (
          <g key={i} transform={`translate(${cell.cx}, ${cell.cy}) scale(${pulse})`}>
            <circle r={cell.r + 12} fill="none" stroke="#f59e0b" strokeOpacity={0.28} strokeWidth={4} />
            <circle
              r={cell.r}
              fill="url(#livingCellGrad)"
              stroke="#fef08a"
              strokeWidth={4.5}
            />
            <circle cx={-10} cy={-8} r={24} fill="#92400e" fillOpacity={0.65} stroke="#fcd34d" strokeWidth={2} />
            <text
              x={0}
              y={42}
              textAnchor="middle"
              fill="#ffffff"
              fontSize={22}
              fontWeight={900}
              fontFamily="system-ui, sans-serif"
            >
              LIQUID CELL
            </text>
          </g>
        ))}

        {/* Ice Label cleanly above surge apex */}
        <text
          x={540}
          y={590}
          textAnchor="middle"
          fill="#7dd3fc"
          fontSize={26}
          fontWeight={900}
          letterSpacing={1.2}
          fontFamily="system-ui, sans-serif"
          opacity={iceGrowth}
        >
          EXTRACELLULAR ICE (OUTSIDE ONLY)
        </text>
      </svg>

      {/* Header */}
      <div style={{ position: "absolute", top: 215, left: 72, right: 170 }}>
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: liverSurge > 0.15 ? "rgba(250, 204, 21, 0.2)" : "rgba(56, 189, 248, 0.16)",
            border: liverSurge > 0.15 ? "1.5px solid #facc15" : "1.5px solid #38bdf8",
            color: liverSurge > 0.15 ? "#fde047" : "#7dd3fc",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 14,
          }}
        >
          {liverSurge > 0.15 ? "STEP 2 · LIVER CRYOPROTECTANT SURGE" : "STEP 2 · CELLULAR ZOOM"}
        </div>
        <h2
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: 44,
            fontWeight: 900,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          {liverSurge > 0.15 ? "Liver Floods Glucose & Urea" : "Ice Stays Outside Living Cells"}
        </h2>
      </div>
    </AbsoluteFill>
  );
};
