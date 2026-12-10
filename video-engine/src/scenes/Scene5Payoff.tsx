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
  parallaxShift,
  springProgress,
  waveCycle,
} from "../animations/primitives";

const PILLS = [
  { label: "01 · Watertight Palatal Valve", color: "#38bdf8", start: 12 },
  { label: "02 · 4,000 Replacement Teeth", color: "#a3e635", start: 34 },
  { label: "03 · Fingertip-Sensitive Sensors", color: "#facc15", start: 56 },
];

export const Scene5Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });

  // Zoom back out smoothly toward Scene 1 framing for a natural loop
  const cameraScale = interpolate(progress, [0, 1], [1.14, 1.0]);
  const bgShiftX = parallaxShift(progress, 0.4, 55);
  const crocGlideX = interpolate(progress, [0, 1], [-85, 0]);
  const crocGlideY = interpolate(progress, [0, 1], [48, -12]) + 3.5 * waveCycle(frame, 60);
  const tailSweep = 16 * waveCycle(frame, 44);
  const badgePop = springProgress(frame, fps, 0, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#040b14", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: cameraScale, transformOrigin: "540px 1020px" }}>
        <AbsoluteFill style={{ translate: `${bgShiftX}px 0px`, scale: 1.08 }}>
          <Img
            src={staticFile("crocodile-hidden-abilities/swamp_dusk_bg.png")}
            style={{ width: 1080, height: 1920, objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(4,11,20,0.48) 0%, rgba(8,28,36,0.2) 45%, rgba(4,14,22,0.78) 100%)",
            }}
          />
        </AbsoluteFill>

        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="s5Water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#020b10" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          <g transform={`translate(${crocGlideX}, ${crocGlideY})`}>
            <path
              d={`M 180 1205 Q 85 ${1225 + tailSweep} 12 1185 Q 82 ${1265 + tailSweep} 215 1258 Z`}
              fill="#112217"
            />
            <path
              d="M 165 1225 Q 320 1055 565 1048 Q 765 1048 860 1125 Q 885 1190 775 1242 Q 520 1280 245 1265 Z"
              fill="#172e1e"
            />
            {[255, 310, 365, 420, 475].map((px, i) => (
              <path
                key={i}
                d={`M ${px} 1070 L ${px + 18} 1038 L ${px + 42} 1068 Z`}
                fill="#2e4e35"
                stroke="#112217"
                strokeWidth={2}
              />
            ))}
            <path
              d="M 525 1070 Q 705 1075 885 1046 Q 910 1046 902 1068 Q 745 1104 540 1100 Z"
              fill="#203827"
              stroke="#0d1b12"
              strokeWidth={3}
            />
            {[630, 674, 718, 762, 806, 848, 880].map((tx, idx) => (
              <polygon
                key={idx}
                points={`${tx},1054 ${tx + 7},1034 ${tx + 14},1056`}
                fill="#f1f5f9"
              />
            ))}
            <path
              d="M 450 1055 Q 475 985 522 970 Q 558 928 595 946 Q 638 965 692 982 Q 815 998 894 992 Q 924 992 926 1018 Q 926 1044 892 1048 Q 725 1068 530 1065 Z"
              fill="#2f4f36"
              stroke="#102115"
              strokeWidth={3.5}
            />
            <ellipse cx={890} cy={995} rx={19} ry={11} fill="#2e4d34" stroke="#132619" strokeWidth={2.5} />
            <ellipse cx={893} cy={994} rx={7} ry={4} fill="#07110a" />
            <ellipse cx={590} cy={944} rx={22} ry={17} fill="#233b28" stroke="#0f1e13" strokeWidth={2.5} />
            <ellipse cx={593} cy={945} rx={12} ry={11} fill="#eab308" />
            <ellipse cx={594} cy={945} rx={2.4} ry={9} fill="#050806" />
            <ellipse cx={547} cy={957} rx={17} ry={14} fill="#eab308" stroke="#102115" strokeWidth={2.5} />
            <ellipse cx={548} cy={957} rx={3.2} ry={12} fill="#040806" />
          </g>

          <rect x={0} y={1045} width={1080} height={875} fill="url(#s5Water)" />
          <path
            d={`M -60 1045 Q ${240 + 24 * waveCycle(frame, 60)} 1033 540 1046 T 1140 1042`}
            fill="none"
            stroke="#5eead4"
            strokeWidth={4}
            strokeOpacity={0.8}
          />
        </svg>
      </AbsoluteFill>

      {/* Summary Recap Pills */}
      <div
        style={{
          position: "absolute",
          top: 345,
          left: 72,
          right: 170,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {PILLS.map((pill, idx) => {
          const pop = springProgress(frame, fps, pill.start, 16, 160);
          return (
            <div
              key={idx}
              style={{
                backgroundColor: "rgba(5, 16, 26, 0.9)",
                border: `2px solid ${pill.color}`,
                borderRadius: 18,
                padding: "18px 26px",
                fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
                fontSize: 30,
                fontWeight: 800,
                color: pill.color,
                opacity: pop,
                scale: 0.92 + 0.08 * pop,
                boxShadow: "0 12px 28px rgba(0, 0, 0, 0.5)",
              }}
            >
              {pill.label}
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          scale: 0.92 + 0.08 * badgePop,
          backgroundColor: "rgba(5, 16, 26, 0.88)",
          border: "2px solid rgba(94, 234, 212, 0.55)",
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: "#5eead4",
          textTransform: "uppercase",
        }}
      >
        Living Stealth Machine
      </div>
    </AbsoluteFill>
  );
};
