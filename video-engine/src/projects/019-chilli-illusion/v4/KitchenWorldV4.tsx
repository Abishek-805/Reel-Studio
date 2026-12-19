import React from 'react';
import { CHILLI_V4_PALETTE } from './ChilliPaletteV4';

interface KitchenWorldV4Props {
  /** 'tabletop' frames the oak counter high for the close chilled chilli shot;
   * 'character' & 'payoff' pull back cleanly for full bust framing above captions. */
  variant?: 'tabletop' | 'character' | 'payoff';
  /** Subtle horizontal camera offset for parallax layering when camera layer is enabled. */
  parallaxX?: number;
}

/**
 * Sunlit teal-tiled kitchen environment adapted from 017-bread-rising/Film.tsx
 * with 010-popcorn top dark wordmark scrim and quiet background silhouettes clear of hair.
 */
export const KitchenWorldV4: React.FC<KitchenWorldV4Props> = ({
  variant = 'character',
  parallaxX = 0,
}) => {
  const counterY = variant === 'tabletop' ? 1055 : variant === 'payoff' ? 1110 : 1190;
  const tileColumns = [0, 180, 360, 540, 720, 900, 1080];
  const tileRows = [140, 320, 500, 680, 860, 1040];

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0 }}
    >
      <defs>
        <linearGradient id="kv4-wall" x1="0.1" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.wallLight} />
          <stop offset="48%" stopColor={CHILLI_V4_PALETTE.wallMid} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.wallDeep} />
        </linearGradient>

        <linearGradient id="kv4-top-scrim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0.88" />
          <stop offset="65%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0.34" />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0" />
        </linearGradient>

        <linearGradient id="kv4-sunshaft" x1="0" y1="0" x2="0.7" y2="0.95">
          <stop offset="0%" stopColor="#fff8d4" stopOpacity="0.45" />
          <stop offset="55%" stopColor={CHILLI_V4_PALETTE.sunShaft} stopOpacity="0.16" />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.sunShaft} stopOpacity="0" />
        </linearGradient>

        <linearGradient id="kv4-oak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.oakLight} />
          <stop offset="32%" stopColor={CHILLI_V4_PALETTE.oakMid} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.oakDeep} />
        </linearGradient>

        <radialGradient id="kv4-pendant-glow" cx="50%" cy="22%" r="48%">
          <stop offset="0%" stopColor="#ffebb0" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#ffebb0" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="kv4-vase" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7ebd2" />
          <stop offset="55%" stopColor="#c9a57d" />
          <stop offset="100%" stopColor="#6a4534" />
        </linearGradient>
      </defs>

      {/* Depth 0.25: Teal tiled kitchen back wall */}
      <g transform={`translate(${parallaxX * 0.25}, 0)`}>
        <rect x={-120} y={0} width={1320} height={1920} fill="url(#kv4-wall)" />

        {/* Soft architectural window frame far upper-left */}
        <g opacity={0.28}>
          <rect x={-20} y={120} width={275} height={580} rx={12} fill="#8fd6dc" opacity={0.24} />
          <rect x={28} y={145} width={180} height={240} rx={8} fill="#d7f8f8" opacity={0.45} />
          <rect x={28} y={405} width={180} height={250} rx={8} fill="#b7ebee" opacity={0.34} />
        </g>

        {/* Quiet ceramic backsplash tiles (017 DNA) */}
        <g stroke="#7fd1d6" strokeOpacity={0.11} strokeWidth={2.5} fill="none">
          {tileRows.map((ry) => (
            <line key={`tr-${ry}`} x1={-80} y1={ry} x2={1160} y2={ry} />
          ))}
          {tileColumns.map((cx) => (
            <line key={`tc-${cx}`} x1={cx} y1={140} x2={cx} y2={counterY} />
          ))}
        </g>

        {/* Warm pendant ceiling light glow */}
        <ellipse cx={540} cy={280} rx={520} ry={420} fill="url(#kv4-pendant-glow)" />

        {/* Pendant dome far top-right */}
        <g transform="translate(865, 0)" opacity={0.86}>
          <line x1={0} y1={0} x2={0} y2={165} stroke="#1d2f3c" strokeWidth={6} />
          <path d="M-76 232 C-66 172 66 172 76 232 Z" fill="#2c4c5b" stroke="#8ad5dc" strokeOpacity={0.22} strokeWidth={2} />
          <ellipse cx={0} cy={234} rx={76} ry={14} fill="#ffe9a6" opacity={0.55} />
        </g>
      </g>

      {/* Depth 0.50: Quiet wooden shelf + botanical vase kept clear of center silhouette */}
      <g transform={`translate(${parallaxX * 0.5}, 0)`}>
        <rect x={810} y={760} width={330} height={24} rx={6} fill="#5c3624" opacity={0.88} />
        <rect x={810} y={760} width={330} height={6} rx={3} fill="#a86f49" opacity={0.45} />
        <g transform="translate(965, 760)" opacity={variant === 'character' ? 0.42 : 0.72}>
          {/* Muted sage leaves tucked far right so they never collide with hair halo */}
          <path d="M0 -85 C-28 -145 -68 -175 -78 -140 C-54 -116 -22 -102 0 -85 Z" fill="#3a6b59" />
          <path d="M4 -88 C28 -154 62 -172 78 -140 C52 -118 24 -105 4 -88 Z" fill="#4b836b" />
          <path d="M-2 -86 C-4 -158 14 -205 26 -178 C20 -138 10 -110 -2 -86 Z" fill="#5e997d" />
          <path d="M-26 -84 C-34 -36 -38 0 -20 0 L22 0 C38 0 34 -36 26 -84 Z" fill="url(#kv4-vase)" />
          <ellipse cx={0} cy={-84} rx={26} ry={7} fill="#462b1f" />
        </g>
      </g>

      {/* Depth 0.85: Sunlit window beam (017 exact opacity=0.13 feel) */}
      <polygon
        points="-20,130 220,130 980,1260 220,1260"
        fill="url(#kv4-sunshaft)"
        opacity={0.48}
      />

      {/* Depth 1.0: Oak countertop surface */}
      <g transform={`translate(${parallaxX}, 0)`}>
        <rect x={-80} y={counterY} width={1240} height={1920 - counterY + 60} fill="url(#kv4-oak)" />
        {/* Warm beveled counter front edge */}
        <rect x={-80} y={counterY} width={1240} height={12} fill="#be7b4e" opacity={0.62} />
        <line x1={-80} y1={counterY + 13} x2={1160} y2={counterY + 13} stroke="#2f170d" strokeOpacity={0.35} strokeWidth={3} />
        {/* Organic oak grain lines */}
        <g stroke="#3e1f12" strokeOpacity={0.22} strokeWidth={3} fill="none" strokeLinecap="round">
          <path d={`M60 ${counterY + 75} Q 340 ${counterY + 64} 610 ${counterY + 78}`} />
          <path d={`M440 ${counterY + 140} Q 720 ${counterY + 130} 1020 ${counterY + 144}`} />
          <path d={`M110 ${counterY + 225} Q 420 ${counterY + 214} 780 ${counterY + 230}`} />
        </g>
      </g>

      {/* 010/017 Top wordmark scrim protecting header contrast */}
      <rect x={0} y={0} width={1080} height={290} fill="url(#kv4-top-scrim)" />
    </svg>
  );
};
