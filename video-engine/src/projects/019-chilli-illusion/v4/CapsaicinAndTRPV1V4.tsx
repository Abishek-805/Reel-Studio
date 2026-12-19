import React from 'react';
import { Label } from '../../../components/StudioMaster';
import { arcPoint } from '../../../components/poseTrack';
import { CHILLI_V4_PALETTE, clamp01, lerp, smoothstep } from './ChilliPaletteV4';

/**
 * Shared 4-subunit organic TRPV1 channel rendered via smooth animated Bézier walls
 * (012-gum-v2 morph + 010-popcorn lumen color transition). Reused identically across
 * both Capsaicin explanation and Cold Chilli vs Heat (>43°C) comparison.
 */
interface TRPV1ChannelShapeProps {
  cx: number;
  cy: number;
  scale?: number;
  /** 0 = sealed closed dormant channel; 1 = fully open dilated lumen. */
  gateOpen: number;
  /** 0 = empty pocket; 1 = amber Capsaicin docked snugly in lateral S4-S5 vanilloid cradle. */
  capsaicinDocked?: number;
  /** Ambient thermal wave pulse for >43°C heat side (0 = cold/chemical, 1 = agitated hot). */
  heatAgitation?: number;
  /** Animated particle phase 0..1 advancing ions cleanly downward through pore AFTER opening. */
  ionCycle?: number;
  uid: string;
}

const TRPV1ChannelAssembly: React.FC<TRPV1ChannelShapeProps> = ({
  cx,
  cy,
  scale = 1,
  gateOpen,
  capsaicinDocked = 0,
  heatAgitation = 0,
  ionCycle = 0,
  uid,
}) => {
  const open = clamp01(gateOpen);
  const dock = clamp01(capsaicinDocked);
  const heat = clamp01(heatAgitation);

  // 012-style organic subunit Bézier swing outward (pore spreads cleanly from 5px closed to 44px open)
  const poreHalfW = lerp(5, 44, open);
  const swingDeg = lerp(0, 15, open);
  const capOffset = lerp(0, 18, open);

  // Inner channel activation warmth (cool teal dormant -> luminous amber active)
  const warmGlowOpacity = Math.max(open * 0.9, heat * 0.5);

  // Ion inflow ONLY permitted after threshold gateOpen > 0.42 (014 trajectory origin discipline)
  const ionsAllowed = smoothstep(0.42, 0.72, open);
  const ionLanes = [
    { offsetX: -12, phaseShift: 0.0, label: '+' },
    { offsetX: 10, phaseShift: 0.25, label: '+' },
    { offsetX: -4, phaseShift: 0.5, label: '+' },
    { offsetX: 14, phaseShift: 0.75, label: '+' },
  ];

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Depolarizing intracellular ripple waves under nerve membrane when ions enter */}
      {ionsAllowed > 0.05 && (
        <g opacity={ionsAllowed * 0.65}>
          {[0, 0.5].map((shift, ri) => {
            const p = (ionCycle + shift) % 1;
            return (
              <ellipse
                key={`dep-${ri}`}
                cx={0}
                cy={195}
                rx={lerp(36, 175, p)}
                ry={lerp(12, 42, p)}
                fill="none"
                stroke={CHILLI_V4_PALETTE.amberAlert}
                strokeOpacity={(1 - p) * 0.72}
                strokeWidth={lerp(4, 1.5, p)}
              />
            );
          })}
        </g>
      )}

      {/* Central open lumen warmth */}
      <ellipse
        cx={0}
        cy={14}
        rx={poreHalfW + 18}
        ry={108}
        fill={`url(#${uid}-lumen)`}
        opacity={warmGlowOpacity}
      />

      {/* Left Transmembrane Subunit Complex with Recessed Lateral Vanilloid Cradle */}
      <g transform={`translate(${-capOffset}, 0) rotate(${-swingDeg} -56 -10)`}>
        {/* Outer left sensory domain (shaped pocket at x ~ -132..-78, y ~ -20..34) */}
        <path
          d={`M -146 -84
              C -142 -118, -82 -128, -42 -96
              C -18 -76, ${-poreHalfW - 6} -40, ${-poreHalfW} -10
              C ${-poreHalfW - 2} 36, ${-poreHalfW - 6} 84, -36 108
              C -72 132, -138 118, -144 74
              C -148 48, -116 34, -114 10
              C -112 -14, -148 -28, -146 -84 Z`}
          fill={`url(#${uid}-subunit)`}
          stroke="#0a2738"
          strokeOpacity={0.45}
          strokeWidth={2.5}
        />
        {/* Subunit specular rim */}
        <path
          d="M -134 -80 C -126 -104, -84 -112, -52 -90"
          fill="none"
          stroke="#e2ffff"
          strokeOpacity={0.62}
          strokeWidth={5}
          strokeLinecap="round"
        />
        {/* Inner pore wall warmth highlight when gate dilates */}
        <path
          d={`M ${-poreHalfW - 6} -36 C ${-poreHalfW - 2} 0, ${-poreHalfW - 2} 42, ${-poreHalfW - 8} 82`}
          fill="none"
          stroke={CHILLI_V4_PALETTE.amberAlert}
          strokeOpacity={warmGlowOpacity}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>

      {/* Right Transmembrane Subunit Complex (mirrors pore motion symmetrically) */}
      <g transform={`translate(${capOffset}, 0) rotate(${swingDeg} 56 -10)`}>
        <path
          d={`M 146 -84
              C 142 -118, 82 -128, 42 -96
              C 18 -76, ${poreHalfW + 6} -40, ${poreHalfW} -10
              C ${poreHalfW + 2} 36, ${poreHalfW + 6} 84, 36 108
              C 72 132, 138 118, 144 74
              C 148 44, 148 -46, 146 -84 Z`}
          fill={`url(#${uid}-subunit-r)`}
          stroke="#0a2738"
          strokeOpacity={0.45}
          strokeWidth={2.5}
        />
        <path
          d="M 52 -90 C 84 -112, 126 -104, 134 -80"
          fill="none"
          stroke="#b9fcfc"
          strokeOpacity={0.42}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <path
          d={`M ${poreHalfW + 6} -36 C ${poreHalfW + 2} 0, ${poreHalfW + 2} 42, ${poreHalfW + 8} 82`}
          fill="none"
          stroke={CHILLI_V4_PALETTE.amberAlert}
          strokeOpacity={warmGlowOpacity}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>

      {/* Docked Capsaicin ligand snugly resting inside left lateral pocket when docked */}
      {dock > 0.05 && (
        <g transform={`translate(${-136 - capOffset * 0.8}, 8)`} opacity={dock}>
          <CapsaicinLigandSprite uid={uid} scale={0.92} glow={0.7 + open * 0.3} />
        </g>
      )}

      {/* Extracellular waiting ions (hover gently ABOVE closed pore; never cross prematurely!) */}
      <g opacity={1 - ionsAllowed * 0.7}>
        {[
          [-64, -182],
          [0, -214],
          [66, -176],
          [-26, -158],
        ].map(([ix, iy], idx) => (
          <g
            key={`wait-${idx}`}
            transform={`translate(${ix + Math.sin(ionCycle * Math.PI * 2 + idx) * 6}, ${
              iy + Math.cos(ionCycle * Math.PI * 2 + idx * 1.4) * 5
            })`}
          >
            <circle cx={0} cy={0} r={14} fill={`url(#${uid}-ion)`} />
            <path d="M -5 0 H 5 M 0 -5 V 5" stroke="#421806" strokeWidth={3} strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* Streaming ions funneling strictly THROUGH open central pore once gateOpen > threshold */}
      {ionsAllowed > 0.02 && (
        <g opacity={ionsAllowed}>
          {ionLanes.map((lane, li) => {
            const p = (ionCycle + lane.phaseShift) % 1;
            const yPos = lerp(-185, 225, p);
            // Pinch smoothly through lumen around y=0, then flare in cytoplasm
            const funnelRatio = Math.min(1, Math.abs(yPos) / 145);
            const xPos = lane.offsetX * (0.45 + 1.45 * funnelRatio) * (yPos > 40 ? 1.5 : 1);
            const alpha = Math.sin(p * Math.PI);
            return (
              <g key={`stream-${li}`} transform={`translate(${xPos}, ${yPos})`} opacity={alpha}>
                <circle cx={0} cy={0} r={15} fill={`url(#${uid}-ion)`} />
                <circle cx={-4} cy={-4} r={4} fill="#ffffff" opacity={0.7} />
                <path d="M -5 0 H 5 M 0 -5 V 5" stroke="#3c1504" strokeWidth={3} strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

/** Schematic Capsaicin molecule: luminous vanilloid ring + amide neck + hydrophobic tail. */
export const CapsaicinLigandSprite: React.FC<{ uid: string; scale?: number; glow?: number }> = ({
  uid,
  scale = 1,
  glow = 0.75,
}) => (
  <g transform={`scale(${scale})`}>
    <circle cx={0} cy={0} r={48} fill={CHILLI_V4_PALETTE.amberAlert} opacity={0.22 * glow} />
    {/* Tail-up hydrophobic chain (7LPE structural orientation) */}
    <path
      d="M -22 4 L -38 -16 L -58 -12 L -74 -32 L -94 -28"
      fill="none"
      stroke={CHILLI_V4_PALETTE.capsaicinBright}
      strokeWidth={7}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Vanilloid aromatic head ring */}
    <polygon
      points="18,-20 34,-6 30,18 8,28 -14,16 -12,-10"
      fill={`url(#${uid}-ion)`}
      stroke="#fff3cb"
      strokeWidth={2.5}
    />
    <circle cx={10} cy={3} r={7} fill="#5e2107" opacity={0.55} />
    <circle cx={40} cy={-4} r={5.5} fill="#ffd991" />
    <circle cx={24} cy={27} r={5.5} fill="#ffd991" />
  </g>
);

/** Continuous curved phospholipid bilayer ribbon matching organic 012/014 aesthetic. */
const PhospholipidBilayerV4: React.FC<{ yCenter: number; uid: string; splitAtX?: number }> = ({
  yCenter,
  uid,
  splitAtX,
}) => {
  const headIndices = Array.from({ length: 24 }, (_, i) => i * 48 - 10);
  return (
    <g>
      {/* Translucent hydrophobic interior ribbon */}
      <path
        d={`M -40 ${yCenter - 68}
            Q 260 ${yCenter - 92}, 540 ${yCenter - 72}
            Q 820 ${yCenter - 52}, 1120 ${yCenter - 76}
            L 1120 ${yCenter + 82}
            Q 820 ${yCenter + 102}, 540 ${yCenter + 80}
            Q 260 ${yCenter + 58}, -40 ${yCenter + 82} Z`}
        fill="#243a4d"
        opacity={0.78}
      />
      {headIndices.map((hx, idx) => {
        if (splitAtX !== undefined && Math.abs(hx - splitAtX) < 122) return null;
        if (splitAtX === undefined && Math.abs(hx - 540) < 138) return null;
        const wave = Math.sin((hx / 1080) * Math.PI * 2) * 10;
        const topY = yCenter - 72 + wave;
        const botY = yCenter + 78 + wave;
        return (
          <g key={`lip-${idx}`} opacity={0.92}>
            <line x1={hx - 4} y1={topY + 12} x2={hx - 4} y2={topY + 56} stroke="#df8a54" strokeOpacity={0.35} strokeWidth={2.5} />
            <line x1={hx + 5} y1={topY + 12} x2={hx + 5} y2={topY + 56} stroke="#df8a54" strokeOpacity={0.35} strokeWidth={2.5} />
            <line x1={hx - 4} y1={botY - 12} x2={hx - 4} y2={botY - 56} stroke="#df8a54" strokeOpacity={0.35} strokeWidth={2.5} />
            <line x1={hx + 5} y1={botY - 12} x2={hx + 5} y2={botY - 56} stroke="#df8a54" strokeOpacity={0.35} strokeWidth={2.5} />
            <circle cx={hx} cy={topY} r={14} fill={`url(#${uid}-lipid)`} />
            <circle cx={hx} cy={botY} r={14} fill={`url(#${uid}-lipid)`} />
          </g>
        );
      })}
    </g>
  );
};

interface CapsaicinTRPV1SceneV4Props {
  /**
   * 0.00..0.38: Capsaicin emerges FIRST from bitten chilli slice toward closed TRPV1.
   * 0.38..0.64: Capsaicin docks snugly in lateral pocket & subunits deform pore OPEN.
   * 0.64..1.00: Ions rush through dilated pore into nerve cytosol.
   */
  progress: number;
  showLabels?: boolean;
}

/**
 * Scene 3–4 (v4): Enforces strict causal progression demanded by prompt:
 * 1) Reveal Capsaicin first drifting from bitten chilli slice while channel stays closed,
 * 2) Dock ligand & deform TRPV1 pore open via Bézier control points,
 * 3) Stream + ions cleanly down lumen ONLY after opening.
 */
export const CapsaicinTRPV1SceneV4: React.FC<CapsaicinTRPV1SceneV4Props> = ({
  progress,
  showLabels = true,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const p = clamp01(progress);

  // Stage 1: Capsaicin exits bitten chilli corner (195, 340) -> pocket entry (392, 745)
  const capTravel = smoothstep(0.06, 0.42, p);
  const dockPhase = smoothstep(0.42, 0.52, p);
  const gateOpen = smoothstep(0.48, 0.68, p);
  const ionCycle = (p * 1.45) % 1;

  const capPos = arcPoint([188, 188], [268, 480], [392, 745], capTravel);
  const showFlyingCap = dockPhase < 0.88;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHILLI_V4_PALETTE.bioBgTop} />
            <stop offset="55%" stopColor="#0b2339" />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.bioBgDeep} />
          </linearGradient>
          <radialGradient id={`${uid}-subunit`} cx="32%" cy="28%" r="76%">
            <stop offset="0%" stopColor={CHILLI_V4_PALETTE.trpv1Light} />
            <stop offset="45%" stopColor={CHILLI_V4_PALETTE.trpv1Mid} />
            <stop offset="85%" stopColor={CHILLI_V4_PALETTE.trpv1Deep} />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.trpv1Shadow} />
          </radialGradient>
          <radialGradient id={`${uid}-subunit-r`} cx="68%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#b0f5f2" />
            <stop offset="48%" stopColor="#3faaa2" />
            <stop offset="85%" stopColor={CHILLI_V4_PALETTE.trpv1Deep} />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.trpv1Shadow} />
          </radialGradient>
          <radialGradient id={`${uid}-lumen`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#ffbc69" stopOpacity="0.88" />
            <stop offset="60%" stopColor="#f55d2c" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#f55d2c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-ion`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff4b8" />
            <stop offset="55%" stopColor={CHILLI_V4_PALETTE.capsaicinMid} />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.capsaicinDeep} />
          </radialGradient>
          <radialGradient id={`${uid}-lipid`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={CHILLI_V4_PALETTE.lipidHeadLight} />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.lipidHeadDeep} />
          </radialGradient>
          <linearGradient id={`${uid}-slice-peel`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={CHILLI_V4_PALETTE.chilliBright} />
            <stop offset="60%" stopColor={CHILLI_V4_PALETTE.chilliCore} />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.chilliDeep} />
          </linearGradient>
          <linearGradient id={`${uid}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0.88" />
            <stop offset="65%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0.32" />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill={`url(#${uid}-bg)`} />
        <rect x={0} y={0} width={1080} height={290} fill={`url(#${uid}-top-scrim)`} />

        {/* Bitten pepper macro corner continuity slice tucked clear above Wordmark (y<=215) */}
        <g opacity={0.96}>
          <path
            d="M -20 0 L 290 0 C 265 95, 205 168, 108 198 C 52 215, 8 220, -20 220 Z"
            fill={`url(#${uid}-slice-peel)`}
          />
          <path
            d="M -20 0 L 240 0 C 214 78, 162 142, 78 168 C 32 182, 2 185, -20 185 Z"
            fill={CHILLI_V4_PALETTE.pithLight}
            opacity={0.92}
          />
          <ellipse cx={72} cy={104} rx={15} ry={9.5} transform="rotate(-18 72 104)" fill={CHILLI_V4_PALETTE.seedBright} stroke={CHILLI_V4_PALETTE.seedDeep} strokeWidth={1.5} />
          <ellipse cx={136} cy={68} rx={14} ry={9} transform="rotate(14 136 68)" fill={CHILLI_V4_PALETTE.seedBright} stroke={CHILLI_V4_PALETTE.seedDeep} strokeWidth={1.5} />
        </g>

        {/* Soft trajectory guide trail from bitten chilli to TRPV1 pocket (vanishes on dock) */}
        {capTravel > 0.04 && dockPhase < 0.95 && (
          <path
            d="M 188 188 Q 268 480, 392 745"
            fill="none"
            stroke={CHILLI_V4_PALETTE.amberAlert}
            strokeOpacity={0.34 * (1 - dockPhase)}
            strokeWidth={4}
            strokeDasharray="10 12"
            strokeLinecap="round"
          />
        )}

        {/* Wavy Phospholipid Bilayer */}
        <PhospholipidBilayerV4 yCenter={740} uid={uid} />

        {/* Single Central TRPV1 Receptor */}
        <TRPV1ChannelAssembly
          cx={560}
          cy={740}
          scale={1.06}
          gateOpen={gateOpen}
          capsaicinDocked={dockPhase}
          ionCycle={ionCycle}
          uid={uid}
        />

        {/* Capsaicin Ligand revealed FIRST flying into lateral pocket */}
        {showFlyingCap && (
          <g
            transform={`translate(${capPos[0]}, ${capPos[1]}) rotate(${lerp(-18, 0, capTravel)})`}
            opacity={1 - dockPhase * 0.85}
          >
            <CapsaicinLigandSprite uid={uid} scale={1.15} glow={0.95} />
          </g>
        )}

        {/* Nerve terminal membrane band cleanly above kinetic caption safe line y=1240 */}
        <path
          d="M 40 1070 Q 540 1005, 1040 1070"
          fill="none"
          stroke={gateOpen > 0.5 ? CHILLI_V4_PALETTE.amberAlert : '#2c6f82'}
          strokeOpacity={lerp(0.32, 0.78, gateOpen)}
          strokeWidth={4}
          strokeDasharray="14 14"
        />
      </svg>

      {showLabels && (
        <>
          <Label
            text="Capsaicin"
            x={475}
            y={380}
            toX={Math.round(capPos[0] + (dockPhase > 0.5 ? 20 : 0))}
            toY={Math.round(dockPhase > 0.5 ? 735 : capPos[1])}
          />
          <Label
            text="Heat sensor (TRPV1)"
            x={970}
            y={455}
            toX={655}
            toY={635}
          />
          {gateOpen > 0.45 && (
            <Label
              text="Positive ions rush in"
              x={970}
              y={885}
              toX={595}
              toY={960}
            />
          )}
        </>
      )}
    </div>
  );
};

interface SameSensorCompareV4Props {
  /**
   * 0..1 drives thermal wave energy on the RIGHT side (`>=43°C`) flipping its
   * identical TRPV1 channel from closed to open alongside already-active left Capsaicin side.
   */
  progress: number;
  showLabels?: boolean;
}

/**
 * Scene 5 (v4): Continuous organic split comparison (zero UI SaaS boxes / badges)
 * demonstrating that cold chilli Capsaicin and dangerous physical heat (>=43°C)
 * open the exact same TRPV1 channel geometry.
 */
export const SameSensorCompareV4: React.FC<SameSensorCompareV4Props> = ({
  progress,
  showLabels = true,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const p = clamp01(progress);
  const heatGateOpen = smoothstep(0.28, 0.65, p);
  const ionCycle = (p * 1.55) % 1;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id={`${uid}-split-bg`} x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stopColor="#123d52" />
            <stop offset="48%" stopColor="#0f2c40" />
            <stop offset="53%" stopColor="#26202a" />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.heatBgTop} />
          </linearGradient>
          <radialGradient id={`${uid}-subunit`} cx="32%" cy="28%" r="76%">
            <stop offset="0%" stopColor={CHILLI_V4_PALETTE.trpv1Light} />
            <stop offset="48%" stopColor={CHILLI_V4_PALETTE.trpv1Mid} />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.trpv1Shadow} />
          </radialGradient>
          <radialGradient id={`${uid}-subunit-r`} cx="68%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#b0f5f2" />
            <stop offset="48%" stopColor="#3faaa2" />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.trpv1Shadow} />
          </radialGradient>
          <radialGradient id={`${uid}-lumen`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#ffbc69" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#f55d2c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-ion`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff4b8" />
            <stop offset="55%" stopColor={CHILLI_V4_PALETTE.capsaicinMid} />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.capsaicinDeep} />
          </radialGradient>
          <radialGradient id={`${uid}-lipid`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={CHILLI_V4_PALETTE.lipidHeadLight} />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.lipidHeadDeep} />
          </radialGradient>
          <linearGradient id={`${uid}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0.88" />
            <stop offset="65%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0.32" />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Continuous deep organic dual-atmosphere canvas (no boxy UI rectangles) */}
        <rect x={0} y={0} width={1080} height={1920} fill={`url(#${uid}-split-bg)`} />
        <rect x={0} y={0} width={1080} height={290} fill={`url(#${uid}-top-scrim)`} />

        {/* Soft organic vertical center veil separating cold chemical side from thermal wave side */}
        <line x1={540} y1={280} x2={540} y2={1160} stroke="#ffffff" strokeOpacity={0.14} strokeWidth={2.5} strokeDasharray="8 12" />

        {/* Subtle kinetic thermal heat ripples on RIGHT side (zero cartoon flames!) */}
        <g opacity={0.65}>
          {[0, 1, 2].map((wi) => {
            const wy = 445 + wi * 44 + Math.sin(p * Math.PI * 6 + wi) * 8;
            return (
              <path
                key={`hw-${wi}`}
                d={`M 635 ${wy} Q 720 ${wy - 22}, 810 ${wy} Q 900 ${wy + 22}, 985 ${wy}`}
                fill="none"
                stroke={CHILLI_V4_PALETTE.amberAlert}
                strokeOpacity={0.35 + heatGateOpen * 0.45}
                strokeWidth={5.5 - wi}
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* Subtle frost crystalline shimmer accent on LEFT cold side */}
        <ellipse cx={270} cy={470} rx={155} ry={48} fill={CHILLI_V4_PALETTE.coldAccent} opacity={0.12} />

        {/* Shared continuous phospholipid bilayer across both halves with two pore openings */}
        <g>
          <path
            d="M -20 692 Q 540 668, 1100 692 L 1100 842 Q 540 818, -20 842 Z"
            fill="#233748"
            opacity={0.78}
          />
          {Array.from({ length: 24 }, (_, i) => i * 48 - 10).map((hx, idx) => {
            if (Math.abs(hx - 270) < 108 || Math.abs(hx - 810) < 108) return null;
            return (
              <g key={`slip-${idx}`} opacity={0.9}>
                <circle cx={hx} cy={692} r={12} fill={`url(#${uid}-lipid)`} />
                <circle cx={hx} cy={838} r={12} fill={`url(#${uid}-lipid)`} />
              </g>
            );
          })}
        </g>

        {/* LEFT Channel: Cold Chilli Capsaicin (~4°C) holding TRPV1 open */}
        <TRPV1ChannelAssembly
          cx={270}
          cy={765}
          scale={0.82}
          gateOpen={1}
          capsaicinDocked={1}
          ionCycle={ionCycle}
          uid={uid}
        />

        {/* RIGHT Channel: Physical Heat (>43°C) opening IDENTICAL TRPV1 geometry */}
        <TRPV1ChannelAssembly
          cx={810}
          cy={765}
          scale={0.82}
          gateOpen={heatGateOpen}
          capsaicinDocked={0}
          heatAgitation={0.45 + p * 0.55}
          ionCycle={(ionCycle + 0.32) % 1}
          uid={uid}
        />
        {/* Shared clean comparison connector highlighting matched channel architecture */}
        <path
          d="M 270 915 C 270 968, 810 968, 810 915"
          fill="none"
          stroke="#fff6cd"
          strokeOpacity={0.55}
          strokeWidth={3.5}
          strokeDasharray="8 8"
        />
        <circle cx={270} cy={915} r={6} fill="#fff6cd" opacity={0.85} />
        <circle cx={810} cy={915} r={6} fill="#fff6cd" opacity={0.85} />
        <text
          x={540}
          y={1045}
          textAnchor="middle"
          fill="white"
          fontSize={44}
          fontFamily="Segoe UI"
          fontWeight={700}
          style={{ paintOrder: 'stroke', stroke: '#0b192c', strokeWidth: 5 }}
        >
          Same heat receptor
        </text>
      </svg>

      {showLabels && (
        <>
          <Label text="Cold chilli" x={450} y={360} toX={225} toY={745} />
          <Label text="Heat > 43°C" x={975} y={360} toX={810} toY={580} />
        </>
      )}
    </div>
  );
};
