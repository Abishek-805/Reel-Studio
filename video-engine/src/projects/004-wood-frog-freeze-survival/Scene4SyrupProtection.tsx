import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { easeInOutCubic, easeOutExpo, waveCycle } from "../../animations/primitives";

const SYRUP_MOLECULES = [
  { dx: -118, dy: -92, kind: "G" },
  { dx: 112, dy: -96, kind: "U" },
  { dx: -142, dy: 64, kind: "U" },
  { dx: 138, dy: 72, kind: "G" },
  { dx: -42, dy: 142, kind: "G" },
  { dx: 58, dy: 144, kind: "U" },
  { dx: 0, dy: -146, kind: "G" },
];

export const Scene4SyrupProtection: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const syrupDensity = interpolate(frame, [0, 95], [0.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    easing: easeInOutCubic,
  });
  const cushionFlex = 1 + 0.03 * waveCycle(frame, 30);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 53%, #172536 0%, #071320 60%, #020810 100%)",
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
          transformOrigin: "50% 54%",
        }}
      >
        <defs>
          <radialGradient id="syrupCoreGrad" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity={0.95} />
            <stop offset="60%" stopColor="#ea580c" stopOpacity={0.55 + 0.35 * syrupDensity} />
            <stop offset="100%" stopColor="#9a3412" stopOpacity={0.92} />
          </radialGradient>
        </defs>

        {/* Surrounding exterior ice tips pressing gently outside */}
        {[30, 90, 150, 210, 270, 330].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const dist = 290 - 10 * waveCycle(frame, 40, deg);
          const x = 540 + Math.cos(rad) * dist;
          const y = 1020 + Math.sin(rad) * dist;
          return (
            <g key={deg} transform={`translate(${x}, ${y}) rotate(${deg + 90})`}>
              <polygon
                points="-34,35 0,-38 34,35"
                fill="#38bdf8"
                fillOpacity={0.48}
                stroke="#bae6fd"
                strokeWidth={3}
              />
            </g>
          );
        })}

        {/* Central flexible living cell cushioned by concentrated glucose + urea */}
        <g transform={`translate(540, 1020) scale(${cushionFlex})`}>
          <circle r={240} fill="#f59e0b" fillOpacity={0.12 * syrupDensity} />
          <circle
            r={210}
            fill="url(#syrupCoreGrad)"
            stroke="#fef08a"
            strokeWidth={6}
          />

          {/* Glucose (G) hexagons & Urea (U) shields floating smoothly inside */}
          {SYRUP_MOLECULES.map((m, idx) => {
            const driftX = m.dx * (0.4 + 0.6 * syrupDensity) + 12 * Math.sin(frame * 0.05 + idx);
            const driftY = m.dy * (0.4 + 0.6 * syrupDensity) + 10 * Math.cos(frame * 0.04 + idx);
            const isGlucose = m.kind === "G";
            return (
              <g key={idx} transform={`translate(${driftX}, ${driftY})`} opacity={syrupDensity}>
                <circle
                  r={26}
                  fill={isGlucose ? "#facc15" : "#38bdf8"}
                  fillOpacity={0.92}
                  stroke="#ffffff"
                  strokeWidth={2.5}
                />
                <text
                  x={0}
                  y={8}
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize={22}
                  fontWeight={900}
                  fontFamily="system-ui, sans-serif"
                >
                  {isGlucose ? "GLU" : "UREA"}
                </text>
              </g>
            );
          })}

          <text
            x={0}
            y={8}
            textAnchor="middle"
            fill="#ffffff"
            fontSize={28}
            fontWeight={900}
            fontFamily="system-ui, sans-serif"
            style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}
          >
            UNFROZEN SYRUP
          </text>
        </g>

        <text
          x={540}
          y={1388}
          textAnchor="middle"
          fill="#fef08a"
          fontSize={26}
          fontWeight={800}
          fontFamily="system-ui, sans-serif"
        >
          Flexible membrane resists ice rupture
        </text>
      </svg>

      {/* Header */}
      <div style={{ position: "absolute", top: 215, left: 72, right: 170 }}>
        <div
          style={{
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(250, 204, 21, 0.2)",
            border: "1.5px solid #facc15",
            color: "#fde047",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1.4,
            fontFamily: "system-ui, sans-serif",
            marginBottom: 14,
          }}
        >
          STEP 3 · BIOLOGICAL ANTIFREEZE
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
          Thick Unfrozen Cell Syrup
        </h2>
      </div>
    </AbsoluteFill>
  );
};
