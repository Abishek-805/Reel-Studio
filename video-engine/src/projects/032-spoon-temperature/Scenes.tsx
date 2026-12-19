import React from 'react';
import {lift, move, settle} from '../../components/filmMotion';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const WoodGrainPaths = () => (
  <g stroke="#643615" strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.44}>
    <path d="M -30 -250 C -18 -140 -28 -20 -18 110 C -10 205 -24 290 -15 344" />
    <path d="M -11 -262 C -2 -130 -12 -10 -2 120 C 5 212 -9 296 -1 352" />
    <path d="M 10 -260 C 20 -145 8 -15 16 115 C 23 206 10 292 18 350" />
    <path d="M 28 -244 C 36 -140 24 -25 32 100 C 38 188 26 272 30 332" />
    <path d="M -42 -154 C -60 -122 -62 -72 -40 -36" strokeWidth={2} opacity={0.35} />
    <path d="M 40 -152 C 58 -118 60 -68 40 -34" strokeWidth={2} opacity={0.35} />
  </g>
);

export function FilmDefs() {
  return (
    <defs>
      <linearGradient id="f32-wall-cool" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#143247" />
        <stop offset="55%" stopColor="#1D445A" />
        <stop offset="100%" stopColor="#0E2434" />
      </linearGradient>
      <linearGradient id="f32-wall-warm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#462C1E" />
        <stop offset="52%" stopColor="#5C3620" />
        <stop offset="100%" stopColor="#261710" />
      </linearGradient>
      <linearGradient id="f32-window-morning" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE4AC" />
        <stop offset="60%" stopColor="#F8BE72" />
        <stop offset="100%" stopColor="#E49654" />
      </linearGradient>
      <linearGradient id="f32-window-sun" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="55%" stopColor="#FFB84D" />
        <stop offset="100%" stopColor="#F27A33" />
      </linearGradient>
      <linearGradient id="f32-counter" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#B88351" />
        <stop offset="32%" stopColor="#946238" />
        <stop offset="100%" stopColor="#4F3018" />
      </linearGradient>
      <linearGradient id="f32-counter-warm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#CF8C4E" />
        <stop offset="35%" stopColor="#A66432" />
        <stop offset="100%" stopColor="#522C14" />
      </linearGradient>
      <linearGradient id="f32-floor-vig" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0B192C" stopOpacity={0} />
        <stop offset="100%" stopColor="#06101C" stopOpacity={0.78} />
      </linearGradient>
      <linearGradient id="f32-steel-handle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#7E94AB" />
        <stop offset="28%" stopColor="#EDF5FC" />
        <stop offset="66%" stopColor="#9DB2C7" />
        <stop offset="100%" stopColor="#5D7187" />
      </linearGradient>
      <linearGradient id="f32-steel-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F8FCFF" />
        <stop offset="52%" stopColor="#AFC3D8" />
        <stop offset="100%" stopColor="#5B7087" />
      </linearGradient>
      <radialGradient id="f32-steel-bowl" cx="38%" cy="35%" r="72%">
        <stop offset="0%" stopColor="#7B90A6" />
        <stop offset="58%" stopColor="#C7D7E7" />
        <stop offset="100%" stopColor="#F0F6FC" />
      </radialGradient>
      <linearGradient id="f32-wood-handle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#DC9F5F" />
        <stop offset="36%" stopColor="#C98A49" />
        <stop offset="78%" stopColor="#9B5F2C" />
        <stop offset="100%" stopColor="#74421B" />
      </linearGradient>
      <linearGradient id="f32-wood-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E9BA7D" />
        <stop offset="55%" stopColor="#C18141" />
        <stop offset="100%" stopColor="#7E4920" />
      </linearGradient>
      <radialGradient id="f32-wood-bowl" cx="42%" cy="38%" r="70%">
        <stop offset="0%" stopColor="#885024" />
        <stop offset="65%" stopColor="#BD7E41" />
        <stop offset="100%" stopColor="#DEA96C" />
      </radialGradient>
      <linearGradient id="f32-probe-body" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#425972" />
        <stop offset="48%" stopColor="#26384C" />
        <stop offset="100%" stopColor="#142130" />
      </linearGradient>
      <linearGradient id="f32-skin" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#F7D5B7" />
        <stop offset="46%" stopColor="#E5AB84" />
        <stop offset="100%" stopColor="#B87653" />
      </linearGradient>
      <linearGradient id="f32-cut-steel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#98B5CE" />
        <stop offset="28%" stopColor="#5D7893" />
        <stop offset="100%" stopColor="#203448" />
      </linearGradient>
      <linearGradient id="f32-cut-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#CC8F52" />
        <stop offset="30%" stopColor="#9E632F" />
        <stop offset="100%" stopColor="#5C3316" />
      </linearGradient>
      {/* Smooth vertical cooling fade inside steel cutaway (NO hard horizontal line!) */}
      <linearGradient id="f32-metal-cool-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#56CCF2" stopOpacity={0.55} />
        <stop offset="45%" stopColor="#3B9FD8" stopOpacity={0.28} />
        <stop offset="100%" stopColor="#2F80ED" stopOpacity={0} />
      </linearGradient>
      <radialGradient id="f32-wood-cushion-grad" cx="50%" cy="0%" r="88%">
        <stop offset="0%" stopColor="#FFAE4A" stopOpacity={0.68} />
        <stop offset="55%" stopColor="#FF9436" stopOpacity={0.28} />
        <stop offset="100%" stopColor="#FF9436" stopOpacity={0} />
      </radialGradient>
      <linearGradient id="f32-sun-sweep" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFD27A" stopOpacity={0} />
        <stop offset="50%" stopColor="#FFD27A" stopOpacity={0.55} />
        <stop offset="100%" stopColor="#FF9436" stopOpacity={0} />
      </linearGradient>
      <clipPath id="f32-wood-clip">
        <path d="M 0 -252 C 56 -252 84 -198 80 -122 C 76 -54 46 -12 22 -8 L 32 328 C 30 362 16 378 0 378 C -16 378 -30 362 -32 328 L -22 -8 C -46 -12 -76 -54 -80 -122 C -84 -198 -56 -252 0 -252 Z" />
      </clipPath>
      <clipPath id="f32-panel-metal">
        <rect x={92} y={536} width={376} height={542} rx={26} />
      </clipPath>
      <clipPath id="f32-panel-wood">
        <rect x={512} y={536} width={376} height={542} rx={26} />
      </clipPath>
      <clipPath id="f32-single-skin-clip">
        <path d="M -164 -680 L -164 -260 C -174 -150 -168 -66 -120 -12 C -78 18 78 18 120 -12 C 168 -66 174 -150 164 -260 L 164 -680 Z" />
      </clipPath>
    </defs>
  );
}

function SteelSpoon({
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
      <ellipse cx={16} cy={-108} rx={72} ry={110} fill="#1B100A" opacity={0.38} />
      <path
        d="M -14 -14 C -24 85 -34 220 -29 335 C -27 368 -11 384 12 384 C 35 384 51 368 53 335 C 58 220 42 85 32 -14 Z"
        fill="#1B100A"
        opacity={0.34}
      />
      <ellipse cx={-4} cy={-108} rx={68} ry={102} fill={warmth > 0.1 ? '#FFA14A' : '#8FB8DA'} opacity={0.14 + glow * 0.12 + warmth * 0.18} />

      <path
        d="M -20 -16 C -26 88 -42 222 -38 326 C -36 360 -20 378 0 378 C 20 378 36 360 38 326 C 42 222 26 88 20 -16 Z"
        fill="url(#f32-steel-handle)"
        stroke="#3A4C5E"
        strokeWidth={2.8}
      />
      <path d="M -8 -6 C -11 98 -22 222 -20 322 C -19 345 -10 356 -1 356" stroke="#F6FBFF" strokeWidth={7.5} strokeLinecap="round" fill="none" opacity={0.78} />
      <path d="M 14 6 C 18 110 28 226 25 324" stroke="#485E73" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.48} />

      <path
        d="M 0 -248 C 52 -248 80 -196 76 -122 C 72 -58 44 -14 20 -10 L -20 -10 C -44 -14 -72 -58 -76 -122 C -80 -196 -52 -248 0 -248 Z"
        fill="url(#f32-steel-rim)"
        stroke="#3A4C5E"
        strokeWidth={2.8}
      />
      <path
        d="M 0 -230 C 40 -230 62 -186 58 -124 C 55 -70 32 -32 0 -30 C -32 -32 -55 -70 -58 -124 C -62 -186 -40 -230 0 -230 Z"
        fill="url(#f32-steel-bowl)"
      />
      {warmth > 0.02 && (
        <path
          d="M 0 -248 C 52 -248 80 -196 76 -122 C 72 -58 44 -14 20 -10 L 38 326 C 36 360 20 378 0 378 C -20 378 -36 360 -38 326 L -20 -10 C -44 -14 -72 -58 -76 -122 C -80 -196 -52 -248 0 -248 Z"
          fill="#FF9436"
          opacity={0.28 * warmth}
        />
      )}
      <path d="M -38 -188 C -46 -156 -44 -108 -28 -68" stroke="#FFFFFF" strokeWidth={9.5} strokeLinecap="round" fill="none" opacity={0.68} />
      <path d="M 24 -202 C 38 -178 44 -148 42 -118" stroke="#DCE8F4" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.5} />
      {glow > 0.01 && (
        <ellipse
          cx={0}
          cy={-130}
          rx={22 + glow * 54}
          ry={18 + glow * 44}
          fill="none"
          stroke="#FFC455"
          strokeWidth={5 * (1 - glow * 0.4)}
          opacity={glow * 0.92}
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
      <ellipse cx={16} cy={-108} rx={74} ry={114} fill="#1B100A" opacity={0.4} />
      <path
        d="M -16 -14 C -24 90 -32 220 -27 338 C -25 370 -9 386 14 386 C 37 386 53 370 55 338 C 60 220 44 90 34 -14 Z"
        fill="#1B100A"
        opacity={0.36}
      />
      <path
        d="M -22 -18 C -27 88 -36 222 -32 328 C -30 362 -16 378 0 378 C 16 378 30 362 32 328 C 36 222 27 88 22 -18 Z"
        fill="url(#f32-wood-handle)"
        stroke="#593013"
        strokeWidth={2.8}
      />
      <path
        d="M 0 -252 C 56 -252 84 -198 80 -122 C 76 -54 46 -12 22 -8 L -22 -8 C -46 -12 -76 -54 -80 -122 C -84 -198 -56 -252 0 -252 Z"
        fill="url(#f32-wood-rim)"
        stroke="#593013"
        strokeWidth={2.8}
      />
      <path
        d="M 0 -226 C 40 -226 62 -182 58 -122 C 55 -70 32 -34 0 -32 C -32 -34 -55 -70 -58 -122 C -62 -182 -40 -226 0 -226 Z"
        fill="url(#f32-wood-bowl)"
      />
      <g clipPath="url(#f32-wood-clip)">
        <WoodGrainPaths />
      </g>
      {warmth > 0.02 && (
        <path
          d="M 0 -252 C 56 -252 84 -198 80 -122 C 76 -54 46 -12 22 -8 L 32 328 C 30 362 16 378 0 378 C -16 378 -30 362 -32 328 L -22 -8 C -46 -12 -76 -54 -80 -122 C -84 -198 -56 -252 0 -252 Z"
          fill="#FF9436"
          opacity={0.18 * warmth}
        />
      )}
      <path d="M -42 -206 C -64 -176 -66 -122 -56 -72" stroke="#F6D5A1" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.58} />
      <path d="M -12 6 C -15 110 -22 220 -19 322" stroke="#F2C88C" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.34} />
      {glow > 0.01 && (
        <ellipse
          cx={0}
          cy={-130}
          rx={22 + glow * 54}
          ry={18 + glow * 44}
          fill="none"
          stroke="#FFC455"
          strokeWidth={5 * (1 - glow * 0.4)}
          opacity={glow * 0.92}
        />
      )}
    </g>
  );
}

function KitchenBackdrop({warmth = 0, frame = 0}: {warmth?: number; frame?: number}) {
  const drift = Math.sin(frame * 0.04) * 6;
  return (
    <g>
      <rect width={1080} height={1920} fill="url(#f32-wall-cool)" />
      {warmth > 0.01 && <rect width={1080} height={1920} fill="url(#f32-wall-warm)" opacity={warmth} />}

      {/* Morning / golden-hour window */}
      <g opacity={0.92}>
        <rect
          x={44}
          y={44}
          width={330}
          height={440}
          rx={10}
          fill={warmth > 0.35 ? 'url(#f32-window-sun)' : 'url(#f32-window-morning)'}
          stroke="#162C3C"
          strokeWidth={12}
        />
        <line x1={209} y1={44} x2={209} y2={484} stroke="#162C3C" strokeWidth={10} />
        <line x1={44} y1={264} x2={374} y2={264} stroke="#162C3C" strokeWidth={10} />
      </g>
      <polygon
        points={`44,54 374,54 ${960 + drift},1160 ${120 + drift},1160`}
        fill={warmth > 0.35 ? '#FFB84D' : '#FFE6B5'}
        opacity={0.11 + warmth * 0.14}
      />

      {/* Backsplash tiles */}
      <g stroke={warmth > 0.35 ? '#6B462C' : '#294A5E'} strokeWidth={2} opacity={0.44}>
        {[485, 535, 585].map((y) => (
          <line key={`th-${y}`} x1={0} y1={y} x2={1080} y2={y} />
        ))}
        {[80, 240, 400, 560, 720, 880, 1040].map((x) => (
          <line key={`tv-${x}`} x1={x} y1={485} x2={x} y2={590} />
        ))}
      </g>

      {/* Shelf & potted herb */}
      <rect x={600} y={310} width={480} height={22} rx={5} fill="#5C3B24" stroke="#2C1A0E" strokeWidth={2} />
      <g transform="translate(815 260)" opacity={0.82}>
        <path d="M -42 50 L -32 -12 L 32 -12 L 42 50 Z" fill="#C4784E" />
        <ellipse cx={-28} cy={-44} rx={16} ry={40} transform={`rotate(${-26 + Math.sin(frame * 0.05) * 1.5} -28 -44)`} fill="#3F7860" />
        <ellipse cx={4} cy={-56} rx={18} ry={48} transform={`rotate(${6 + Math.sin(frame * 0.04) * 1.2} 4 -56)`} fill="#4D8C70" />
        <ellipse cx={34} cy={-38} rx={15} ry={38} transform={`rotate(${30 + Math.sin(frame * 0.06) * 1.5} 34 -38)`} fill="#2F624E" />
      </g>

      {/* Grounded walnut butcher-block countertop */}
      <rect x={0} y={590} width={1080} height={1330} fill="url(#f32-counter)" />
      {warmth > 0.01 && <rect x={0} y={590} width={1080} height={1330} fill="url(#f32-counter-warm)" opacity={warmth * 0.72} />}
      {[726, 882, 1056, 1242, 1438, 1650].map((py, i) => (
        <g key={py}>
          <rect x={0} y={py - 135} width={1080} height={16} fill="#3A1E0E" opacity={0.08 + (i % 2) * 0.05} />
          <line x1={0} y1={py} x2={1080} y2={py} stroke="#442412" strokeWidth={2.5} opacity={0.34} />
        </g>
      ))}
      <g stroke="#542E16" strokeWidth={2} opacity={0.2} fill="none">
        <path d="M 40 670 Q 320 658 640 676 T 1060 668" />
        <path d="M 0 810 Q 280 824 620 804 T 1080 816" />
        <path d="M 20 980 Q 380 966 740 986 T 1080 974" />
        <path d="M 0 1155 Q 340 1140 690 1162 T 1080 1148" />
      </g>
      <rect x={0} y={588} width={1080} height={9} fill={warmth > 0.35 ? '#FFD282' : '#F2CA96'} opacity={0.5} />
      <rect x={0} y={1180} width={1080} height={740} fill="url(#f32-floor-vig)" />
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
      <path d="M 0 0 L -6 -104 L 6 -104 Z" fill="url(#f32-steel-handle)" stroke="#2F4052" strokeWidth={2} />
      <rect x={-16} y={-118} width={32} height={22} rx={7} fill="#465D75" stroke="#182534" strokeWidth={2.5} />
      <rect x={-56} y={-276} width={112} height={164} rx={24} fill="url(#f32-probe-body)" stroke="#111C28" strokeWidth={3} />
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
 * Refined anatomical fingertip with:
 * - sculpted organic distal pad bulge & subtle tapered joint
 * - physical elastic contact deformation (`press` flattens pad & flares sides!)
 * - clipped internal cooling/warming wash (zero bleed outside stroke!)
 * - delicate fingerprint pad ridges & branching thermoreceptor bulbs
 */
function RefinedFinger({
  x,
  y,
  press,
  coolAmount,
  warmAmount,
  nervePulse,
  width = 116,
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
  const flatY = p * 4;
  const bulge = width * 0.08;
  const w = width;

  // Dynamic anatomical finger contour reaching continuously upward off-frame
  const d = [
    `M ${-w * 0.94} -660`,
    `C ${-w * 0.94} -400 ${-w * 1.03} -250 ${-w * 0.96} -176`, // slight middle phalanx taper
    `C ${-w - bulge} -112 ${-w - spread} -44 ${-w * 0.72 - spread * 0.7} ${-8 + flatY}`, // rounded fleshy pad bulge
    `C ${-w * 0.42 - spread * 0.3} ${5 - flatY * 0.2} ${w * 0.42 + spread * 0.3} ${5 - flatY * 0.2} ${w * 0.72 + spread * 0.7} ${-8 + flatY}`, // flat elastic contact seam
    `C ${w + spread} -44 ${w + bulge} -112 ${w * 0.96} -176`,
    `C ${w * 1.03} -250 ${w * 0.94} -400 ${w * 0.94} -660`,
    'Z',
  ].join(' ');

  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={d} />
        </clipPath>
      </defs>
      {/* Contact AO shadow seam tightly beneath deformed pad */}
      {p > 0.05 && (
        <ellipse cx={0} cy={4} rx={w * 0.68 + spread * 0.7} ry={6 + p * 3} fill="#0F0906" opacity={0.48 * p} />
      )}
      <path d={d} fill="url(#f32-skin)" stroke="#6B3D28" strokeWidth={3.5} />

      <g clipPath={`url(#${clipId})`}>
        {/* Warm inner vascular tissue core */}
        <path
          d={`M ${-w * 0.72} -660 L ${-w * 0.72} -120 C ${-w * 0.72} -62 ${-w * 0.42} -30 0 -26 C ${w * 0.42} -30 ${w * 0.72} -62 ${w * 0.72} -120 L ${w * 0.72} -660 Z`}
          fill={warmAmount > 0.15 ? '#FF6A2B' : '#FFAD5E'}
          opacity={0.28 + warmAmount * 0.34}
        />
        {/* Clipped cooling tint at epidermis contact zone (zero bleed!) */}
        {coolAmount > 0.02 && (
          <ellipse
            cx={0}
            cy={-2}
            rx={w * 1.08 + spread}
            ry={44 + coolAmount * 64}
            fill="#56CCF2"
            opacity={clamp01(coolAmount * 0.76)}
          />
        )}
        {/* Clipped extra warming rush on hot-spoon reversal */}
        {warmAmount > 0.05 && (
          <ellipse
            cx={0}
            cy={-2}
            rx={w * 1.08 + spread}
            ry={46 + warmAmount * 76}
            fill="#FF6B2B"
            opacity={clamp01(warmAmount * 0.62)}
          />
        )}
        {/* Delicate fingerprint/epidermal contour ridges */}
        <g fill="none" stroke="#9C5E3E" strokeWidth={2} opacity={0.26} strokeLinecap="round">
          <path d={`M ${-w * 0.52} -16 Q 0 ${-4 + flatY} ${w * 0.52} -16`} />
          <path d={`M ${-w * 0.6} -28 Q 0 -18 ${w * 0.6} -28`} />
          <path d={`M ${-w * 0.42} -40 Q 0 -32 ${w * 0.42} -40`} />
        </g>
        {/* Distal joint crease curves */}
        <path d={`M ${-w * 0.58} -248 Q 0 -234 ${w * 0.58} -248`} fill="none" stroke="#B57554" strokeWidth={3} strokeLinecap="round" opacity={0.44} />
        <path d={`M ${-w * 0.46} -224 Q 0 -213 ${w * 0.46} -224`} fill="none" stroke="#B57554" strokeWidth={2} strokeLinecap="round" opacity={0.3} />
        {/* Soft upper-left skin rim highlight */}
        <path
          d={`M ${-w * 0.8} -360 C ${-w * 0.84} -210 ${-w * 0.86} -96 ${-w * 0.48} -18`}
          fill="none"
          stroke="#FCE5D2"
          strokeWidth={7}
          strokeLinecap="round"
          opacity={0.48}
        />
        {/* Re-draw subtle outline seam along flat contact zone */}
        {p > 0.05 && (
          <path
            d={`M ${-w * 0.64 - spread * 0.6} ${3} Q 0 ${6} ${w * 0.64 + spread * 0.6} ${3}`}
            fill="none"
            stroke="#5C321E"
            strokeWidth={3}
            opacity={0.55 * p}
          />
        )}
      </g>

      {/* Branching thermoreceptor nerve endings nestled inside epidermis */}
      <g
        fill="none"
        stroke={coolAmount > 0.25 ? '#84EEFF' : warmAmount > 0.25 ? '#FFE082' : '#FFF1C9'}
        strokeWidth={3.2 + nervePulse * 2}
        strokeLinecap="round"
        opacity={0.68 + nervePulse * 0.32}
      >
        <path d="M 0 -580 L 0 -114 C -22 -94 -38 -72 -52 -42" />
        <path d="M 0 -114 C 22 -94 38 -72 52 -42" />
        <path d="M 0 -114 L -3 -46" />
        <path d="M -24 -82 L -68 -60" />
        <path d="M 24 -82 L 68 -60" />
      </g>
      {[
        [-52, -42],
        [52, -42],
        [-3, -46],
        [-68, -60],
        [68, -60],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle
            cx={cx}
            cy={cy}
            r={6.5 + nervePulse * 4}
            fill={coolAmount > 0.25 ? '#56CCF2' : warmAmount > 0.25 ? '#FF8F3D' : '#FFC455'}
          />
          {nervePulse > 0.2 && (
            <circle
              cx={cx}
              cy={cy}
              r={16 + nervePulse * 9}
              fill={coolAmount > 0.25 ? '#56CCF2' : '#FF8F3D'}
              opacity={0.3 * nervePulse}
            />
          )}
        </g>
      ))}
    </g>
  );
}

/** Varied organic wood cellulose fibers & irregular air pockets. */
function WoodFiberStructure() {
  const bands = [
    {y: 564, h: 86},
    {y: 660, h: 108},
    {y: 782, h: 100},
    {y: 896, h: 112},
    {y: 1012, h: 100},
  ];
  const pockets = [
    [556, 600, 36, 15, -8],
    [654, 622, 48, 17, 5],
    [772, 594, 42, 14, -4],
    [852, 632, 28, 13, 8],
    [574, 700, 46, 18, 4],
    [688, 716, 34, 16, -6],
    [796, 694, 50, 19, 3],
    [612, 804, 52, 20, -5],
    [742, 788, 38, 16, 7],
    [840, 826, 36, 17, -4],
    [554, 908, 34, 19, 6],
    [650, 932, 56, 18, -3],
    [784, 910, 44, 21, 5],
    [588, 1028, 48, 22, -4],
    [714, 1010, 42, 17, 6],
    [826, 1042, 38, 19, -6],
  ];
  return (
    <g>
      {bands.map((b, i) => (
        <path
          key={i}
          d={`M 508 ${b.y} Q 620 ${b.y + (i % 2 ? 15 : -13)} 730 ${b.y + 7} T 892 ${b.y - 6}`}
          fill="none"
          stroke="#7A451F"
          strokeWidth={15}
          opacity={0.34}
        />
      ))}
      <g fill="none" stroke="#E0AC72" strokeWidth={2.5} opacity={0.28}>
        <path d="M 510 586 C 620 572 760 608 892 586" />
        <path d="M 510 676 C 650 698 780 660 892 682" />
        <path d="M 510 778 C 630 756 740 802 892 774" />
        <path d="M 510 886 C 610 908 770 868 892 892" />
        <path d="M 510 996 C 640 974 780 1012 892 992" />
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
 * Scenes 1–2 (frames 0..235):
 * "That metal spoon isn't actually colder than wood. Leave both in the same room, and they reach the same temperature."
 */
export function OpeningEquilibrium({frame}: {frame: number}) {
  const probeIn = settle(Math.max(0, frame - 8), 30);
  // Touch wood bowl around f=122 (aligned "same"), lift arc across to steel bowl f=182 ("reach"), lock "=" f=195 ("same")
  const touchWood = move(frame, 95, 122);
  const sweep = move(frame, 148, 182);
  const arcY = -lift(sweep, 155);
  const probeX = 635 + (305 - 635) * sweep;
  const probeY =
    frame < 95
      ? 395 + (1 - probeIn) * -140 + Math.sin(frame * 0.08) * 6
      : frame < 148
      ? 395 + touchWood * 226
      : 621 + arcY;
  const probeAngle = frame < 148 ? 26 - 8 * touchWood : 18 - 36 * sweep;
  const onWood = frame >= 120 && frame <= 148 ? 1 : 0;
  const onSteel = frame >= 180 ? 1 : 0;
  const woodGlow = frame >= 122 && frame < 156 ? clamp01(1 - Math.abs(frame - 134) / 18) : 0;
  const steelGlow = frame >= 182 && frame < 224 ? clamp01(1 - Math.abs(frame - 196) / 22) : 0;
  const reading = frame < 120 ? '--°C' : '22°C';
  const camScale = 1 + move(frame, 0, 235) * 0.04;

  // Hand curiosity tease right on "colder" (f=58..82) — tiny hover silhouette near metal spoon
  const handIn = frame >= 50 && frame < 105 ? Math.sin(clamp01((frame - 50) / 55) * Math.PI) : 0;

  return (
    <g>
      <KitchenBackdrop warmth={0} frame={frame} />
      <g transform={`translate(470 760) scale(${camScale}) translate(-470 -760)`}>
        <SteelSpoon x={305} y={760} glow={steelGlow} scale={1.04} />
        <WoodSpoon x={635} y={760} glow={woodGlow} scale={1.04} />

        {/* Subtle fingertip curiosity hover over steel spoon during hook */}
        {handIn > 0.02 && (
          <g transform={`translate(285 ${640 - handIn * 36}) rotate(18)`} opacity={handIn * 0.92}>
            <ellipse cx={-60} cy={-95} rx={36} ry={110} fill="url(#f32-skin)" stroke="#6B3D28" strokeWidth={3} />
          </g>
        )}

        {/* Badges strictly above y=1210 caption & Engagement safe zone! */}
        {frame >= 126 && (
          <g transform={`translate(635 1190) scale(${settle(frame - 126, 30)})`}>
            <rect x={-76} y={-30} width={152} height={58} rx={16} fill="#081523" stroke="#FFB52E" strokeWidth={3} />
            <text x={0} y={10} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={34} fill="#FFC455">
              22°C
            </text>
          </g>
        )}
        {frame >= 186 && (
          <g transform={`translate(305 1190) scale(${settle(frame - 186, 30)})`}>
            <rect x={-76} y={-30} width={152} height={58} rx={16} fill="#081523" stroke="#FFB52E" strokeWidth={3} />
            <text x={0} y={10} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={34} fill="#FFC455">
              22°C
            </text>
          </g>
        )}
        {frame >= 195 && (
          <g transform={`translate(470 1190) scale(${settle(frame - 195, 30)})`}>
            <circle cx={0} cy={0} r={28} fill="#FFC455" stroke="#081523" strokeWidth={4} />
            <text x={0} y={12} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={900} fontSize={40} fill="#081523">
              =
            </text>
          </g>
        )}

        <ProbeThermometer
          tipX={probeX}
          tipY={probeY}
          angleDeg={probeAngle}
          reading={reading}
          lockPulse={Math.max(onWood, onSteel)}
          contactOpacity={Math.max(onWood, onSteel)}
        />
      </g>
    </g>
  );
}

/**
 * Scenes 3–4 (frames 235..461):
 * "The trick happens in your fingertips. Your nerves sense how warm or cool your skin gets, not the spoon."
 */
export function FingertipSensingCutaway({frame}: {frame: number}) {
  const f = frame - 235;
  const enter = move(f, 0, 26);
  // Subtle oscillation showing "how warm or cool your skin gets" right on "warm" (f=105) -> "cool" (f=129)
  const tempSwing = f < 95 ? 0 : f < 130 ? move(f, 95, 118) : 1 - move(f, 128, 165) * 1.9;
  const coolAmt = tempSwing < 0 ? clamp01(-tempSwing) : 0;
  const warmAmt = tempSwing > 0 ? clamp01(tempSwing * 0.7) : 0;
  const nervePulse = f >= 95 ? 0.35 + 0.65 * Math.abs(Math.sin((f - 95) * 0.2)) : 0.12;
  // Skin temperature gauge fill height inside subtle capillary bar (0.5 neutral -> 0.82 warm -> 0.24 cool)
  const barLevel = clamp01(0.54 + tempSwing * 0.3);
  const barColor = tempSwing < -0.15 ? '#56CCF2' : tempSwing > 0.15 ? '#FF8F3D' : '#FFC455';

  // Gentle breathing macro scale
  const zoom = 0.82 + enter * 0.18;

  return (
    <g>
      <rect width={1080} height={1920} fill="#0B1B2B" />
      <circle cx={490} cy={690} r={430} fill={coolAmt > 0.2 ? '#2F80ED' : '#FF9F43'} opacity={0.12} />

      {/* Grounded surface hint underneath fingertip */}
      <rect x={92} y={928} width={796} height={140} rx={22} fill="#183249" stroke="#5D7D99" strokeWidth={3} opacity={0.78} />
      <text x={490} y={1010} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={700} fontSize={30} fill="#C6D9E8" opacity={0.85}>
        {coolAmt > 0.25 ? 'SKIN COOLING DOWN' : warmAmt > 0.25 ? 'SKIN WARMING UP' : 'SKIN TEMPERATURE'}
      </text>

      {/* Large sculpted central fingertip cross-section */}
      <g transform={`translate(470 ${918}) scale(${zoom}) translate(-470 -918)`}>
        <RefinedFinger
          x={470}
          y={918}
          press={move(f, 18, 42) * 0.72}
          coolAmount={coolAmt}
          warmAmount={warmAmt}
          nervePulse={nervePulse}
          width={158}
          clipId="f32-single-finger-live"
        />
      </g>

      {/* Subtle glass skin-temperature sensor tube beside epidermis (clean, zero clutter!) */}
      <g transform="translate(744 650)" opacity={enter}>
        <rect x={-18} y={-110} width={36} height={240} rx={18} fill="#081523" stroke="#7A9CB8" strokeWidth={3} />
        <rect
          x={-10}
          y={114 - barLevel * 204}
          width={20}
          height={barLevel * 204}
          rx={10}
          fill={barColor}
        />
        <circle cx={0} cy={126} r={24} fill={barColor} stroke="#081523" strokeWidth={3} />
      </g>
    </g>
  );
}

/**
 * Scenes 5–6 (frames 461..918):
 * "Since your hand is warmer than the room, heat flows out into both spoons.
 *  Metal carries heat away fast, so your skin cools quickly and feels cold.
 *  Wood slows heat down near the surface, so your skin stays warmer."
 */
export function HeatRaceComparison({frame}: {frame: number}) {
  const f = frame - 461;
  // Simultaneous contact & elastic compression right on "warmer" (f=35)
  const drop = move(f, 0, 32);
  const press = move(f, 24, 46);
  const fingerY = 536 + (1 - drop) * -90;

  // Phase 1 (461..611): equal gentle outward flow into both spoons
  // Phase 2 (611..761): metal accelerates hard ("fast" = f=187, "cools" = f=239, "cold" = f=284)
  // Phase 3 (761..918): wood focus glows gently showing trapped surface warmth
  const metalAccel = move(f, 150, 220);
  const coolMetal = move(f, 165, 290);
  const woodFocus = move(f, 295, 345) * (1 - move(f, 415, 457) * 0.4);
  const flowOn = clamp01((f - 48) / 28);

  const nerveMetal = f >= 170 ? 0.45 + 0.55 * Math.abs(Math.sin((f - 170) * 0.28)) : 0.16;
  const nerveWood = f >= 170 ? 0.16 : 0.14;

  // Fast metal packets accelerate as narration reaches "Metal carries heat away fast"
  const metalSpeed = 0.018 + metalAccel * 0.044;
  const metalPulses = Array.from({length: 18}, (_, i) => {
    const lane = i % 5;
    const x = 136 + lane * 71;
    const phase = (f * metalSpeed + i * 0.17) % 1;
    const y = 550 + phase * 512;
    const op = flowOn * Math.sin(phase * Math.PI) * (0.65 + metalAccel * 0.35);
    return {x, y, op, key: i};
  });

  // Slow wood packets cluster near surface & bounce smoothly off cellulose walls
  const woodPulses = Array.from({length: 13}, (_, i) => {
    const spread = (i - 6) * 24;
    const phase = (f * 0.012 + i * 0.21) % 1;
    const y = 548 + phase * (66 + (1 - metalAccel) * 16);
    const op = flowOn * (0.48 + 0.42 * Math.sin((f + i * 11) * 0.14));
    return {x: 700 + spread + Math.sin(i * 2.1 + f * 0.06) * 10, y, op, key: i};
  });

  return (
    <g>
      <rect width={1080} height={1920} fill="#0C1C2D" />
      <rect width={1080} height={540} fill="#142C44" opacity={0.68} />
      <circle cx={275} cy={790} r={340} fill="#2F80ED" opacity={0.12 + coolMetal * 0.18} />
      <circle cx={705} cy={790} r={320} fill="#FF9F43" opacity={0.12 + woodFocus * 0.16} />

      {/* Left Column: METAL */}
      <g opacity={1 - woodFocus * 0.22}>
        <rect x={92} y={536} width={376} height={542} rx={26} fill="url(#f32-cut-steel)" stroke="#89ACC9" strokeWidth={4} />
        <g clipPath="url(#f32-panel-metal)">
          {Array.from({length: 8}, (_, row) =>
            Array.from({length: 6}, (_, col) => {
              const ax = 128 + col * 60 + (row % 2) * 18;
              const ay = 574 + row * 66;
              return (
                <g key={`${row}-${col}`}>
                  <circle cx={ax} cy={ay} r={13} fill="#93B2CD" opacity={0.34} />
                  <circle cx={ax - 3.5} cy={ay - 3.5} r={4.5} fill="#E7F4FF" opacity={0.56} />
                </g>
              );
            }),
          )}
          {/* Smooth vertical cooling wash (NO harsh horizontal band!) */}
          <rect
            x={92}
            y={536}
            width={376}
            height={100 + coolMetal * 442}
            fill="url(#f32-metal-cool-grad)"
            opacity={0.45 + coolMetal * 0.55}
          />
          {metalPulses.map((p) => (
            <g key={p.key} opacity={p.op}>
              <line
                x1={p.x}
                y1={p.y - (20 + metalAccel * 30)}
                x2={p.x}
                y2={p.y}
                stroke="#FFC455"
                strokeWidth={6}
                strokeLinecap="round"
                opacity={0.52}
              />
              <circle cx={p.x} cy={p.y} r={9} fill="#FF9F43" />
              <circle cx={p.x} cy={p.y} r={4.2} fill="#FFF4CC" />
            </g>
          ))}
          {flowOn > 0.05 && (
            <g opacity={0.95}>
              <line
                x1={280}
                y1={568}
                x2={280}
                y2={568 + flowOn * (140 + metalAccel * 265)}
                stroke="#FFC455"
                strokeWidth={11}
                strokeLinecap="round"
                strokeDasharray="20 14"
              />
              <polygon
                points={`258,${562 + flowOn * (140 + metalAccel * 265)} 302,${562 + flowOn * (140 + metalAccel * 265)} 280,${604 + flowOn * (140 + metalAccel * 265)}`}
                fill="#FFC455"
              />
            </g>
          )}
        </g>

        <RefinedFinger
          x={280}
          y={fingerY}
          press={press}
          coolAmount={coolMetal}
          warmAmount={0}
          nervePulse={nerveMetal}
          width={114}
          clipId="f32-race-metal-finger"
        />

        <rect x={156} y={1102} width={248} height={56} rx={16} fill="#10253A" stroke="#56CCF2" strokeWidth={3} />
        <text x={280} y={1140} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={29} fill="#D9F5FF">
          {metalAccel > 0.25 ? 'METAL · FAST' : 'METAL'}
        </text>
      </g>

      {/* Right Column: WOOD */}
      <g opacity={0.78 + woodFocus * 0.22}>
        <rect x={512} y={536} width={376} height={542} rx={26} fill="url(#f32-cut-wood)" stroke="#E0AA6E" strokeWidth={4} />
        <g clipPath="url(#f32-panel-wood)">
          <WoodFiberStructure />
          <ellipse cx={700} cy={546} rx={170} ry={58 + flowOn * 42} fill="url(#f32-wood-cushion-grad)" />
          {woodPulses.map((p) => (
            <g key={p.key} opacity={p.op}>
              <circle cx={p.x} cy={p.y} r={8.8} fill="#FFB347" />
              <circle cx={p.x} cy={p.y} r={4} fill="#FFF4CC" />
            </g>
          ))}
          {flowOn > 0.05 && (
            <g opacity={0.9}>
              <line x1={700} y1={568} x2={700} y2={568 + flowOn * 72} stroke="#FFB347" strokeWidth={10} strokeLinecap="round" />
              <polygon points={`680,${562 + flowOn * 72} 720,${562 + flowOn * 72} 700,${596 + flowOn * 72}`} fill="#FFB347" />
            </g>
          )}
        </g>

        <RefinedFinger
          x={700}
          y={fingerY}
          press={press}
          coolAmount={0}
          warmAmount={0.22 + woodFocus * 0.25}
          nervePulse={nerveWood}
          width={114}
          clipId="f32-race-wood-finger"
        />

        <rect x={576} y={1102} width={248} height={56} rx={16} fill="#2A1B10" stroke="#FFB347" strokeWidth={3} />
        <text x={700} y={1140} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={29} fill="#FFE6B5">
          {woodFocus > 0.25 ? 'WOOD · SLOW' : 'WOOD'}
        </text>
      </g>

      {/* Bottom ambient vignette keeping safe zone grounded */}
      <rect x={0} y={1200} width={1080} height={720} fill="url(#f32-floor-vig)" />
    </g>
  );
}

/**
 * Scene 7–8 (frames 918..1203):
 * Smooth warm sunlight transition back to counter -> heat flows UPWARD into fingertips ->
 * metal feels hotter (quick playful recoil right on "hotter" @ 1108!) -> calm settle for 78-frame ending card.
 */
export function HotReversalPayoff({frame}: {frame: number}) {
  const f = frame - 918;
  const warmth = move(f, 0, 48);
  const handDrop = move(f, 45, 88);
  const recoil = f >= 186 ? move(f, 186, 206) : 0; // quick playful pull-back on "hotter" (1108)!
  const leftPress = handDrop * (1 - recoil);
  const rightPress = handDrop;
  const leftY = 626 + (1 - handDrop) * -120 - recoil * 68;
  const rightY = 626 + (1 - handDrop) * -120;

  // Heat arrows visibly reverse UPWARD from spoon -> fingertip right on "in" (frame 1030 -> f=112)
  const reverseFlow = clamp01((f - 88) / 36);
  const metalPulses = Array.from({length: 7}, (_, i) => {
    const phase = (f * 0.048 + i * 0.16) % 1;
    const x = 305 + (i - 3) * 18;
    const y = 760 - phase * 180;
    return {x, y, op: reverseFlow * Math.sin(phase * Math.PI) * 0.96, key: i};
  });
  const woodPulses = Array.from({length: 4}, (_, i) => {
    const phase = (f * 0.015 + i * 0.25) % 1;
    const x = 635 + (i - 1.5) * 20;
    const y = 740 - phase * 82;
    return {x, y, op: reverseFlow * Math.sin(phase * Math.PI) * 0.72, key: i};
  });

  // Gentle sunlit shimmer across ending hold (frame 1125..1203)
  const shimmer = Math.sin(frame * 0.08) * 0.08;

  // Diagonal golden sunlight sweep across opening of reversal shot (f=0..38)
  const sweepX = -450 + move(f, 0, 38) * 1650;

  return (
    <g>
      <KitchenBackdrop warmth={warmth} frame={frame} />

      {/* Subtle warm air-shimmer waves above BOTH sunlit spoons */}
      <g fill="none" stroke="#FFC455" strokeWidth={4} strokeLinecap="round" opacity={0.32 + shimmer}>
        {[275, 305, 335, 605, 635, 665].map((sx, idx) => (
          <path
            key={sx}
            d={`M ${sx} ${540 - ((frame + idx * 14) % 60)} q 10 -16 0 -32 t 0 -32`}
          />
        ))}
      </g>

      <SteelSpoon x={305} y={760} glow={reverseFlow * 0.3} warmth={warmth} scale={1.04} />
      <WoodSpoon x={635} y={760} glow={0} warmth={warmth * 0.65} scale={1.04} />

      {/* Upward heat-flow packets entering BOTH hands (metal rushes much faster!) */}
      {metalPulses.map((p) => (
        <g key={`m-${p.key}`} opacity={p.op}>
          <circle cx={p.x} cy={p.y} r={9} fill="#FF7034" />
          <circle cx={p.x} cy={p.y} r={4} fill="#FFF2B2" />
        </g>
      ))}
      {woodPulses.map((p) => (
        <g key={`w-${p.key}`} opacity={p.op}>
          <circle cx={p.x} cy={p.y} r={7.5} fill="#FFB347" />
        </g>
      ))}

      {/* Twin fingertips descending onto warm spoons (metal pulls back on "hotter"!) */}
      {frame < 1125 && (
        <>
          <RefinedFinger
            x={305}
            y={leftY}
            press={leftPress}
            coolAmount={0}
            warmAmount={reverseFlow * 0.85}
            nervePulse={reverseFlow * 0.9}
            width={78}
            clipId="f32-hot-metal-finger"
          />
          <RefinedFinger
            x={635}
            y={rightY}
            press={rightPress}
            coolAmount={0}
            warmAmount={reverseFlow * 0.25}
            nervePulse={reverseFlow * 0.22}
            width={78}
            clipId="f32-hot-wood-finger"
          />
        </>
      )}

      {/* Clear above-caption badges staying clear of the 78-frame Engagement card (y=1210) */}
      {f >= 132 && frame < 1125 && (
        <g transform={`translate(305 1170) scale(${settle(f - 132, 30)})`}>
          <rect x={-110} y={-28} width={220} height={54} rx={16} fill="#2A120A" stroke="#FF7034" strokeWidth={3} />
          <text x={0} y={9} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={27} fill="#FFE2B0">
            FEELS HOTTER
          </text>
        </g>
      )}
      {f >= 132 && frame < 1125 && (
        <g transform={`translate(635 1170) scale(${settle(f - 132, 30)})`}>
          <rect x={-96} y={-28} width={192} height={54} rx={16} fill="#21160E" stroke="#FFB347" strokeWidth={3} />
          <text x={0} y={9} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={27} fill="#FFE8C2">
            GENTLER
          </text>
        </g>
      )}

      {/* Golden diagonal sun-sweep mask smoothly hiding the cut from cutaway */}
      {f < 42 && (
        <rect
          x={sweepX}
          y={0}
          width={560}
          height={1920}
          fill="url(#f32-sun-sweep)"
          transform="skewX(-18)"
        />
      )}
    </g>
  );
}
