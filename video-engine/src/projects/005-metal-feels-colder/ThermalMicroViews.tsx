import React from "react";

/**
 * Stylized skin fingertip cutaway with dynamic heat glow rings moving downward on touch.
 */
export const WarmFingerTouchSvg: React.FC<{
  chillProgress?: number; // 0 warm peach -> 1 cooled blue tip
  width?: number;
}> = ({ chillProgress = 0, width = 280 }) => {
  const rTop = Math.round(251 - 120 * chillProgress);
  const gTop = Math.round(146 + 40 * chillProgress);
  const bTop = Math.round(60 + 185 * chillProgress);
  const tipFill = `rgb(${rTop}, ${gTop}, ${bTop})`;

  return (
    <svg width={width} height={width * 1.1} viewBox="0 0 280 308" fill="none">
      <defs>
        <linearGradient id="fingerSkin" x1="140" y1="0" x2="140" y2="275" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fdba74" />
          <stop offset="55%" stopColor="#fb923c" />
          <stop offset="100%" stopColor={tipFill} />
        </linearGradient>
      </defs>

      {/* Finger body */}
      <path
        d="M78 12 L78 184 C78 246 105 276 140 276 C175 276 202 246 202 184 L202 12 Z"
        fill="url(#fingerSkin)"
        stroke="#ffedd5"
        strokeWidth="4"
      />
      {/* Fingernail top edge */}
      <path
        d="M100 105 L100 165 C100 198 118 214 140 214 C162 214 180 198 180 165 L180 105 Z"
        fill="rgba(255, 237, 213, 0.36)"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="2.5"
      />
      {/* Heat core glow inside finger */}
      <ellipse cx="140" cy="145" rx="34" ry="52" fill="rgba(249, 115, 22, 0.42)" />
    </svg>
  );
};

/**
 * Inside Metal Magnifier View: ordered metallic atomic lattice with rapid cyan/gold electrons streaming heat energy.
 */
export const MetalAtomicLatticeSvg: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const rows = [70, 145, 220, 295];
  const cols = [65, 140, 215, 290, 365];

  return (
    <svg width="420" height="420" viewBox="0 0 420 420" fill="none">
      <rect width="420" height="420" fill="#071526" />

      {/* Metallic crystal lattice bonds */}
      {rows.map((y) => (
        <line key={`h-${y}`} x1="40" y1={y} x2="390" y2={y} stroke="#1e3a5f" strokeWidth="4" />
      ))}
      {cols.map((x) => (
        <line key={`v-${x}`} x1={x} y1="45" x2={x} y2="330" stroke="#1e3a5f" strokeWidth="4" />
      ))}

      {/* Tight metal atoms */}
      {rows.map((y, rIdx) =>
        cols.map((x, cIdx) => {
          const jx = Math.sin(frame * 0.25 + rIdx * 1.4 + cIdx) * 3;
          const jy = Math.cos(frame * 0.28 + cIdx * 1.7 + rIdx) * 3;
          return (
            <g key={`atom-${rIdx}-${cIdx}`}>
              <circle cx={x + jx} cy={y + jy} r="19" fill="#334155" stroke="#94a3b8" strokeWidth="3" />
              <circle cx={x + jx - 6} cy={y + jy - 6} r="5" fill="rgba(248, 250, 252, 0.55)" />
            </g>
          );
        })
      )}

      {/* Free-moving electrons carrying heat downward rapidly */}
      {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
        const progress = ((frame * 0.032 + idx * 0.145) % 1);
        const y = 36 + progress * 340;
        const x = 90 + ((idx * 55) % 240) + Math.sin(progress * Math.PI * 4 + idx) * 26;
        return (
          <g key={`e-${idx}`}>
            <circle cx={x} cy={y} r="11" fill="rgba(56, 189, 248, 0.35)" />
            <circle cx={x} cy={y} r="5.5" fill="#7dd3fc" />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Inside Wood Magnifier View: organic cellular wood fibers trapping insulating air pockets that keep warmth localized.
 */
export const WoodAirPocketsSvg: React.FC<{
  frame: number;
}> = ({ frame }) => {
  const bubbles = [
    { cx: 115, cy: 135, rx: 42, ry: 28 },
    { cx: 220, cy: 118, rx: 48, ry: 30 },
    { cx: 315, cy: 148, rx: 38, ry: 25 },
    { cx: 150, cy: 225, rx: 46, ry: 31 },
    { cx: 265, cy: 235, rx: 50, ry: 32 },
    { cx: 195, cy: 318, rx: 44, ry: 28 },
  ];

  return (
    <svg width="420" height="420" viewBox="0 0 420 420" fill="none">
      <rect width="420" height="420" fill="#291408" />

      {/* Organic wood cellulose cell walls */}
      <path
        d="M10 95 Q110 68 210 95 T410 90 M10 185 Q115 162 225 188 T410 182 M10 278 Q120 250 220 280 T410 272"
        stroke="#78350f"
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
      />

      {/* Top localized warm pocket right beneath fingertip */}
      <ellipse
        cx="210"
        cy="68"
        rx="130"
        ry="58"
        fill="rgba(251, 146, 60, 0.36)"
      />

      {/* Trapped insulating air pockets bouncing heat gently back */}
      {bubbles.map((b, idx) => {
        const pulse = 1 + Math.sin(frame * 0.1 + idx) * 0.04;
        return (
          <g key={`air-${idx}`}>
            <ellipse
              cx={b.cx}
              cy={b.cy}
              rx={b.rx * pulse}
              ry={b.ry * pulse}
              fill="rgba(254, 240, 138, 0.14)"
              stroke="#fbbf24"
              strokeWidth="3"
              strokeDasharray="8 6"
            />
            <text
              x={b.cx}
              y={b.cy + 6}
              textAnchor="middle"
              fill="#fde68a"
              fontFamily="'Space Grotesk', 'Segoe UI', sans-serif"
              fontSize="16"
              fontWeight="700"
            >
              AIR
            </text>
          </g>
        );
      })}
    </svg>
  );
};
