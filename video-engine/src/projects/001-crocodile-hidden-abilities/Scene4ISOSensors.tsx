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
  drawPathOffset,
  easeInOutCubic,
  springProgress,
  waveCycle,
} from "../../animations/primitives";
import { AnatomicalCallout } from "../../components/AnatomicalCallout";

const ISO_DOMES = [
  { x: 665, y: 1030, hitFrame: 52 },
  { x: 615, y: 1044, hitFrame: 62 },
  { x: 562, y: 1052, hitFrame: 72 },
  { x: 505, y: 1056, hitFrame: 82 },
  { x: 448, y: 1054, hitFrame: 92 },
  { x: 392, y: 1048, hitFrame: 102 },
  { x: 335, y: 1038, hitFrame: 112 },
];

export const Scene4ISOSensors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const panX = interpolate(frame, [0, durationInFrames], [28, -32], {
    easing: easeInOutCubic,
  });
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.03, 1.14], {
    easing: easeInOutCubic,
  });

  // Expanding ripple rings arriving from right-side water disturbance
  const rippleProgress1 = ((frame - 12) % 66) / 66;
  const rippleProgress2 = ((frame + 21) % 66) / 66;
  const rippleProgress3 = ((frame + 43) % 66) / 66;

  const nerveDrawOffset = drawPathOffset(frame, 48, 80, 620);
  const badgePop = springProgress(frame, fps, 0, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#02060d", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: cameraScale, translate: `${panX}px 0px`, transformOrigin: "450px 1020px" }}>
        {/* ComfyUI Pitch-Dark Moonlit Night Swamp */}
        <AbsoluteFill>
          <Img
            src={staticFile("crocodile-hidden-abilities/swamp_night_bg.png")}
            style={{ width: 1080, height: 1920, objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(2,6,13,0.58) 0%, rgba(4,12,24,0.42) 50%, rgba(2,6,13,0.86) 100%)",
            }}
          />
        </AbsoluteFill>

        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="s4Snout" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3c6244" />
              <stop offset="48%" stopColor="#243c29" />
              <stop offset="100%" stopColor="#0d1a11" />
            </linearGradient>
            <radialGradient id="s4Iris" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#854d0e" />
            </radialGradient>
            <linearGradient id="s4Tooth" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>

          {/* Expanding Disturbance Ripples from Right-Side Prey Drop */}
          {[rippleProgress1, rippleProgress2, rippleProgress3].map((p, idx) =>
            p >= 0 ? (
              <ellipse
                key={idx}
                cx={865}
                cy={1035}
                rx={40 + p * 540}
                ry={12 + p * 85}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={3}
                strokeOpacity={0.85 * (1 - p)}
              />
            ) : null
          )}

          {/* Water surface line */}
          <path
            d={`M -60 1042 Q 540 ${1036 + 6 * waveCycle(frame, 55)} 1140 1044`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={3.5}
            strokeOpacity={0.65}
          />

          {/* Armored Close-Up Crocodile Head & Jawline */}
          <path
            d="M -20 1126 L -20 950 C 58 924, 146 898, 206 888 C 252 848, 306 858, 340 896 C 430 936, 560 956, 682 966 C 728 970, 740 1018, 708 1048 C 672 1074, 430 1106, 195 1098 L -20 1126 Z"
            fill="url(#s4Snout)"
            stroke="#0e1e13"
            strokeWidth={3.2}
          />
          {/* Moonlit Rim Highlight & Dermal Scale Contours */}
          <path
            d="M 218 892 C 254 854, 304 862, 338 898 C 432 938, 564 958, 694 970"
            fill="none"
            stroke="#5eead4"
            strokeOpacity={0.35}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path d="M 340 930 Q 505 960 660 982" fill="none" stroke="#53815b" strokeWidth={3.5} strokeLinecap="round" opacity={0.72} />
          <path d="M 360 958 Q 520 984 670 1004" fill="none" stroke="#102115" strokeWidth={2.8} strokeLinecap="round" opacity={0.78} />
          {/* Cheek Scale Polygons */}
          <path
            d="M 110 988 L 154 974 L 176 1004 L 130 1020 Z M 164 1002 L 208 990 L 228 1020 L 182 1034 Z"
            fill="#1f3825"
            fillOpacity={0.55}
            stroke="#0f1f14"
            strokeWidth={1.6}
          />
          {/* Sculpted Dorsal Nostril Boss */}
          <ellipse cx={682} cy={974} rx={19} ry={11} fill="#2c4d33" stroke="#0e1d12" strokeWidth={2.4} />
          <ellipse cx={685} cy={973} rx={7} ry={4} fill="#060e08" />

          {/* Lower Jaw + Curved Conical Interlocking Teeth */}
          <path
            d="M -20 1102 Q 190 1096 440 1112 Q 580 1102 686 1072 C 714 1074, 718 1098, 694 1112 C 482 1152, 220 1148, -20 1142 Z"
            fill="#14281b"
            stroke="#0e1c13"
            strokeWidth={3}
          />
          {[330, 392, 456, 518, 582, 644].map((tx, i) => (
            <path
              key={i}
              d={`M ${tx} 1086 Q ${tx + 8} ${1054 + (i % 2) * 5} ${tx + 17} 1086 Z`}
              fill="url(#s4Tooth)"
              stroke="#64748b"
              strokeWidth={1}
            />
          ))}

          {/* Armored Brow Crest + Glowing Golden Predator Eye */}
          <path
            d="M 205 928 Q 240 854 298 878 Q 318 906 292 940 Q 242 952 205 928 Z"
            fill="#34563b"
            stroke="#0d1b12"
            strokeWidth={3}
          />
          <ellipse cx={255} cy={908} rx={26} ry={21} fill="#08120b" />
          <ellipse cx={256} cy={908} rx={22} ry={18} fill="url(#s4Iris)" />
          <ellipse cx={257} cy={908} rx={4.2} ry={15} fill="#040806" />
          <circle cx={249} cy={900} r={4} fill="#ffffff" opacity={0.9} />

          {/* Trigeminal Neural Pathway Firing to Brain */}
          <path
            d="M 665 1030 Q 480 1048 310 1020 Q 225 995 170 945"
            fill="none"
            stroke="#a3e635"
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeDasharray={620}
            strokeDashoffset={nerveDrawOffset}
            opacity={0.9}
          />

          {/* Individual Pigmented ISO Dome Receptors Lighting Up Sequentially */}
          {ISO_DOMES.map((d, idx) => {
            const active = frame >= d.hitFrame;
            const pulse = active
              ? 1 + 0.35 * Math.max(0, waveCycle(frame - d.hitFrame, 26))
              : 1;
            return (
              <g key={idx}>
                {active && (
                  <circle
                    cx={d.x}
                    cy={d.y}
                    r={16 * pulse}
                    fill="#a3e635"
                    opacity={0.32}
                  />
                )}
                <circle
                  cx={d.x}
                  cy={d.y}
                  r={7.5}
                  fill={active ? "#facc15" : "#0b1410"}
                  stroke={active ? "#a3e635" : "#64748b"}
                  strokeWidth={2.5}
                />
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>

      <AnatomicalCallout
        anchorX={505}
        anchorY={1056}
        cardX={85}
        cardY={475}
        cardWidth={390}
        title="Dome Pressure Sensors"
        subtitle="More sensitive than human fingertips"
        startFrame={24}
        endFrame={226}
        accentColor="#a3e635"
      />
      <AnatomicalCallout
        anchorX={245}
        anchorY={985}
        cardX={545}
        cardY={635}
        cardWidth={365}
        title="Trigeminal Nerve"
        subtitle="Maps prey location in pitch darkness"
        startFrame={68}
        endFrame={226}
        accentColor="#38bdf8"
      />

      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          scale: 0.92 + 0.08 * badgePop,
          backgroundColor: "rgba(5, 16, 26, 0.9)",
          border: "2px solid rgba(250, 204, 21, 0.55)",
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: "#facc15",
          textTransform: "uppercase",
        }}
      >
        Ability 03 · Ripple Radar
      </div>
    </AbsoluteFill>
  );
};
