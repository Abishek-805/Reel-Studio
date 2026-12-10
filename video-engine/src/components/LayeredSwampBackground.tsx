import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { easeInOutCubic, parallaxShift, waveCycle } from "../animations/primitives";

export interface LayeredSwampBackgroundProps {
  /** Y coordinate of the waterline in 1080x1920 space */
  waterlineY?: number;
}

const PARTICLES = [
  { x: 140, y: 1180, r: 4, speed: 0.9, phase: 0 },
  { x: 280, y: 1340, r: 3, speed: 1.2, phase: 18 },
  { x: 430, y: 1260, r: 5, speed: 0.7, phase: 35 },
  { x: 610, y: 1420, r: 3.5, speed: 1.1, phase: 52 },
  { x: 790, y: 1210, r: 4.5, speed: 0.85, phase: 67 },
  { x: 910, y: 1380, r: 3, speed: 1.3, phase: 81 },
  { x: 210, y: 690, r: 2.5, speed: 0.6, phase: 12 },
  { x: 520, y: 560, r: 3, speed: 0.75, phase: 41 },
  { x: 840, y: 640, r: 2.5, speed: 0.65, phase: 74 },
];

export const LayeredSwampBackground: React.FC<LayeredSwampBackgroundProps> = ({
  waterlineY = 1040,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });

  const farShift = parallaxShift(progress, 0.35, 70);
  const midShift = parallaxShift(progress, 0.75, 90);
  const nearShift = parallaxShift(progress, 1.35, 110);
  const rayPulse = 0.22 + 0.08 * waveCycle(frame, 60);

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#040b14" />
          <stop offset="48%" stopColor="#0b2430" />
          <stop offset="100%" stopColor="#143c44" />
        </linearGradient>

        <radialGradient id="moonGlow" cx="52%" cy="32%" r="42%">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.28" />
          <stop offset="50%" stopColor="#2dd4bf" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#040b14" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="mistGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0" />
          <stop offset="65%" stopColor="#2dd4bf" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0f2f38" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id="underwaterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e3a44" />
          <stop offset="35%" stopColor="#082730" />
          <stop offset="100%" stopColor="#031016" />
        </linearGradient>

        <linearGradient id="causticBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5eead4" stopOpacity={rayPulse} />
          <stop offset="100%" stopColor="#0e3a44" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Twilight Sky */}
      <rect x={0} y={0} width={1080} height={waterlineY} fill="url(#skyGrad)" />
      <rect x={0} y={0} width={1080} height={waterlineY} fill="url(#moonGlow)" />

      {/* Distant Misty Horizon & Organic Cypress Silhouettes (Far Layer) */}
      <g transform={`translate(${farShift}, 0)`} opacity={0.58}>
        <path
          d={`M -120 ${waterlineY} L -120 620 Q 140 580 340 650 T 760 610 T 1220 640 L 1220 ${waterlineY} Z`}
          fill="#071923"
        />
        {/* Left cypress tree with tiered canopy & flared trunk */}
        <path d="M 136 1040 L 146 390 L 166 390 L 182 1040 Z" fill="#071923" />
        <ellipse cx={156} cy={355} rx={78} ry={46} fill="#071923" />
        <ellipse cx={126} cy={405} rx={64} ry={34} fill="#071923" />
        <ellipse cx={188} cy={412} rx={58} ry={32} fill="#071923" />
        {/* Right cypress tree with tiered canopy & flared trunk */}
        <path d="M 836 1040 L 848 330 L 870 330 L 888 1040 Z" fill="#071923" />
        <ellipse cx={860} cy={295} rx={92} ry={52} fill="#071923" />
        <ellipse cx={820} cy={355} rx={72} ry={38} fill="#071923" />
        <ellipse cx={902} cy={360} rx={68} ry={36} fill="#071923" />
      </g>

      {/* Atmospheric Swamp Mist */}
      <rect
        x={0}
        y={waterlineY - 260}
        width={1080}
        height={260}
        fill="url(#mistGrad)"
      />

      {/* Midground Bank & Hanging Moss Silhouettes */}
      <g transform={`translate(${midShift}, 0)`} opacity={0.78}>
        <path
          d={`M -100 ${waterlineY} Q 80 860 270 ${waterlineY} Z`}
          fill="#06161f"
        />
        <path
          d={`M 780 ${waterlineY} Q 960 830 1200 ${waterlineY} Z`}
          fill="#06161f"
        />
        {/* Cypress branches top corners */}
        <path
          d="M -60 0 L 290 0 Q 210 130 120 185 Q 50 220 -60 260 Z"
          fill="#030b11"
        />
        <path
          d="M 1140 0 L 790 0 Q 870 150 960 210 Q 1030 250 1140 290 Z"
          fill="#030b11"
        />
      </g>

      {/* Underwater Cutaway Basin */}
      <rect
        x={0}
        y={waterlineY}
        width={1080}
        height={1920 - waterlineY}
        fill="url(#underwaterGrad)"
      />

      {/* Underwater Caustic Light Shafts */}
      <g opacity={0.85}>
        <polygon
          points={`${180 + farShift * 0.4},${waterlineY} ${310 + farShift * 0.4},${waterlineY} ${420 + farShift * 0.6},1920 ${120 + farShift * 0.6},1920`}
          fill="url(#causticBeam)"
        />
        <polygon
          points={`${480 + midShift * 0.3},${waterlineY} ${640 + midShift * 0.3},${waterlineY} ${790 + midShift * 0.5},1920 ${410 + midShift * 0.5},1920`}
          fill="url(#causticBeam)"
        />
        <polygon
          points={`${760 + farShift * 0.3},${waterlineY} ${880 + farShift * 0.3},${waterlineY} ${1020 + farShift * 0.4},1920 ${710 + farShift * 0.4},1920`}
          fill="url(#causticBeam)"
        />
      </g>

      {/* Foreground Reeds (Near Parallax Layer) */}
      <g transform={`translate(${nearShift}, 0)`} opacity={0.9}>
        <path
          d="M 35 1240 Q 65 920 110 730"
          stroke="#061d24"
          strokeWidth={14}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 85 1240 Q 95 960 60 790"
          stroke="#092933"
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 1030 1240 Q 995 910 950 750"
          stroke="#061d24"
          strokeWidth={14}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 980 1240 Q 970 970 1015 810"
          stroke="#092933"
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* Deterministic Suspended Dust & Water Particles */}
      {PARTICLES.map((p, idx) => {
        const dx = 18 * waveCycle(frame, 90 / p.speed, p.phase);
        const dy = 14 * waveCycle(frame, 75 / p.speed, p.phase + 20);
        const isUnderwater = p.y > waterlineY;
        return (
          <circle
            key={idx}
            cx={p.x + dx}
            cy={p.y + dy}
            r={p.r}
            fill={isUnderwater ? "#5eead4" : "#bae6fd"}
            opacity={isUnderwater ? 0.32 : 0.25}
          />
        );
      })}
    </svg>
  );
};
