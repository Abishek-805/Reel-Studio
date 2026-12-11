import React from "react";

/**
 * Stylized vector stainless-steel spoon with cool highlight sheen and optional thermal waves.
 */
export const MetalSpoonSvg: React.FC<{
  chillIntensity?: number;
  width?: number;
}> = ({ chillIntensity = 0.7, width = 220 }) => {
  return (
    <svg width={width} height={width * 2.15} viewBox="0 0 220 473" fill="none">
      <defs>
        <linearGradient id="steelBowl" x1="30" y1="20" x2="190" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="45%" stopColor="#94a3b8" />
          <stop offset="80%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id="steelHandle" x1="92" y1="180" x2="128" y2="455" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <radialGradient id="chillGlow" cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor={`rgba(56, 189, 248, ${0.42 * chillIntensity})`} />
          <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
        </radialGradient>
      </defs>

      <ellipse cx="110" cy="235" rx="105" ry="215" fill="url(#chillGlow)" />
      {/* Handle */}
      <path
        d="M99 178 C96 270 91 370 93 438 C95 456 125 456 127 438 C129 370 124 270 121 178 Z"
        fill="url(#steelHandle)"
        stroke="#e2e8f0"
        strokeWidth="2.5"
      />
      {/* Bowl */}
      <ellipse
        cx="110"
        cy="104"
        rx="58"
        ry="82"
        fill="url(#steelBowl)"
        stroke="#f8fafc"
        strokeWidth="3"
      />
      {/* Inner concave reflection */}
      <ellipse cx="106" cy="100" rx="41" ry="62" fill="rgba(15, 23, 42, 0.16)" />
      <path
        d="M78 62 C88 44 114 40 128 56"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Stylized vector honey-oak wooden spoon with organic grain rings and warm insulating aura.
 */
export const WoodSpoonSvg: React.FC<{
  warmIntensity?: number;
  width?: number;
}> = ({ warmIntensity = 0.7, width = 220 }) => {
  return (
    <svg width={width} height={width * 2.15} viewBox="0 0 220 473" fill="none">
      <defs>
        <linearGradient id="oakBowl" x1="40" y1="20" x2="180" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#eab308" />
          <stop offset="50%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id="oakHandle" x1="90" y1="180" x2="130" y2="455" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="60%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <radialGradient id="warmGlow" cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor={`rgba(251, 146, 60, ${0.42 * warmIntensity})`} />
          <stop offset="100%" stopColor="rgba(251, 146, 60, 0)" />
        </radialGradient>
      </defs>

      <ellipse cx="110" cy="235" rx="105" ry="215" fill="url(#warmGlow)" />
      {/* Handle */}
      <path
        d="M97 176 C94 275 90 368 94 440 C97 456 123 456 126 440 C130 368 126 275 123 176 Z"
        fill="url(#oakHandle)"
        stroke="#fbbf24"
        strokeWidth="2.5"
        strokeOpacity="0.65"
      />
      {/* Bowl */}
      <ellipse
        cx="110"
        cy="106"
        rx="58"
        ry="82"
        fill="url(#oakBowl)"
        stroke="#fcd34d"
        strokeWidth="2.8"
        strokeOpacity="0.65"
      />
      {/* Wood grain lines */}
      <path
        d="M84 55 C94 88 94 126 85 158 M112 36 C119 82 119 132 111 174 M134 58 C126 92 126 128 135 156"
        stroke="rgba(69, 26, 3, 0.45)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M104 205 C107 280 107 360 104 425 M116 210 C113 285 113 365 116 425"
        stroke="rgba(69, 26, 3, 0.4)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Clean thermometer indicator without arbitrary numeric claims — visualizes equal mercury height cleanly.
 */
export const RoomThermometerSvg: React.FC<{
  fillLevel?: number;
  tint?: string;
}> = ({ fillLevel = 0.56, tint = "#facc15" }) => {
  const stemHeight = 148;
  const mercuryH = Math.max(12, Math.min(stemHeight, stemHeight * fillLevel));
  const topY = 186 - mercuryH;

  return (
    <svg width="86" height="238" viewBox="0 0 86 238" fill="none">
      <rect
        x="29"
        y="18"
        width="28"
        height="168"
        rx="14"
        fill="rgba(15, 23, 42, 0.85)"
        stroke="#e2e8f0"
        strokeWidth="3.5"
      />
      <circle cx="43" cy="196" r="24" fill="rgba(15, 23, 42, 0.9)" stroke="#e2e8f0" strokeWidth="3.5" />
      <rect x="36" y={topY} width="14" height={mercuryH + 14} rx="7" fill={tint} />
      <circle cx="43" cy="196" r="16" fill={tint} />
      {[50, 82, 114, 146].map((y) => (
        <line key={y} x1="60" y1={y} x2="72" y2={y} stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      ))}
    </svg>
  );
};
