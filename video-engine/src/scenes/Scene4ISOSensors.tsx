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
} from "../animations/primitives";
import { AnatomicalCallout } from "../components/AnatomicalCallout";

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
              <stop offset="0%" stopColor="#263f2c" />
              <stop offset="100%" stopColor="#0f1d14" />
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
            d="M -20 1120 L -20 960 Q 120 905 210 895 Q 275 860 325 892 Q 420 935 675 965 Q 725 975 725 1020 Q 725 1068 665 1075 Q 420 1105 200 1100 L -20 1120 Z"
            fill="url(#s4Snout)"
            stroke="#334155"
            strokeWidth={3}
          />
          {/* Dorsal scute ridges & nostril */}
          <path d="M 340 930 Q 505 960 660 982" fill="none" stroke="#4d7553" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
          <path d="M 360 956 Q 520 982 670 1002" fill="none" stroke="#102115" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
          <ellipse cx={680} cy={975} rx={16} ry={9} fill="#08120c" stroke="#4d7553" strokeWidth={2} />

          {/* Lower Jaw + Teeth */}
          <path
            d="M 190 1095 Q 440 1112 685 1074 Q 710 1082 695 1108 Q 480 1148 180 1138 Z"
            fill="#14261a"
            stroke="#1e293b"
            strokeWidth={3}
          />
          {[330, 395, 460, 525, 590, 650].map((tx, i) => (
            <polygon key={i} points={`${tx},1084 ${tx + 9},1058 ${tx + 18},1086`} fill="#e2e8f0" />
          ))}

          {/* Glowing Golden Predator Eye */}
          <ellipse cx={255} cy={908} rx={28} ry={22} fill="#eab308" stroke="#060c08" strokeWidth={3} />
          <ellipse cx={257} cy={908} rx={4.5} ry={17} fill="#040806" />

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
        endFrame={196}
        accentColor="#a3e635"
      />
      <AnatomicalCallout
        anchorX={245}
        anchorY={985}
        cardX={485}
        cardY={640}
        cardWidth={375}
        title="Trigeminal Nerve"
        subtitle="Maps prey location in pitch darkness"
        startFrame={68}
        endFrame={196}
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
