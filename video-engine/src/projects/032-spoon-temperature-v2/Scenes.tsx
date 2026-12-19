import React from 'react';
import {lift, move, settle} from '../../components/filmMotion';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const WoodGrainPaths = () => (
  <g stroke="#5C2F12" strokeWidth={2.3} strokeLinecap="round" fill="none" opacity={0.46}>
    <path d="M -30 -250 C -18 -140 -28 -20 -18 110 C -10 205 -24 290 -15 344" />
    <path d="M -11 -262 C -2 -130 -12 -10 -2 120 C 5 212 -9 296 -1 352" />
    <path d="M 10 -260 C 20 -145 8 -15 16 115 C 23 206 10 292 18 350" />
    <path d="M 28 -244 C 36 -140 24 -25 32 100 C 38 188 26 272 30 332" />
    <path d="M -42 -154 C -60 -122 -62 -72 -40 -36" strokeWidth={2} opacity={0.38} />
    <path d="M 40 -152 C 58 -118 60 -68 40 -34" strokeWidth={2} opacity={0.38} />
  </g>
);

export function FilmV2Defs() {
  return (
    <defs>
      <filter id="sv2-soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
      <filter id="sv2-med-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <filter id="sv2-glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4.5" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <linearGradient id="sv2-wall-cool" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0D2333" />
        <stop offset="52%" stopColor="#15354A" />
        <stop offset="100%" stopColor="#091A26" />
      </linearGradient>
      <linearGradient id="sv2-wall-warm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3B2316" />
        <stop offset="52%" stopColor="#54301B" />
        <stop offset="100%" stopColor="#21130C" />
      </linearGradient>
      <linearGradient id="sv2-window-morning" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE6B0" />
        <stop offset="55%" stopColor="#F5B663" />
        <stop offset="100%" stopColor="#DF8B42" />
      </linearGradient>
      <linearGradient id="sv2-window-sun" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF4C8" />
        <stop offset="50%" stopColor="#FFB544" />
        <stop offset="100%" stopColor="#EC6F26" />
      </linearGradient>
      <linearGradient id="sv2-counter" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A67142" />
        <stop offset="28%" stopColor="#7C4F2A" />
        <stop offset="100%" stopColor="#3B2110" />
      </linearGradient>
      <linearGradient id="sv2-counter-warm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C88446" />
        <stop offset="32%" stopColor="#945628" />
        <stop offset="100%" stopColor="#43220E" />
      </linearGradient>
      <linearGradient id="sv2-floor-vig" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#081422" stopOpacity={0} />
        <stop offset="100%" stopColor="#050C15" stopOpacity={0.82} />
      </linearGradient>

      {/* Rich anisotropic steel shading + subtle warm amber bounce */}
      <linearGradient id="sv2-steel-handle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#5E7388" />
        <stop offset="22%" stopColor="#DCE8F4" />
        <stop offset="38%" stopColor="#FFFFFF" />
        <stop offset="62%" stopColor="#8DA3BA" />
        <stop offset="86%" stopColor="#C5D5E4" />
        <stop offset="100%" stopColor="#4D6075" />
      </linearGradient>
      <linearGradient id="sv2-steel-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF8EA" />
        <stop offset="26%" stopColor="#E6F2FC" />
        <stop offset="56%" stopColor="#9FB5CC" />
        <stop offset="100%" stopColor="#4C6076" />
      </linearGradient>
      <radialGradient id="sv2-steel-bowl" cx="34%" cy="32%" r="76%">
        <stop offset="0%" stopColor="#6B8198" />
        <stop offset="50%" stopColor="#B8CBDE" />
        <stop offset="82%" stopColor="#E6F1FA" />
        <stop offset="100%" stopColor="#FFF4DC" />
      </radialGradient>

      <linearGradient id="sv2-wood-handle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#DDA05E" />
        <stop offset="34%" stopColor="#C48241" />
        <stop offset="76%" stopColor="#8E5324" />
        <stop offset="100%" stopColor="#633614" />
      </linearGradient>
      <linearGradient id="sv2-wood-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F0C184" />
        <stop offset="52%" stopColor="#BE7C3D" />
        <stop offset="100%" stopColor="#724019" />
      </linearGradient>
      <radialGradient id="sv2-wood-bowl" cx="38%" cy="36%" r="74%">
        <stop offset="0%" stopColor="#7A441D" />
        <stop offset="62%" stopColor="#B87639" />
        <stop offset="100%" stopColor="#E0AB6E" />
      </radialGradient>

      <linearGradient id="sv2-probe-body" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#49627C" />
        <stop offset="48%" stopColor="#26384C" />
        <stop offset="100%" stopColor="#121E2B" />
      </linearGradient>
      <linearGradient id="sv2-skin" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#F8D9BD" />
        <stop offset="44%" stopColor="#E4A77F" />
        <stop offset="86%" stopColor="#BA7854" />
        <stop offset="100%" stopColor="#9A5D3E" />
      </linearGradient>
      <linearGradient id="sv2-skin-side" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F8D9BD" />
        <stop offset="52%" stopColor="#E2A47B" />
        <stop offset="100%" stopColor="#B16E4B" />
      </linearGradient>
      <linearGradient id="sv2-cut-steel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9AB8D2" />
        <stop offset="28%" stopColor="#587490" />
        <stop offset="100%" stopColor="#1B2E42" />
      </linearGradient>
      <linearGradient id="sv2-cut-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#CE9154" />
        <stop offset="30%" stopColor="#9B5F2C" />
        <stop offset="100%" stopColor="#562F13" />
      </linearGradient>
      <linearGradient id="sv2-metal-cool-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#56CCF2" stopOpacity={0.62} />
        <stop offset="42%" stopColor="#3B9FD8" stopOpacity={0.28} />
        <stop offset="100%" stopColor="#2F80ED" stopOpacity={0} />
      </linearGradient>
      <radialGradient id="sv2-wood-cushion-grad" cx="50%" cy="0%" r="88%">
        <stop offset="0%" stopColor="#FFAE4A" stopOpacity={0.76} />
        <stop offset="55%" stopColor="#FF9436" stopOpacity={0.3} />
        <stop offset="100%" stopColor="#FF9436" stopOpacity={0} />
      </radialGradient>
      <linearGradient id="sv2-sun-sweep" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFD27A" stopOpacity={0} />
        <stop offset="50%" stopColor="#FFE4A0" stopOpacity={0.64} />
        <stop offset="100%" stopColor="#FF8E33" stopOpacity={0} />
      </linearGradient>

      <clipPath id="sv2-wood-clip">
        <path d="M 0 -252 C 56 -252 84 -198 80 -122 C 76 -54 46 -12 22 -8 L 32 328 C 30 362 16 378 0 378 C -16 378 -30 362 -32 328 L -22 -8 C -46 -12 -76 -54 -80 -122 C -84 -198 -56 -252 0 -252 Z" />
      </clipPath>
      {/* Rounded scientific loupe viewports — NEVER touch top wordmark! */}
      <clipPath id="sv2-loupe-left">
        <rect x={90} y={346} width={384} height={736} rx={34} />
      </clipPath>
      <clipPath id="sv2-loupe-right">
        <rect x={506} y={346} width={384} height={736} rx={34} />
      </clipPath>
      <clipPath id="sv2-panel-metal">
        <rect x={90} y={562} width={384} height={520} />
      </clipPath>
      <clipPath id="sv2-panel-wood">
        <rect x={506} y={562} width={384} height={520} />
      </clipPath>
      <clipPath id="sv2-loupe-answer">
        <rect x={140} y={346} width={700} height={732} rx={42} />
      </clipPath>
      <clipPath id="sv2-panel-answer">
        <rect x={140} y={760} width={700} height={318} />
      </clipPath>
    </defs>
  );
}

function SteelSpoon({
  x,
  y,
  glow,
  coolTint = 0,
  warmth = 0,
  scale = 1.04,
}: {
  x: number;
  y: number;
  glow: number;
  coolTint?: number;
  warmth?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Soft Gaussian contact shadow matching Orange Balloon depth */}
      <g filter="url(#sv2-soft-shadow)" opacity={0.56}>
        <ellipse cx={20} cy={-106} rx={72} ry={110} fill="#120905" />
        <path d="M -10 -12 C -20 88 -30 222 -25 336 C -23 368 -7 386 16 386 C 39 386 55 368 57 336 C 62 222 46 88 36 -12 Z" fill="#120905" />
      </g>
      {/* Subtle cool/warm surface reflection onto walnut counter */}
      <ellipse
        cx={0}
        cy={-108}
        rx={72}
        ry={106}
        fill={warmth > 0.1 ? '#FFA14A' : coolTint > 0.1 ? '#56CCF2' : '#9CC4E4'}
        filter="url(#sv2-soft-shadow)"
        opacity={0.18 + glow * 0.14 + warmth * 0.24 + coolTint * 0.24}
      />

      <path
        d="M -20 -16 C -26 88 -42 222 -38 326 C -36 360 -20 378 0 378 C 20 378 36 360 38 326 C 42 222 26 88 20 -16 Z"
        fill="url(#sv2-steel-handle)"
        stroke="#304152"
        strokeWidth={2.5}
      />
      <path d="M -8 -6 C -11 98 -22 222 -20 322 C -19 345 -10 356 -1 356" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.82} />
      <path d="M 14 6 C 18 110 28 226 25 324" stroke="#485E73" strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.45} />

      <path
        d="M 0 -248 C 52 -248 80 -196 76 -122 C 72 -58 44 -14 20 -10 L -20 -10 C -44 -14 -72 -58 -76 -122 C -80 -196 -52 -248 0 -248 Z"
        fill="url(#sv2-steel-rim)"
        stroke="#304152"
        strokeWidth={2.5}
      />
      <path
        d="M 0 -230 C 40 -230 62 -186 58 -124 C 55 -70 32 -32 0 -30 C -32 -32 -55 -70 -58 -124 C -62 -186 -40 -230 0 -230 Z"
        fill="url(#sv2-steel-bowl)"
      />
      {coolTint > 0.02 && <ellipse cx={0} cy={-130} rx={58} ry={96} fill="#56CCF2" opacity={0.22 * coolTint} />}
      {warmth > 0.02 && (
        <path
          d="M 0 -248 C 52 -248 80 -196 76 -122 C 72 -58 44 -14 20 -10 L 38 326 C 36 360 20 378 0 378 C -20 378 -36 360 -38 326 L -20 -10 C -44 -14 -72 -58 -76 -122 C -80 -196 -52 -248 0 -248 Z"
          fill="#FF8C2E"
          opacity={0.3 * warmth}
        />
      )}
      <path d="M -38 -188 C -46 -156 -44 -108 -28 -68" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.78} />
      <path d="M 24 -202 C 38 -178 44 -148 42 -118" stroke="#FFEED1" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.58} />
      {glow > 0.01 && (
        <ellipse
          cx={0}
          cy={-130}
          rx={22 + glow * 54}
          ry={18 + glow * 44}
          fill="none"
          stroke="#FFC455"
          strokeWidth={5 * (1 - glow * 0.4)}
          filter="url(#sv2-glow)"
          opacity={glow * 0.94}
        />
      )}
    </g>
  );
}

function WoodSpoon({
  x,
  y,
  glow,
  warmth = 0,
  scale = 1.04,
}: {
  x: number;
  y: number;
  glow: number;
  warmth?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g filter="url(#sv2-soft-shadow)" opacity={0.58}>
        <ellipse cx={20} cy={-106} rx={74} ry={114} fill="#120905" />
        <path d="M -12 -12 C -20 92 -28 222 -23 338 C -21 370 -5 386 18 386 C 41 386 57 370 59 338 C 64 222 48 92 38 -12 Z" fill="#120905" />
      </g>
      <path
        d="M -22 -18 C -27 88 -36 222 -32 328 C -30 362 -16 378 0 378 C 16 378 30 362 32 328 C 36 222 27 88 22 -18 Z"
        fill="url(#sv2-wood-handle)"
        stroke="#4D2810"
        strokeWidth={2.5}
      />
      <path
        d="M 0 -252 C 56 -252 84 -198 80 -122 C 76 -54 46 -12 22 -8 L -22 -8 C -46 -12 -76 -54 -80 -122 C -84 -198 -56 -252 0 -252 Z"
        fill="url(#sv2-wood-rim)"
        stroke="#4D2810"
        strokeWidth={2.5}
      />
      <path
        d="M 0 -226 C 40 -226 62 -182 58 -122 C 55 -70 32 -34 0 -32 C -32 -34 -55 -70 -58 -122 C -62 -182 -40 -226 0 -226 Z"
        fill="url(#sv2-wood-bowl)"
      />
      <g clipPath="url(#sv2-wood-clip)">
        <WoodGrainPaths />
      </g>
      {warmth > 0.02 && (
        <path
          d="M 0 -252 C 56 -252 84 -198 80 -122 C 76 -54 46 -12 22 -8 L 32 328 C 30 362 16 378 0 378 C -16 378 -30 362 -32 328 L -22 -8 C -46 -12 -76 -54 -80 -122 C -84 -198 -56 -252 0 -252 Z"
          fill="#FF9436"
          opacity={0.18 * warmth}
        />
      )}
      <path d="M -42 -206 C -64 -176 -66 -122 -56 -72" stroke="#F8D8A6" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
      <path d="M -12 6 C -15 110 -22 220 -19 322" stroke="#F4CB8F" strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.36} />
      {glow > 0.01 && (
        <ellipse
          cx={0}
          cy={-130}
          rx={22 + glow * 54}
          ry={18 + glow * 44}
          fill="none"
          stroke="#FFC455"
          strokeWidth={5 * (1 - glow * 0.4)}
          filter="url(#sv2-glow)"
          opacity={glow * 0.94}
        />
      )}
    </g>
  );
}

function KitchenBackdrop({warmth = 0, frame = 0}: {warmth?: number; frame?: number}) {
  const drift = Math.sin(frame * 0.05) * 6;
  return (
    <g>
      <rect width={1080} height={1920} fill="url(#sv2-wall-cool)" />
      {warmth > 0.01 && <rect width={1080} height={1920} fill="url(#sv2-wall-warm)" opacity={warmth} />}

      {/* Window placed at far left (clean amber backlighting like Orange Balloon — zero smudge bar!) */}
      <g opacity={0.94}>
        <rect
          x={0}
          y={10}
          width={142}
          height={560}
          fill={warmth > 0.35 ? 'url(#sv2-window-sun)' : 'url(#sv2-window-morning)'}
          stroke="#0D1E2B"
          strokeWidth={14}
        />
        <line x1={0} y1={196} x2={142} y2={196} stroke="#0D1E2B" strokeWidth={14} />
        <line x1={0} y1={392} x2={142} y2={392} stroke="#0D1E2B" strokeWidth={14} />
      </g>

      {/* Diagonal soft sunlight shaft across counter */}
      <polygon
        points={`142,20 142,560 ${960 + drift},1160 ${240 + drift},1160`}
        fill={warmth > 0.35 ? '#FFB84D' : '#FFE6B5'}
        opacity={0.1 + warmth * 0.14}
      />

      {/* Subtle kitchen backsplash lines */}
      <g stroke={warmth > 0.35 ? '#6B462C' : '#244256'} strokeWidth={2} opacity={0.36}>
        {[485, 535, 585].map((y) => (
          <line key={`th-${y}`} x1={142} y1={y} x2={1080} y2={y} />
        ))}
        {[320, 480, 640, 800, 960].map((x) => (
          <line key={`tv-${x}`} x1={x} y1={485} x2={x} y2={590} />
        ))}
      </g>

      {/* Soft shelf & potted herb back right */}
      <rect x={630} y={322} width={450} height={22} rx={5} fill="#4D2E1B" stroke="#26150B" strokeWidth={2} />
      <g transform="translate(835 272)" opacity={0.85}>
        <path d="M -42 50 L -32 -12 L 32 -12 L 42 50 Z" fill="#B86B43" />
        <ellipse cx={-28} cy={-44} rx={16} ry={40} transform={`rotate(${-26 + Math.sin(frame * 0.06) * 1.6} -28 -44)`} fill="#366B55" />
        <ellipse cx={4} cy={-56} rx={18} ry={48} transform={`rotate(${6 + Math.sin(frame * 0.05) * 1.2} 4 -56)`} fill="#458266" />
        <ellipse cx={34} cy={-38} rx={15} ry={38} transform={`rotate(${30 + Math.sin(frame * 0.07) * 1.5} 34 -38)`} fill="#285644" />
      </g>

      {/* Rich dark walnut countertop */}
      <rect x={0} y={590} width={1080} height={1330} fill="url(#sv2-counter)" />
      {warmth > 0.01 && <rect x={0} y={590} width={1080} height={1330} fill="url(#sv2-counter-warm)" opacity={warmth * 0.7} />}
      {[726, 882, 1056, 1242, 1438, 1650].map((py, i) => (
        <g key={py}>
          <rect x={0} y={py - 135} width={1080} height={18} fill="#2B150A" opacity={0.1 + (i % 2) * 0.05} />
          <line x1={0} y1={py} x2={1080} y2={py} stroke="#361B0D" strokeWidth={2.5} opacity={0.4} />
        </g>
      ))}
      <g stroke="#4A2510" strokeWidth={2.2} opacity={0.22} fill="none">
        <path d="M 40 670 Q 320 658 640 676 T 1060 668" />
        <path d="M 0 810 Q 280 824 620 804 T 1080 816" />
        <path d="M 20 980 Q 380 966 740 986 T 1080 974" />
        <path d="M 0 1155 Q 340 1140 690 1162 T 1080 1148" />
      </g>
      <rect x={0} y={588} width={1080} height={9} fill={warmth > 0.35 ? '#FFD282' : '#E8BA82'} opacity={0.5} />
      <rect x={0} y={1180} width={1080} height={740} fill="url(#sv2-floor-vig)" />
    </g>
  );
}

function ProbeThermometer({
  tipX,
  tipY,
  angleDeg,
  reading,
  lockPulse,
  contactOpacity,
}: {
  tipX: number;
  tipY: number;
  angleDeg: number;
  reading: string;
  lockPulse: number;
  contactOpacity: number;
}) {
  return (
    <g transform={`translate(${tipX} ${tipY}) rotate(${angleDeg})`}>
      {contactOpacity > 0.02 && <ellipse cx={4} cy={3} rx={10} ry={5} fill="#140C07" opacity={0.48 * contactOpacity} />}
      <path d="M 0 0 L -6 -104 L 6 -104 Z" fill="url(#sv2-steel-handle)" stroke="#2F4052" strokeWidth={2} />
      <rect x={-16} y={-118} width={32} height={22} rx={7} fill="#465D75" stroke="#182534" strokeWidth={2.5} />
      <rect x={-56} y={-276} width={112} height={164} rx={24} fill="url(#sv2-probe-body)" stroke="#111C28" strokeWidth={3} />
      <rect x={-46} y={-266} width={34} height={144} rx={15} fill="#7C98B5" opacity={0.2} />
      <rect x={-42} y={-242} width={84} height={68} rx={12} fill="#081523" stroke="#56728E" strokeWidth={2.2} />
      <text x={0} y={-197} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={31} fill="#FFC455">
        {reading}
      </text>
      <circle cx={0} cy={-146} r={8 + lockPulse * 2.5} fill={lockPulse > 0.2 ? '#4ADE80' : '#FFC455'} />
      <circle cx={0} cy={-146} r={17} fill={lockPulse > 0.2 ? '#4ADE80' : '#FFC455'} opacity={lockPulse * 0.36} />
    </g>
  );
}

/**
 * Refined anatomical cutaway finger INSIDE a scientific loupe viewport.
 * ALL internal cooling/warming washes AND nerve glow halos are strictly clipped INSIDE the skin contour!
 */
function CutawayFinger({
  x,
  y,
  press,
  coolAmount,
  warmAmount,
  nervePulse,
  width = 112,
  clipId,
}: {
  x: number;
  y: number;
  press: number;
  coolAmount: number;
  warmAmount: number;
  nervePulse: number;
  width?: number;
  clipId: string;
}) {
  const p = clamp01(press);
  const spread = p * (width * 0.14);
  const flatY = p * 5;
  const bulge = width * 0.085;
  const w = width;

  const d = [
    `M ${-w * 0.88} -500`,
    `C ${-w * 0.88} -240 ${-w * 1.0} -190 ${-w * 0.94} -146`,
    `C ${-w - bulge} -94 ${-w - spread} -38 ${-w * 0.72 - spread * 0.72} ${-8 + flatY}`,
    `C ${-w * 0.42 - spread * 0.35} ${5 - flatY * 0.2} ${w * 0.42 + spread * 0.35} ${5 - flatY * 0.2} ${w * 0.72 + spread * 0.72} ${-8 + flatY}`,
    `C ${w + spread} -38 ${w + bulge} -94 ${w * 0.94} -146`,
    `C ${w * 1.0} -190 ${w * 0.88} -240 ${w * 0.88} -500`,
    'Z',
  ].join(' ');

  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={d} />
        </clipPath>
      </defs>
      {p > 0.04 && <ellipse cx={0} cy={4} rx={w * 0.72 + spread * 0.72} ry={6 + p * 3} fill="#080504" opacity={0.55 * p} />}
      <path d={d} fill="url(#sv2-skin)" stroke="#623622" strokeWidth={3.5} />

      <g clipPath={`url(#${clipId})`}>
        {/* Warm vascular tissue core */}
        <path
          d={`M ${-w * 0.68} -500 L ${-w * 0.68} -112 C ${-w * 0.68} -58 ${-w * 0.38} -28 0 -24 C ${w * 0.38} -28 ${w * 0.68} -58 ${w * 0.68} -112 L ${w * 0.68} -500 Z`}
          fill={warmAmount > 0.15 ? '#FF6A2B' : '#FFAD5E'}
          opacity={0.28 + warmAmount * 0.32}
        />
        {coolAmount > 0.02 && (
          <ellipse cx={0} cy={-2} rx={w * 1.08 + spread} ry={46 + coolAmount * 68} fill="#56CCF2" opacity={clamp01(coolAmount * 0.76)} />
        )}
        {warmAmount > 0.05 && (
          <ellipse cx={0} cy={-2} rx={w * 1.08 + spread} ry={46 + warmAmount * 76} fill="#FF6B2B" opacity={clamp01(warmAmount * 0.62)} />
        )}
        {/* Delicate fingerprint ridges */}
        <g fill="none" stroke="#9C5E3E" strokeWidth={2} opacity={0.28} strokeLinecap="round">
          <path d={`M ${-w * 0.52} -16 Q 0 ${-4 + flatY} ${w * 0.52} -16`} />
          <path d={`M ${-w * 0.6} -28 Q 0 -18 ${w * 0.6} -28`} />
          <path d={`M ${-w * 0.42} -40 Q 0 -32 ${w * 0.42} -40`} />
        </g>
        {/* Distal joint crease */}
        <path d={`M ${-w * 0.54} -190 Q 0 -178 ${w * 0.54} -190`} fill="none" stroke="#AE6D4C" strokeWidth={3} strokeLinecap="round" opacity={0.44} />
        <path d={`M ${-w * 0.42} -168 Q 0 -158 ${w * 0.42} -168`} fill="none" stroke="#AE6D4C" strokeWidth={2} strokeLinecap="round" opacity={0.3} />
        {/* Soft upper-left rim specular */}
        <path
          d={`M ${-w * 0.76} -280 C ${-w * 0.8} -168 ${-w * 0.84} -88 ${-w * 0.46} -18`}
          fill="none"
          stroke="#FCE5D2"
          strokeWidth={7}
          strokeLinecap="round"
          opacity={0.48}
        />
        {/* Branching thermoreceptor nerves & glow halos STRICTLY clipped inside finger! */}
        <g
          fill="none"
          stroke={coolAmount > 0.25 ? '#84EEFF' : warmAmount > 0.25 ? '#FFE082' : '#FFF1C9'}
          strokeWidth={3.2 + nervePulse * 1.8}
          strokeLinecap="round"
          opacity={0.72 + nervePulse * 0.28}
        >
          <path d="M 0 -490 L 0 -106 C -20 -86 -36 -66 -48 -40" />
          <path d="M 0 -106 C 20 -86 36 -66 48 -40" />
          <path d="M 0 -106 L -3 -44" />
          <path d="M -22 -76 L -60 -56" />
          <path d="M 22 -76 L 60 -56" />
        </g>
        {[
          [-48, -40],
          [48, -40],
          [-3, -44],
          [-60, -56],
          [60, -56],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle
              cx={cx}
              cy={cy}
              r={6 + nervePulse * 3.5}
              fill={coolAmount > 0.25 ? '#56CCF2' : warmAmount > 0.25 ? '#FF8F3D' : '#FFC455'}
            />
            {nervePulse > 0.2 && (
              <circle cx={cx} cy={cy} r={14 + nervePulse * 7} fill={coolAmount > 0.25 ? '#56CCF2' : '#FF8F3D'} opacity={0.28 * nervePulse} />
            )}
          </g>
        ))}
        {p > 0.05 && (
          <path d={`M ${-w * 0.64 - spread * 0.6} 3 Q 0 6 ${w * 0.64 + spread * 0.6} 3`} fill="none" stroke="#5C321E" strokeWidth={3} opacity={0.58 * p} />
        )}
      </g>
    </g>
  );
}

/**
 * Natural angled human index finger reaching diagonally into a spoon bowl (for kitchen wide/medium shots).
 * Zero overlap with the top-left UNKNOWNENERGY wordmark and zero bleeding halos!
 */
function HandTouchFinger({
  tipX,
  tipY,
  angleDeg,
  press,
  tint = 'none',
  tintAmt = 0,
  clipId,
}: {
  tipX: number;
  tipY: number;
  angleDeg: number;
  press: number;
  tint?: 'none' | 'cool' | 'warm';
  tintAmt?: number;
  clipId: string;
}) {
  const p = clamp01(press);
  const spread = p * 6;
  const flatY = p * 4;
  // Local coordinates: fingertip pad touches (0, 0); finger extends continuously OFF the frame edge (x=860)!
  const d = [
    `M 860 -92`,
    `C 560 -78 320 -66 196 -58`,
    `C 138 -54 90 -48 54 -44`,
    `C 14 -37 -18 -26 -24 ${-4 + flatY}`,
    `C -28 ${12 - flatY * 0.3} -8 ${22 + spread} 26 ${20 + spread}`,
    `C 86 18 220 18 360 28`,
    `C 540 40 700 48 860 54`,
    'Z',
  ].join(' ');
  return (
    <g transform={`translate(${tipX} ${tipY}) rotate(${angleDeg})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={d} />
        </clipPath>
      </defs>
      {/* Grounded contact shadow on spoon bowl */}
      <ellipse cx={6} cy={14} rx={36 + spread * 2} ry={16} fill="#160B06" filter="url(#sv2-med-blur)" opacity={0.28 + p * 0.34} />
      <path d={d} fill="url(#sv2-skin-side)" stroke="#623622" strokeWidth={2.8} />
      <g clipPath={`url(#${clipId})`}>
        {tint === 'cool' && tintAmt > 0.02 && (
          <ellipse cx={4} cy={6} rx={52} ry={34} fill="#56CCF2" opacity={clamp01(tintAmt * 0.72)} />
        )}
        {tint === 'warm' && tintAmt > 0.02 && (
          <ellipse cx={4} cy={6} rx={56} ry={36} fill="#FF6B2B" opacity={clamp01(tintAmt * 0.68)} />
        )}
        {/* Realistic dorsal fingernail crest */}
        <path
          d="M -16 -6 C -16 -22 10 -32 34 -28 C 36 -12 30 2 10 2 Z"
          fill="#FCE5D8"
          stroke="#C5917A"
          strokeWidth={1.8}
          opacity={0.78}
        />
        {/* Soft upper-edge knuckle highlight */}
        <path d="M 52 -34 C 110 -44 190 -52 260 -56" fill="none" stroke="#FFF0E0" strokeWidth={6} strokeLinecap="round" opacity={0.44} />
        {/* Delicate DIP & PIP knuckle creases */}
        <path d="M 88 -42 Q 94 -22 86 -6" fill="none" stroke="#A66647" strokeWidth={2.5} strokeLinecap="round" opacity={0.48} />
        <path d="M 102 -42 Q 108 -24 100 -8" fill="none" stroke="#A66647" strokeWidth={2} strokeLinecap="round" opacity={0.34} />
        <path d="M 188 -50 Q 194 -26 184 -4" fill="none" stroke="#A66647" strokeWidth={2.6} strokeLinecap="round" opacity={0.42} />
      </g>
    </g>
  );
}

function WoodFiberStructure() {
  const bands = [590, 686, 804, 916, 1026];
  const pockets = [
    [556, 626, 36, 15, -8],
    [654, 648, 48, 17, 5],
    [772, 620, 42, 14, -4],
    [852, 658, 28, 13, 8],
    [574, 724, 46, 18, 4],
    [688, 740, 34, 16, -6],
    [796, 718, 50, 19, 3],
    [612, 828, 52, 20, -5],
    [742, 812, 38, 16, 7],
    [840, 848, 36, 17, -4],
    [554, 930, 34, 19, 6],
    [650, 954, 56, 18, -3],
    [784, 932, 44, 21, 5],
    [588, 1044, 48, 22, -4],
    [714, 1026, 42, 17, 6],
    [826, 1054, 38, 19, -6],
  ];
  return (
    <g>
      {bands.map((by, i) => (
        <path
          key={by}
          d={`M 502 ${by} Q 620 ${by + (i % 2 ? 15 : -13)} 730 ${by + 7} T 896 ${by - 6}`}
          fill="none"
          stroke="#7A451F"
          strokeWidth={15}
          opacity={0.34}
        />
      ))}
      <g fill="none" stroke="#E0AC72" strokeWidth={2.5} opacity={0.28}>
        <path d="M 504 612 C 620 598 760 634 896 612" />
        <path d="M 504 700 C 650 722 780 684 896 706" />
        <path d="M 504 800 C 630 778 740 824 896 796" />
        <path d="M 504 906 C 610 928 770 888 896 912" />
        <path d="M 504 1012 C 640 990 780 1028 896 1008" />
      </g>
      {pockets.map(([cx, cy, rx, ry, rot], idx) => (
        <g key={idx} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
          <ellipse rx={rx} ry={ry} fill="#3F210D" opacity={0.58} stroke="#CE9052" strokeWidth={2.4} />
          <ellipse cx={-rx * 0.18} cy={-ry * 0.18} rx={rx * 0.45} ry={ry * 0.36} fill="#7B4C27" opacity={0.34} />
        </g>
      ))}
    </g>
  );
}

/**
 * Scenes 1–2 (frames 0..196):
 * "Why does a metal spoon feel colder than a wooden one?" (0..81)
 * "Surprisingly, they can be exactly the same temperature." (106..182)
 */
export function OpeningEquilibriumV2({frame}: {frame: number}) {
  const metalCue = frame >= 18 && frame < 68 ? Math.sin(clamp01((frame - 18) / 50) * Math.PI) : 0;
  const woodCue = frame >= 60 && frame < 94 ? Math.sin(clamp01((frame - 60) / 34) * Math.PI) : 0;

  // Natural angled finger enters from right edge — NEVER touches top-left UNKNOWNENERGY wordmark!
  const showHookFinger = frame >= 8 && frame < 92;
  const hfProgress = move(frame, 8, 28);
  const hfShift = move(frame, 52, 72);
  // Extended right exit so finger clears frame cleanly without floating end
  const hfOut = move(frame, 78, 92);
  const hfTipX = 310 + hfShift * 330 + (1 - hfProgress) * 520 + hfOut * 540;
  const hfDip = frame < 52 ? Math.sin(clamp01((frame - 18) / 30) * Math.PI) : Math.sin(clamp01((frame - 58) / 22) * Math.PI);
  const hfTipY = 626 - hfDip * 4 + (1 - hfProgress) * -28;

  const probeIn = settle(Math.max(0, frame - 82), 30);
  const touchWood = move(frame, 92, 112);
  const sweep = move(frame, 128, 152);
  const arcY = -lift(sweep, 150);
  const probeX = 635 + (305 - 635) * sweep;
  const probeY = frame < 92 ? 390 + (1 - probeIn) * -170 : frame < 128 ? 390 + touchWood * 231 : 621 + arcY;
  const probeAngle = frame < 128 ? 26 - 8 * touchWood : 18 - 36 * sweep;
  const onWood = frame >= 110 && frame <= 128 ? 1 : 0;
  const onSteel = frame >= 150 ? 1 : 0;
  const woodGlow = frame >= 112 && frame < 138 ? clamp01(1 - Math.abs(frame - 122) / 14) : woodCue * 0.45;
  const steelGlow = frame >= 152 && frame < 190 ? clamp01(1 - Math.abs(frame - 166) / 18) : metalCue * 0.45;
  const reading = frame < 110 ? '--°C' : '22°C';
  const camScale = 1 + move(frame, 0, 196) * 0.035;

  return (
    <g>
      <KitchenBackdrop warmth={0} frame={frame} />
      <g transform={`translate(470 756) scale(${camScale}) translate(-470 -756)`}>
        <SteelSpoon x={305} y={760} glow={steelGlow} coolTint={metalCue * 0.85} scale={1.04} />
        <WoodSpoon x={635} y={760} glow={woodGlow} scale={1.04} />

        {/* Natural angled human index finger tapping steel -> wood from the RIGHT */}
        {showHookFinger && (
          <HandTouchFinger
            tipX={hfTipX}
            tipY={hfTipY}
            angleDeg={-22}
            press={hfDip * 0.65}
            tint={frame < 52 ? 'cool' : 'none'}
            tintAmt={frame < 52 ? metalCue * 0.65 : 0}
            clipId="sv2-hook-side-finger"
          />
        )}

        {/* Badges strictly above y=1210 caption & Engagement safe zone */}
        {frame >= 116 && (
          <g transform={`translate(635 1184) scale(${settle(frame - 116, 30)})`}>
            <rect x={-76} y={-30} width={152} height={58} rx={16} fill="#081523" stroke="#FFB52E" strokeWidth={3} />
            <text x={0} y={10} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={34} fill="#FFC455">
              22°C
            </text>
          </g>
        )}
        {frame >= 156 && (
          <g transform={`translate(305 1184) scale(${settle(frame - 156, 30)})`}>
            <rect x={-76} y={-30} width={152} height={58} rx={16} fill="#081523" stroke="#FFB52E" strokeWidth={3} />
            <text x={0} y={10} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={34} fill="#FFC455">
              22°C
            </text>
          </g>
        )}
        {frame >= 164 && (
          <g transform={`translate(470 1184) scale(${settle(frame - 164, 30)})`}>
            <circle cx={0} cy={0} r={28} fill="#FFC455" stroke="#081523" strokeWidth={4} />
            <text x={0} y={12} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={900} fontSize={40} fill="#081523">
              =
            </text>
          </g>
        )}

        {frame >= 82 && (
          <ProbeThermometer
            tipX={probeX}
            tipY={probeY}
            angleDeg={probeAngle}
            reading={reading}
            lockPulse={Math.max(onWood, onSteel)}
            contactOpacity={Math.max(onWood, onSteel)}
          />
        )}
      </g>
    </g>
  );
}

/**
 * Scenes 3–4 (frames 196..396):
 * Twin glass-rimmed scientific cutaway loupes positioned at y=346..1082 —
 * completely clear of the top-left UNKNOWNENERGY wordmark (top:245) AND bottom captions (1380)!
 */
export function HeatRaceV2({frame}: {frame: number}) {
  const f = frame - 196;
  const drop = move(f, 0, 26);
  const press = move(f, 20, 42);
  const fingerY = 562 + (1 - drop) * -68;

  const metalAccel = move(f, 64, 126);
  const coolMetal = move(f, 76, 158);
  const woodFocus = move(f, 144, 174);
  const flowOn = clamp01((f - 36) / 24);
  const nerveMetal = f >= 76 ? 0.45 + 0.55 * Math.abs(Math.sin((f - 76) * 0.3)) : 0.16;
  const nerveWood = 0.15;

  const metalSpeed = 0.02 + metalAccel * 0.048;
  const metalPulses = Array.from({length: 18}, (_, i) => {
    const lane = i % 5;
    const x = 136 + lane * 72;
    const phase = (f * metalSpeed + i * 0.17) % 1;
    const y = 576 + phase * 490;
    const op = flowOn * Math.sin(phase * Math.PI) * (0.68 + metalAccel * 0.32);
    return {x, y, op, key: i};
  });

  const woodPulses = Array.from({length: 13}, (_, i) => {
    const spread = (i - 6) * 24;
    const phase = (f * 0.012 + i * 0.21) % 1;
    const y = 574 + phase * 68;
    const op = flowOn * (0.5 + 0.42 * Math.sin((f + i * 11) * 0.16));
    return {x: 698 + spread + Math.sin(i * 2.1 + f * 0.06) * 10, y, op, key: i};
  });

  return (
    <g>
      <rect width={1080} height={1920} fill="#0A1826" />
      <circle cx={282} cy={710} r={340} fill="#2F80ED" opacity={0.14 + coolMetal * 0.18} />
      <circle cx={698} cy={710} r={320} fill="#FF9F43" opacity={0.14 + woodFocus * 0.18} />

      {/* Left Loupe: METAL */}
      <g opacity={1 - woodFocus * 0.18}>
        <g clipPath="url(#sv2-loupe-left)">
          {/* Soft dark interior behind finger */}
          <rect x={90} y={346} width={384} height={220} fill="#142C44" />
          {/* Steel lattice block */}
          <rect x={90} y={562} width={384} height={520} fill="url(#sv2-cut-steel)" />
          <g clipPath="url(#sv2-panel-metal)">
            {Array.from({length: 8}, (_, row) =>
              Array.from({length: 6}, (_, col) => {
                const ax = 128 + col * 61 + (row % 2) * 18;
                const ay = 598 + row * 64;
                return (
                  <g key={`${row}-${col}`}>
                    <circle cx={ax} cy={ay} r={13} fill="#93B2CD" opacity={0.34} />
                    <circle cx={ax - 3.5} cy={ay - 3.5} r={4.5} fill="#E7F4FF" opacity={0.56} />
                  </g>
                );
              }),
            )}
            <rect
              x={90}
              y={562}
              width={384}
              height={110 + coolMetal * 410}
              fill="url(#sv2-metal-cool-grad)"
              opacity={0.45 + coolMetal * 0.55}
            />
            <g filter="url(#sv2-glow)">
              {metalPulses.map((p) => (
                <g key={p.key} opacity={p.op}>
                  <line x1={p.x} y1={p.y - (20 + metalAccel * 30)} x2={p.x} y2={p.y} stroke="#FFC455" strokeWidth={6} strokeLinecap="round" opacity={0.58} />
                  <circle cx={p.x} cy={p.y} r={8.5} fill="#FF9F43" />
                  <circle cx={p.x} cy={p.y} r={4} fill="#FFF4CC" />
                </g>
              ))}
            </g>
            {flowOn > 0.05 && (
              <g opacity={0.95}>
                <line
                  x1={282}
                  y1={594}
                  x2={282}
                  y2={594 + flowOn * (126 + metalAccel * 260)}
                  stroke="#FFC455"
                  strokeWidth={11}
                  strokeLinecap="round"
                  strokeDasharray="20 14"
                />
                <polygon
                  points={`260,${588 + flowOn * (126 + metalAccel * 260)} 304,${588 + flowOn * (126 + metalAccel * 260)} 282,${630 + flowOn * (126 + metalAccel * 260)}`}
                  fill="#FFC455"
                />
              </g>
            )}
          </g>
          {/* Steel top contact edge line */}
          <line x1={90} y1={562} x2={474} y2={562} stroke="#BFD9EE" strokeWidth={4} />
          <CutawayFinger
            x={282}
            y={fingerY}
            press={press}
            coolAmount={coolMetal}
            warmAmount={0}
            nervePulse={nerveMetal}
            width={110}
            clipId="sv2-race-metal-finger"
          />
        </g>
        <rect x={90} y={346} width={384} height={736} rx={34} fill="none" stroke="#89ACC9" strokeWidth={4} />

        <rect x={158} y={1106} width={248} height={56} rx={16} fill="#10253A" stroke="#56CCF2" strokeWidth={3} />
        <text x={282} y={1144} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={29} fill="#D9F5FF">
          {metalAccel > 0.25 ? 'METAL · FAST' : 'METAL'}
        </text>
      </g>

      {/* Right Loupe: WOOD */}
      <g opacity={0.82 + woodFocus * 0.18}>
        <g clipPath="url(#sv2-loupe-right)">
          <rect x={506} y={346} width={384} height={220} fill="#1C2936" />
          <rect x={506} y={562} width={384} height={520} fill="url(#sv2-cut-wood)" />
          <g clipPath="url(#sv2-panel-wood)">
            <WoodFiberStructure />
            <ellipse cx={698} cy={572} rx={174} ry={60 + flowOn * 44} fill="url(#sv2-wood-cushion-grad)" />
            <g filter="url(#sv2-glow)">
              {woodPulses.map((p) => (
                <g key={p.key} opacity={p.op}>
                  <circle cx={p.x} cy={p.y} r={8.5} fill="#FFB347" />
                  <circle cx={p.x} cy={p.y} r={4} fill="#FFF4CC" />
                </g>
              ))}
            </g>
            {flowOn > 0.05 && (
              <g opacity={0.9}>
                <line x1={698} y1={594} x2={698} y2={594 + flowOn * 68} stroke="#FFB347" strokeWidth={10} strokeLinecap="round" />
                <polygon points={`678,${588 + flowOn * 68} 718,${588 + flowOn * 68} 698,${622 + flowOn * 68}`} fill="#FFB347" />
              </g>
            )}
          </g>
          <line x1={506} y1={562} x2={890} y2={562} stroke="#E8B982" strokeWidth={4} />
          <CutawayFinger
            x={698}
            y={fingerY}
            press={press}
            coolAmount={0}
            warmAmount={0.22 + woodFocus * 0.26}
            nervePulse={nerveWood}
            width={110}
            clipId="sv2-race-wood-finger"
          />
        </g>
        <rect x={506} y={346} width={384} height={736} rx={34} fill="none" stroke="#E0AA6E" strokeWidth={4} />

        <rect x={574} y={1106} width={248} height={56} rx={16} fill="#2A1B10" stroke="#FFB347" strokeWidth={3} />
        <text x={698} y={1144} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={29} fill="#FFE6B5">
          {woodFocus > 0.2 ? 'WOOD · SLOW' : 'WOOD'}
        </text>
      </g>

      <rect x={0} y={1200} width={1080} height={720} fill="url(#sv2-floor-vig)" />
    </g>
  );
}

/**
 * Scene 5 (frames 396..462): "That's why metal feels colder."
 * Single macro scientific loupe (y=346..1078) — zero chopped floating top, zero wordmark overlap!
 */
export function ColdAnswerFocusV2({frame}: {frame: number}) {
  const f = frame - 396;
  const enter = move(f, 0, 18);
  const cool = 0.55 + move(f, 12, 42) * 0.45;
  const nervePulse = 0.5 + 0.5 * Math.abs(Math.sin(f * 0.34));
  const barLevel = 0.62 - move(f, 10, 40) * 0.42;

  return (
    <g>
      <rect width={1080} height={1920} fill="#081624" />
      <circle cx={490} cy={690} r={430} fill="#2F80ED" opacity={0.18} />

      <g clipPath="url(#sv2-loupe-answer)">
        <rect x={140} y={346} width={700} height={418} fill="#142B42" />
        <rect x={140} y={760} width={700} height={318} fill="url(#sv2-cut-steel)" />
        <g clipPath="url(#sv2-panel-answer)">
          {Array.from({length: 5}, (_, row) =>
            Array.from({length: 10}, (_, col) => {
              const ax = 178 + col * 68 + (row % 2) * 20;
              const ay = 796 + row * 64;
              return (
                <g key={`${row}-${col}`}>
                  <circle cx={ax} cy={ay} r={13} fill="#93B2CD" opacity={0.34} />
                  <circle cx={ax - 3.5} cy={ay - 3.5} r={4.5} fill="#E7F4FF" opacity={0.56} />
                </g>
              );
            }),
          )}
          <rect x={140} y={760} width={700} height={318} fill="url(#sv2-metal-cool-grad)" opacity={0.86} />
          <g filter="url(#sv2-glow)">
            {Array.from({length: 10}, (_, i) => {
              const x = 195 + i * 64;
              const phase = (f * 0.068 + i * 0.14) % 1;
              const y = 768 + phase * 290;
              return (
                <g key={i} opacity={Math.sin(phase * Math.PI) * 0.94}>
                  <line x1={x} y1={y - 34} x2={x} y2={y} stroke="#FFC455" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
                  <circle cx={x} cy={y} r={8.5} fill="#FF9F43" />
                </g>
              );
            })}
          </g>
        </g>
        <line x1={140} y1={760} x2={840} y2={760} stroke="#BFD9EE" strokeWidth={4} />
        <CutawayFinger
          x={465}
          y={760}
          press={0.68}
          coolAmount={cool}
          warmAmount={0}
          nervePulse={nervePulse}
          width={142}
          clipId="sv2-answer-finger"
        />

        {/* Sleek capillary skin-temperature bar inside the loupe */}
        <g transform="translate(740 538)" opacity={enter}>
          <rect x={-18} y={-90} width={36} height={220} rx={18} fill="#081523" stroke="#7A9CB8" strokeWidth={3} />
          <rect x={-10} y={114 - barLevel * 188} width={20} height={barLevel * 188} rx={10} fill="#56CCF2" />
          <circle cx={0} cy={126} r={24} fill="#56CCF2" stroke="#081523" strokeWidth={3} />
        </g>
      </g>
      <rect x={140} y={346} width={700} height={732} rx={42} fill="none" stroke="#89ACC9" strokeWidth={4} />

      <rect x={296} y={1102} width={388} height={58} rx={16} fill="#10253A" stroke="#56CCF2" strokeWidth={3} />
      <text x={490} y={1141} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={29} fill="#D9F5FF">
        SKIN COOLS · FEELS COLD
      </text>
      <rect x={0} y={1200} width={1080} height={720} fill="url(#sv2-floor-vig)" />
    </g>
  );
}

/**
 * Scenes 6–7 (frames 462..684):
 * Smooth golden sun-sweep back to sunlit kitchen counter -> angled human hands touch both warm spoons ->
 * heat pulses visibly reverse UPWARD into fingers -> playful recoil off metal on "hotter!" (586) ->
 * serene warm kitchen ending hold across 606..684 behind locked StudioMaster Engagement card!
 */
export function HotReversalV2({frame}: {frame: number}) {
  const f = frame - 462;
  const warmth = move(f, 0, 32);
  const handIn = move(f, 22, 54);
  // Playful pull-back recoil on "hotter!" (frame 586 -> f=124)
  const recoil = f >= 120 ? move(f, 120, 138) : 0;
  const leftPress = handIn * (1 - recoil);
  const rightPress = handIn;

  // Left finger enters cleanly from LOWER-LEFT / UPPER-LEFT-BELOW-WORDMARK angle (180 + 28 deg!)
  const leftTipX = 305 - (1 - handIn) * 140 - recoil * 68;
  const leftTipY = 632 - (1 - handIn) * 40 - recoil * 42;
  const rightTipX = 635 + (1 - handIn) * 140;
  const rightTipY = 632 - (1 - handIn) * 40;

  const reverseFlow = clamp01((f - 60) / 24) * (1 - move(frame, 606, 622));
  const lanes = [-34, 18, -14, 32, -26, 6, 26, -4];
  const metalPulses = Array.from({length: 8}, (_, i) => {
    const phase = (f * 0.056 + ((i * 37) % 10) * 0.1) % 1;
    const x = 305 + lanes[i];
    const y = 708 - phase * 118;
    return {x, y, op: reverseFlow * Math.sin(phase * Math.PI) * 0.96, key: i};
  });
  const woodLanes = [-22, 16, -6, 22];
  const woodPulses = Array.from({length: 4}, (_, i) => {
    const phase = (f * 0.016 + ((i * 29) % 10) * 0.1) % 1;
    const x = 635 + woodLanes[i];
    const y = 704 - phase * 62;
    return {x, y, op: reverseFlow * Math.sin(phase * Math.PI) * 0.72, key: i};
  });

  const shimmer = Math.sin(frame * 0.09) * 0.08;
  const sweepX = -460 + move(f, 0, 30) * 1680;

  return (
    <g>
      <KitchenBackdrop warmth={warmth} frame={frame} />

      {/* Warm sunlit shimmer waves rising from both spoons */}
      <g fill="none" stroke="#FFC455" strokeWidth={4} strokeLinecap="round" opacity={0.36 + shimmer}>
        {[275, 305, 335, 605, 635, 665].map((sx, idx) => (
          <path key={sx} d={`M ${sx} ${540 - ((frame * 1.4 + idx * 14) % 60)} q 10 -16 0 -32 t 0 -32`} />
        ))}
      </g>

      <SteelSpoon x={305} y={760} glow={reverseFlow * 0.35} warmth={warmth} scale={1.04} />
      <WoodSpoon x={635} y={760} glow={0} warmth={warmth * 0.65} scale={1.04} />

      {/* Luminous upward heat pulses (metal rushes much faster!) */}
      <g filter="url(#sv2-glow)">
        {metalPulses.map((p) => (
          <g key={`m-${p.key}`} opacity={p.op}>
            <line x1={p.x} y1={p.y + 24} x2={p.x} y2={p.y} stroke="#FF8A33" strokeWidth={5} strokeLinecap="round" opacity={0.62} />
            <circle cx={p.x} cy={p.y} r={8} fill="#FF6B2B" />
            <circle cx={p.x} cy={p.y} r={3.6} fill="#FFF2B2" />
          </g>
        ))}
        {woodPulses.map((p) => (
          <g key={`w-${p.key}`} opacity={p.op}>
            <circle cx={p.x} cy={p.y} r={7.2} fill="#FFB347" />
          </g>
        ))}
      </g>

      {/* Upward reversal arrows anchored cleanly on spoon rims */}
      {reverseFlow > 0.15 && frame < 606 && (
        <g opacity={reverseFlow * 0.92}>
          <path d="M 305 688 L 305 642" stroke="#FF8F3D" strokeWidth={7} strokeLinecap="round" />
          <polygon points="292,650 318,650 305,626" fill="#FF8F3D" />
          <path d="M 635 688 L 635 664" stroke="#FFB347" strokeWidth={6} strokeLinecap="round" />
          <polygon points="624,670 646,670 635,652" fill="#FFB347" />
        </g>
      )}

      {/* Angled natural hands entering from LEFT and RIGHT — wordmark 100% clear! */}
      {frame < 606 && (
        <>
          <g transform={`translate(${leftTipX} ${leftTipY}) scale(-1 1)`}>
            <HandTouchFinger
              tipX={0}
              tipY={0}
              angleDeg={-20}
              press={leftPress}
              tint="warm"
              tintAmt={reverseFlow * 0.9}
              clipId="sv2-hot-left-hand"
            />
          </g>
          <HandTouchFinger
            tipX={rightTipX}
            tipY={rightTipY}
            angleDeg={-20}
            press={rightPress}
            tint="warm"
            tintAmt={reverseFlow * 0.25}
            clipId="sv2-hot-right-hand"
          />
        </>
      )}

      {f >= 82 && frame < 606 && (
        <g transform={`translate(305 1176) scale(${settle(f - 82, 30)})`}>
          <rect x={-110} y={-28} width={220} height={54} rx={16} fill="#2A120A" stroke="#FF7034" strokeWidth={3} />
          <text x={0} y={9} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={27} fill="#FFE2B0">
            FEELS HOTTER
          </text>
        </g>
      )}
      {f >= 82 && frame < 606 && (
        <g transform={`translate(635 1176) scale(${settle(f - 82, 30)})`}>
          <rect x={-96} y={-28} width={192} height={54} rx={16} fill="#21160E" stroke="#FFB347" strokeWidth={3} />
          <text x={0} y={9} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={27} fill="#FFE8C2">
            GENTLER
          </text>
        </g>
      )}

      {f < 32 && <rect x={sweepX} y={0} width={580} height={1920} fill="url(#sv2-sun-sweep)" transform="skewX(-18)" />}
    </g>
  );
}
