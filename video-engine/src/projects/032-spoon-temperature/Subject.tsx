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

function SteelSpoon({x, y, glow, scale = 1.18}: {x: number; y: number; glow: number; scale?: number}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Grounded contact shadow on butcher block */}
      <ellipse cx={18} cy={-108} rx={72} ry={110} fill="#1B100A" opacity={0.38} />
      <path
        d="M -14 -14 C -24 85 -34 220 -29 335 C -27 368 -11 384 12 384 C 35 384 51 368 53 335 C 58 220 42 85 32 -14 Z"
        fill="#1B100A"
        opacity={0.34}
      />
      {/* Cool metallic bounce reflection on wood */}
      <ellipse cx={-4} cy={-108} rx={68} ry={102} fill="#8FB8DA" opacity={0.14 + glow * 0.12} />

      {/* Handle */}
      <path
        d="M -20 -16 C -26 88 -42 222 -38 326 C -36 360 -20 378 0 378 C 20 378 36 360 38 326 C 42 222 26 88 20 -16 Z"
        fill="url(#sp32-steel-handle)"
        stroke="#3A4C5E"
        strokeWidth={2.8}
      />
      {/* Specular rib along handle */}
      <path
        d="M -8 -6 C -11 98 -22 222 -20 322 C -19 345 -10 356 -1 356"
        stroke="#F6FBFF"
        strokeWidth={7.5}
        strokeLinecap="round"
        fill="none"
        opacity={0.78}
      />
      <path
        d="M 14 6 C 18 110 28 226 25 324"
        stroke="#485E73"
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
        opacity={0.48}
      />

      {/* Spoon bowl outer rim */}
      <path
        d="M 0 -248 C 52 -248 80 -196 76 -122 C 72 -58 44 -14 20 -10 L -20 -10 C -44 -14 -72 -58 -76 -122 C -80 -196 -52 -248 0 -248 Z"
        fill="url(#sp32-steel-rim)"
        stroke="#3A4C5E"
        strokeWidth={2.8}
      />
      {/* Spoon bowl concave interior */}
      <path
        d="M 0 -230 C 40 -230 62 -186 58 -124 C 55 -70 32 -32 0 -30 C -32 -32 -55 -70 -58 -124 C -62 -186 -40 -230 0 -230 Z"
        fill="url(#sp32-steel-bowl)"
      />
      {/* Bright window crescent reflection */}
      <path
        d="M -38 -188 C -46 -156 -44 -108 -28 -68"
        stroke="#FFFFFF"
        strokeWidth={9.5}
        strokeLinecap="round"
        fill="none"
        opacity={0.68}
      />
      <path
        d="M 24 -202 C 38 -178 44 -148 42 -118"
        stroke="#DCE8F4"
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
        opacity={0.5}
      />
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

function WoodSpoon({x, y, glow, scale = 1.18}: {x: number; y: number; glow: number; scale?: number}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={18} cy={-108} rx={74} ry={114} fill="#1B100A" opacity={0.4} />
      <path
        d="M -16 -14 C -24 90 -32 220 -27 338 C -25 370 -9 386 14 386 C 37 386 53 370 55 338 C 60 220 44 90 34 -14 Z"
        fill="#1B100A"
        opacity={0.36}
      />

      <path
        d="M -22 -18 C -27 88 -36 222 -32 328 C -30 362 -16 378 0 378 C 16 378 30 362 32 328 C 36 222 27 88 22 -18 Z"
        fill="url(#sp32-wood-handle)"
        stroke="#593013"
        strokeWidth={2.8}
      />
      <path
        d="M 0 -252 C 56 -252 84 -198 80 -122 C 76 -54 46 -12 22 -8 L -22 -8 C -46 -12 -76 -54 -80 -122 C -84 -198 -56 -252 0 -252 Z"
        fill="url(#sp32-wood-rim)"
        stroke="#593013"
        strokeWidth={2.8}
      />
      <path
        d="M 0 -226 C 40 -226 62 -182 58 -122 C 55 -70 32 -34 0 -32 C -32 -34 -55 -70 -58 -122 C -62 -182 -40 -226 0 -226 Z"
        fill="url(#sp32-wood-bowl)"
      />
      <g clipPath="url(#sp32-wood-clip)">
        <WoodGrainPaths />
      </g>
      <path
        d="M -42 -206 C -64 -176 -66 -122 -56 -72"
        stroke="#F6D5A1"
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
        opacity={0.58}
      />
      <path
        d="M -12 6 C -15 110 -22 220 -19 322"
        stroke="#F2C88C"
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
        opacity={0.34}
      />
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
      {/* Grounded needle contact shadow only when actually touching a spoon */}
      {contactOpacity > 0.02 && (
        <ellipse cx={4} cy={3} rx={10} ry={5} fill="#140C07" opacity={0.48 * contactOpacity} />
      )}
      <path d="M 0 0 L -6 -104 L 6 -104 Z" fill="url(#sp32-steel-handle)" stroke="#2F4052" strokeWidth={2} />
      <rect x={-16} y={-118} width={32} height={22} rx={7} fill="#465D75" stroke="#182534" strokeWidth={2.5} />
      <rect x={-56} y={-276} width={112} height={164} rx={24} fill="url(#sp32-probe-body)" stroke="#111C28" strokeWidth={3} />
      <rect x={-46} y={-266} width={34} height={144} rx={15} fill="#7C98B5" opacity={0.2} />
      <rect x={-42} y={-242} width={84} height={68} rx={12} fill="#081523" stroke="#56728E" strokeWidth={2.2} />
      <text
        x={0}
        y={-197}
        textAnchor="middle"
        fontFamily="Segoe UI, Arial, sans-serif"
        fontWeight={800}
        fontSize={31}
        fill="#FFC455"
      >
        {reading}
      </text>
      <circle cx={0} cy={-146} r={8 + lockPulse * 2.5} fill={lockPulse > 0.2 ? '#4ADE80' : '#FFC455'} />
      <circle cx={0} cy={-146} r={17} fill={lockPulse > 0.2 ? '#4ADE80' : '#FFC455'} opacity={lockPulse * 0.36} />
    </g>
  );
}

/** Smooth continuous fingertip silhouette extending naturally upward off-frame. */
function FingertipMacro({
  x,
  y,
  coolAmount,
  nervePulse,
  flipHeat,
}: {
  x: number;
  y: number;
  coolAmount: number;
  nervePulse: number;
  flipHeat: number;
}) {
  const skinCoolAlpha = clamp01(coolAmount * 0.72);
  const heatCore = flipHeat > 0.05 ? '#FF7034' : '#FFAA56';
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Continuous finger shaft reaching past the top edge so it never looks floating or chopped */}
      <path
        d="M -116 -640 L -116 -108 C -116 -46 -84 -10 -44 4 C -16 10 16 10 44 4 C 84 -10 116 -46 116 -108 L 116 -640 Z"
        fill="url(#sp32-skin)"
        stroke="#6B3D28"
        strokeWidth={3.5}
      />
      {/* Warm inner living tissue core */}
      <path
        d="M -86 -640 L -86 -112 C -86 -58 -60 -28 -26 -20 L 26 -20 C 60 -28 86 -58 86 -112 L 86 -640 Z"
        fill={heatCore}
        opacity={0.28 + flipHeat * 0.22}
      />
      {/* Subtle knuckle crease curves */}
      <path d="M -68 -264 Q 0 -250 68 -264" fill="none" stroke="#B57554" strokeWidth={3} strokeLinecap="round" opacity={0.45} />
      <path d="M -52 -240 Q 0 -230 52 -240" fill="none" stroke="#B57554" strokeWidth={2} strokeLinecap="round" opacity={0.32} />
      {/* Outer fingertip skin rim light */}
      <path
        d="M -98 -320 L -98 -106 C -98 -64 -76 -32 -44 -14"
        fill="none"
        stroke="#FCE2CC"
        strokeWidth={7}
        strokeLinecap="round"
        opacity={0.48}
      />
      {/* Cooling skin layer directly at the metal contact patch */}
      <path
        d="M -90 -24 C -58 8 58 8 90 -24 C 76 -62 36 -82 0 -82 C -36 -82 -76 -62 -90 -24 Z"
        fill="#56CCF2"
        opacity={skinCoolAlpha}
      />
      {/* Branching thermoreceptor nerve endings */}
      <g
        fill="none"
        stroke={nervePulse > 0.25 ? '#84EEFF' : '#FFF1C9'}
        strokeWidth={3.4 + nervePulse * 2}
        strokeLinecap="round"
        opacity={0.68 + nervePulse * 0.32}
      >
        <path d="M 0 -580 L 0 -116 C -20 -96 -36 -74 -50 -42" />
        <path d="M 0 -116 C 20 -96 36 -74 50 -42" />
        <path d="M 0 -116 L -3 -48" />
        <path d="M -22 -84 L -64 -62" />
        <path d="M 22 -84 L 64 -62" />
      </g>
      {[
        [-50, -42],
        [50, -42],
        [-3, -48],
        [-64, -62],
        [64, -62],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={6.5 + nervePulse * 4} fill={nervePulse > 0.25 ? '#56CCF2' : '#FFC455'} />
          {nervePulse > 0.2 && (
            <circle cx={cx} cy={cy} r={16 + nervePulse * 9} fill="#56CCF2" opacity={0.3 * nervePulse} />
          )}
        </g>
      ))}
    </g>
  );
}

/** Moody, rich UnknownEnergy kitchen environment matching the 010-017 aesthetic depth. */
function KitchenBackdrop() {
  return (
    <g>
      {/* Rich teal-slate morning wall fading into warm amber window glow */}
      <rect width={1080} height={1920} fill="url(#sp32-wall)" />
      {/* Sunlit window frame back-left */}
      <g opacity={0.9}>
        <rect x={44} y={40} width={330} height={470} rx={10} fill="url(#sp32-window-sky)" stroke="#162C3C" strokeWidth={12} />
        <line x1={209} y1={40} x2={209} y2={510} stroke="#162C3C" strokeWidth={10} />
        <line x1={44} y1={280} x2={374} y2={280} stroke="#162C3C" strokeWidth={10} />
      </g>
      {/* Soft angled golden light shaft onto counter */}
      <polygon points="44,50 374,50 960,1180 120,1180" fill="#FFE6B5" opacity={0.12} />

      {/* Subtle dark kitchen backsplash tiles */}
      <g stroke="#294A5E" strokeWidth={2} opacity={0.45}>
        {[510, 560, 610].map((y) => (
          <line key={`th-${y}`} x1={0} y1={y} x2={1080} y2={y} />
        ))}
        {[80, 240, 400, 560, 720, 880, 1040].map((x) => (
          <line key={`tv-${x}`} x1={x} y1={510} x2={x} y2={620} />
        ))}
      </g>

      {/* Hanging warm shelf & soft botanical silhouette back-right */}
      <rect x={600} y={320} width={480} height={22} rx={5} fill="#5C3B24" stroke="#2C1A0E" strokeWidth={2} />
      <g transform="translate(815 270)" opacity={0.78}>
        <path d="M -42 50 L -32 -12 L 32 -12 L 42 50 Z" fill="#C4784E" />
        <ellipse cx={-28} cy={-44} rx={16} ry={40} transform="rotate(-26 -28 -44)" fill="#3F7860" />
        <ellipse cx={4} cy={-56} rx={18} ry={48} transform="rotate(6 4 -56)" fill="#4D8C70" />
        <ellipse cx={34} cy={-38} rx={15} ry={38} transform="rotate(30 34 -38)" fill="#2F624E" />
      </g>

      {/* Grounded dark walnut butcher-block countertop */}
      <rect x={0} y={620} width={1080} height={1300} fill="url(#sp32-counter)" />
      {/* Plank bevel lines and organic grain variation */}
      {[756, 912, 1086, 1272, 1468, 1680].map((py, i) => (
        <g key={py}>
          <rect x={0} y={py - 140} width={1080} height={16} fill="#3A1E0E" opacity={0.08 + (i % 2) * 0.05} />
          <line x1={0} y1={py} x2={1080} y2={py} stroke="#442412" strokeWidth={2.5} opacity={0.34} />
        </g>
      ))}
      <g stroke="#542E16" strokeWidth={2} opacity={0.22} fill="none">
        <path d="M 40 700 Q 320 688 640 706 T 1060 698" />
        <path d="M 0 840 Q 280 854 620 834 T 1080 846" />
        <path d="M 20 1010 Q 380 996 740 1016 T 1080 1004" />
        <path d="M 0 1185 Q 340 1170 690 1192 T 1080 1178" />
      </g>
      {/* Crisp back edge highlight */}
      <rect x={0} y={618} width={1080} height={9} fill="#F2CA96" opacity={0.46} />
      {/* Rich bottom vignette for high caption contrast */}
      <rect x={0} y={1180} width={1080} height={740} fill="url(#sp32-floor-vig)" />
    </g>
  );
}

/** Irregular organic wood cellulose fibers & varied air lumens (never uniform polka dots!). */
function WoodFiberStructure() {
  const bands = [
    {y: 590, h: 90},
    {y: 690, h: 112},
    {y: 814, h: 104},
    {y: 930, h: 116},
    {y: 1060, h: 110},
  ];
  const pockets = [
    [556, 628, 36, 15, -8],
    [654, 650, 48, 17, 5],
    [772, 622, 42, 14, -4],
    [852, 660, 28, 13, 8],
    [574, 728, 46, 18, 4],
    [688, 744, 34, 16, -6],
    [796, 722, 50, 19, 3],
    [612, 834, 52, 20, -5],
    [742, 818, 38, 16, 7],
    [840, 856, 36, 17, -4],
    [554, 938, 34, 19, 6],
    [650, 962, 56, 18, -3],
    [784, 940, 44, 21, 5],
    [588, 1072, 48, 22, -4],
    [714, 1054, 42, 17, 6],
    [826, 1086, 38, 19, -6],
  ];
  return (
    <g>
      {bands.map((b, i) => (
        <path
          key={i}
          d={`M 508 ${b.y} Q 620 ${b.y + (i % 2 ? 16 : -14)} 730 ${b.y + 8} T 892 ${b.y - 6}`}
          fill="none"
          stroke="#7A451F"
          strokeWidth={16}
          opacity={0.34}
        />
      ))}
      <g fill="none" stroke="#E0AC72" strokeWidth={2.5} opacity={0.28}>
        <path d="M 510 612 C 620 598 760 634 892 612" />
        <path d="M 510 704 C 650 726 780 688 892 710" />
        <path d="M 510 806 C 630 784 740 830 892 802" />
        <path d="M 510 914 C 610 936 770 896 892 920" />
        <path d="M 510 1028 C 640 1006 780 1044 892 1024" />
      </g>
      {/* Varied elongated air-pocket lumens trapping warmth */}
      {pockets.map(([cx, cy, rx, ry, rot], idx) => (
        <g key={idx} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
          <ellipse rx={rx} ry={ry} fill="#3F210D" opacity={0.58} stroke="#CE9052" strokeWidth={2.4} />
          <ellipse cx={-rx * 0.18} cy={-ry * 0.18} rx={rx * 0.45} ry={ry * 0.36} fill="#7B4C27" opacity={0.34} />
        </g>
      ))}
    </g>
  );
}

export function ProofDefs() {
  return (
    <defs>
      <linearGradient id="sp32-wall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#143247" />
        <stop offset="55%" stopColor="#1D445A" />
        <stop offset="100%" stopColor="#0E2434" />
      </linearGradient>
      <linearGradient id="sp32-window-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE1A3" />
        <stop offset="60%" stopColor="#F8BE72" />
        <stop offset="100%" stopColor="#E49654" />
      </linearGradient>
      <linearGradient id="sp32-counter" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#B88351" />
        <stop offset="32%" stopColor="#946238" />
        <stop offset="100%" stopColor="#4F3018" />
      </linearGradient>
      <linearGradient id="sp32-floor-vig" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0B192C" stopOpacity={0} />
        <stop offset="100%" stopColor="#06101C" stopOpacity={0.76} />
      </linearGradient>
      <linearGradient id="sp32-steel-handle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#7E94AB" />
        <stop offset="28%" stopColor="#EDF5FC" />
        <stop offset="66%" stopColor="#9DB2C7" />
        <stop offset="100%" stopColor="#5D7187" />
      </linearGradient>
      <linearGradient id="sp32-steel-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F8FCFF" />
        <stop offset="52%" stopColor="#AFC3D8" />
        <stop offset="100%" stopColor="#5B7087" />
      </linearGradient>
      <radialGradient id="sp32-steel-bowl" cx="38%" cy="35%" r="72%">
        <stop offset="0%" stopColor="#7B90A6" />
        <stop offset="58%" stopColor="#C7D7E7" />
        <stop offset="100%" stopColor="#F0F6FC" />
      </radialGradient>
      <linearGradient id="sp32-wood-handle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#DC9F5F" />
        <stop offset="36%" stopColor="#C98A49" />
        <stop offset="78%" stopColor="#9B5F2C" />
        <stop offset="100%" stopColor="#74421B" />
      </linearGradient>
      <linearGradient id="sp32-wood-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E9BA7D" />
        <stop offset="55%" stopColor="#C18141" />
        <stop offset="100%" stopColor="#7E4920" />
      </linearGradient>
      <radialGradient id="sp32-wood-bowl" cx="42%" cy="38%" r="70%">
        <stop offset="0%" stopColor="#885024" />
        <stop offset="65%" stopColor="#BD7E41" />
        <stop offset="100%" stopColor="#DEA96C" />
      </radialGradient>
      <linearGradient id="sp32-probe-body" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#425972" />
        <stop offset="48%" stopColor="#26384C" />
        <stop offset="100%" stopColor="#142130" />
      </linearGradient>
      <linearGradient id="sp32-skin" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#F6D2B2" />
        <stop offset="52%" stopColor="#E3A77F" />
        <stop offset="100%" stopColor="#BA7854" />
      </linearGradient>
      <linearGradient id="sp32-cut-steel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#97B2CB" />
        <stop offset="22%" stopColor="#5C7690" />
        <stop offset="100%" stopColor="#24384C" />
      </linearGradient>
      <linearGradient id="sp32-cut-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C98B4F" />
        <stop offset="28%" stopColor="#A26632" />
        <stop offset="100%" stopColor="#633818" />
      </linearGradient>
      <clipPath id="sp32-wood-clip">
        <path d="M 0 -252 C 56 -252 84 -198 80 -122 C 76 -54 46 -12 22 -8 L 32 328 C 30 362 16 378 0 378 C -16 378 -30 362 -32 328 L -22 -8 C -46 -12 -76 -54 -80 -122 C -84 -198 -56 -252 0 -252 Z" />
      </clipPath>
      <clipPath id="sp32-panel-metal">
        <rect x={92} y={562} width={376} height={590} rx={26} />
      </clipPath>
      <clipPath id="sp32-panel-wood">
        <rect x={512} y={562} width={376} height={590} rx={26} />
      </clipPath>
    </defs>
  );
}

/** Shot 1 (frames 0..89): Thermometer proves wood and steel match room temperature (22°C). */
export function EquilibriumScene({frame}: {frame: number}) {
  const f = Math.max(0, Math.min(89, frame));
  const enter = settle(f, 30);
  const sweep = move(f, 36, 56);
  const arcY = -lift(sweep, 140);
  const probeX = 640 + (292 - 640) * sweep;
  const resolvedY = f < 18 ? 495 + (1 - enter) * -150 + move(f, 0, 18) * 195 : f < 36 ? 690 : 690 + arcY;
  // Angle outward on each spoon so the body never collides with the centered '=' readout!
  const probeAngle = f < 36 ? 26 - 8 * move(f, 0, 18) : 18 - 36 * sweep;
  const onWood = f >= 17 && f <= 36 ? 1 : 0;
  const onSteel = f >= 55 ? 1 : 0;

  const woodGlow = f >= 18 && f < 42 ? clamp01(1 - Math.abs(f - 28) / 14) : 0;
  const steelGlow = f >= 56 && f < 86 ? clamp01(1 - Math.abs(f - 68) / 18) : 0;
  const reading = f < 18 ? '--°C' : '22°C';
  const camScale = 1 + move(f, 0, 89) * 0.035;

  return (
    <g>
      <KitchenBackdrop />
      <g transform={`translate(490 830) scale(${camScale}) translate(-490 -830)`}>
        <SteelSpoon x={292} y={840} glow={steelGlow} />
        <WoodSpoon x={640} y={840} glow={woodGlow} />

        {/* Equal-temperature badges anchored cleanly BELOW spoon handles (zero overlap with probe!) */}
        {f >= 22 && (
          <g transform={`translate(640 1335) scale(${settle(f - 22, 30)})`}>
            <rect x={-76} y={-32} width={152} height={60} rx={16} fill="#081523" stroke="#FFB52E" strokeWidth={3} />
            <text x={0} y={9} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={35} fill="#FFC455">
              22°C
            </text>
          </g>
        )}
        {f >= 58 && (
          <g transform={`translate(292 1335) scale(${settle(f - 58, 30)})`}>
            <rect x={-76} y={-32} width={152} height={60} rx={16} fill="#081523" stroke="#FFB52E" strokeWidth={3} />
            <text x={0} y={9} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={35} fill="#FFC455">
              22°C
            </text>
          </g>
        )}
        {f >= 64 && (
          <g transform={`translate(466 1333) scale(${settle(f - 64, 30)})`}>
            <circle cx={0} cy={0} r={30} fill="#FFC455" stroke="#081523" strokeWidth={4} />
            <text x={0} y={13} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={900} fontSize={44} fill="#081523">
              =
            </text>
          </g>
        )}

        <ProbeThermometer
          tipX={probeX}
          tipY={resolvedY}
          angleDeg={probeAngle}
          reading={reading}
          lockPulse={Math.max(onWood, onSteel)}
          contactOpacity={Math.max(onWood, onSteel)}
        />
      </g>
    </g>
  );
}

/** Shot 2 (frames 90..179): Generous full-height macro cutaway comparing metal vs wood heat flow. */
export function HeatRaceCutawayScene({frame}: {frame: number}) {
  const f = Math.max(0, Math.min(89, frame));
  const touch = move(f, 0, 14);
  const flowT = clamp01((f - 10) / 70);
  const coolMetal = move(f, 16, 76);
  const nerveMetal = f >= 20 ? 0.48 + 0.52 * Math.abs(Math.sin((f - 20) * 0.28)) : 0;
  const nerveWood = f >= 20 ? 0.14 : 0;
  const fingerDrop = (1 - touch) * -58;

  // Deterministic fast metal electron/energy pulses racing deep downward
  const metalPulses = Array.from({length: 18}, (_, i) => {
    const lane = i % 5;
    const x = 136 + lane * 71;
    const phase = (f * 0.052 + i * 0.17) % 1;
    const y = 576 + phase * 556;
    const op = f < 10 ? 0 : Math.sin(phase * Math.PI) * 0.96;
    return {x, y, op, key: i};
  });

  // Slow wood pulses trapped near surface
  const woodPulses = Array.from({length: 13}, (_, i) => {
    const spread = (i - 6) * 24;
    const phase = (f * 0.014 + i * 0.21) % 1;
    const y = 574 + phase * 82;
    const op = f < 10 ? 0 : 0.52 + 0.44 * Math.sin((f + i * 11) * 0.18);
    return {x: 700 + spread + Math.sin(i * 2.1 + f * 0.06) * 10, y, op, key: i};
  });

  return (
    <g>
      <rect width={1080} height={1920} fill="#0C1C2D" />
      <rect width={1080} height={580} fill="#142C44" opacity={0.68} />
      <circle cx={275} cy={830} r={340} fill="#2F80ED" opacity={0.14 + coolMetal * 0.14} />
      <circle cx={705} cy={830} r={320} fill="#FF9F43" opacity={0.14} />

      {/* Left Column: METAL CUTAWAY */}
      <g>
        <rect x={92} y={562} width={376} height={590} rx={26} fill="url(#sp32-cut-steel)" stroke="#89ACC9" strokeWidth={4} />
        <g clipPath="url(#sp32-panel-metal)">
          {/* Crystalline steel atom lattice */}
          {Array.from({length: 9}, (_, row) =>
            Array.from({length: 6}, (_, col) => {
              const ax = 128 + col * 60 + (row % 2) * 18;
              const ay = 598 + row * 66;
              return (
                <g key={`${row}-${col}`}>
                  <circle cx={ax} cy={ay} r={13} fill="#93B2CD" opacity={0.34} />
                  <circle cx={ax - 3.5} cy={ay - 3.5} r={4.5} fill="#E7F4FF" opacity={0.56} />
                </g>
              );
            }),
          )}
          {/* Cool cyan thermal drain spreading down from contact surface */}
          <rect
            x={92}
            y={562}
            width={376}
            height={58 + coolMetal * 240}
            fill="#56CCF2"
            opacity={0.16 + coolMetal * 0.2}
          />
          {metalPulses.map((p) => (
            <g key={p.key} opacity={p.op}>
              <line x1={p.x} y1={p.y - 42} x2={p.x} y2={p.y} stroke="#FFC455" strokeWidth={6.5} strokeLinecap="round" opacity={0.52} />
              <circle cx={p.x} cy={p.y} r={9.5} fill="#FF9F43" />
              <circle cx={p.x} cy={p.y} r={4.5} fill="#FFF4CC" />
            </g>
          ))}
          {flowT > 0.06 && (
            <g opacity={0.94}>
              <line
                x1={280}
                y1={594}
                x2={280}
                y2={594 + flowT * 430}
                stroke="#FFC455"
                strokeWidth={11}
                strokeLinecap="round"
                strokeDasharray="20 14"
              />
              <polygon points={`258,${588 + flowT * 430} 302,${588 + flowT * 430} 280,${630 + flowT * 430}`} fill="#FFC455" />
            </g>
          )}
        </g>

        <FingertipMacro x={280} y={562 + fingerDrop} coolAmount={coolMetal} nervePulse={nerveMetal} flipHeat={0} />

        <rect x={156} y={1176} width={248} height={58} rx={16} fill="#10253A" stroke="#56CCF2" strokeWidth={3} />
        <text x={280} y={1215} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={30} fill="#D9F5FF">
          METAL · FAST
        </text>
      </g>

      {/* Right Column: WOOD CUTAWAY */}
      <g>
        <rect x={512} y={562} width={376} height={590} rx={26} fill="url(#sp32-cut-wood)" stroke="#E0AA6E" strokeWidth={4} />
        <g clipPath="url(#sp32-panel-wood)">
          <WoodFiberStructure />
          {/* Warm amber pocket trapped beneath finger */}
          <ellipse cx={700} cy={574} rx={155} ry={46 + flowT * 30} fill="#FF9F43" opacity={0.3 + flowT * 0.25} />
          {woodPulses.map((p) => (
            <g key={p.key} opacity={p.op}>
              <circle cx={p.x} cy={p.y} r={9} fill="#FFB347" />
              <circle cx={p.x} cy={p.y} r={4.2} fill="#FFF4CC" />
            </g>
          ))}
          {flowT > 0.06 && (
            <g opacity={0.9}>
              <line x1={700} y1={594} x2={700} y2={594 + flowT * 74} stroke="#FFB347" strokeWidth={10} strokeLinecap="round" />
              <polygon points={`680,${588 + flowT * 74} 720,${588 + flowT * 74} 700,${622 + flowT * 74}`} fill="#FFB347" />
            </g>
          )}
        </g>

        <FingertipMacro x={700} y={562 + fingerDrop} coolAmount={0} nervePulse={nerveWood} flipHeat={0.28} />

        <rect x={576} y={1176} width={248} height={58} rx={16} fill="#2A1B10" stroke="#FFB347" strokeWidth={3} />
        <text x={700} y={1215} textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight={800} fontSize={30} fill="#FFE6B5">
          WOOD · SLOW
        </text>
      </g>

      {/* Bottom ambient vignette keeping safe zone grounded */}
      <rect x={0} y={1260} width={1080} height={660} fill="url(#sp32-floor-vig)" />
    </g>
  );
}

/** Combined 180-frame proof subject exported for short.py proof validation. */
export function Subject({frame}: {frame: number}) {
  return (
    <g>
      <ProofDefs />
      {frame < 90 ? <EquilibriumScene frame={frame} /> : <HeatRaceCutawayScene frame={frame - 90} />}
    </g>
  );
}
