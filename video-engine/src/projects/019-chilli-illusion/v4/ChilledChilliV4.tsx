import React from 'react';
import { CHILLI_V4_PALETTE, clamp01, lerp } from './ChilliPaletteV4';

/**
 * Exact canonical stem-pinch origin and un-bitten pepper tip in ChilliSpriteV4 local space.
 * YoungBoyV4 uses TIP_LOCAL directly inside arm IK so teeth bite contact never misses.
 */
export const CHILLI_GRIP_LOCAL: readonly [number, number] = [-16, -6];
export const CHILLI_TIP_LOCAL: readonly [number, number] = [288, 22];

interface ChilliSpriteV4Props {
  /** 0 = intact pepper; 0..1 compresses pepper tip under teeth pressure before parting (012 DNA). */
  biteSquish?: number;
  /** 0 = intact whole tip; 0..1 slices away bitten tip to reveal pith & seeds (ONLY after jaw clamp). */
  cutReveal?: number;
  /** Stem bend deflection in degrees from grip pinch/lift. */
  stemFlexDeg?: number;
  /** Cool cyan ice underside reflection intensity (strong near ice dish, softens away from dish). */
  frostStrength?: number;
  /** 0..1 vertical bead slide down lower chilli curve prior to droplet detachment. */
  beadProgress?: number;
  /** Hide sliding droplet once detached and falling toward saucer. */
  beadDetached?: boolean;
  scale?: number;
}

/**
 * Single source-of-truth glossy red chilli with 012-gum Bézier squash deformation,
 * 010-popcorn clipPath bite cavity reveal, and refracting frost beads.
 */
export const ChilliSpriteV4: React.FC<ChilliSpriteV4Props> = ({
  biteSquish = 0,
  cutReveal = 0,
  stemFlexDeg = 0,
  frostStrength = 0.85,
  beadProgress = 0,
  beadDetached = false,
  scale = 1,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const sq = clamp01(biteSquish);
  const cut = clamp01(cutReveal);
  const cutX = lerp(315, 206, cut);

  // 012-style animated Bézier control points compressing the tip organically during bite contact
  const topTipY = lerp(-4, 10, sq);
  const botTipY = lerp(52, 34, sq);
  const tipX = lerp(288, 272, sq);

  const outerBodyPath = `M 14 -16
    C 72 -44, 152 -42, 224 -16
    C 258 -4, ${tipX - 8} ${topTipY}, ${tipX} ${lerp(22, 20, sq)}
    C ${tipX - 4} ${botTipY}, 238 66, 178 66
    C 108 66, 48 54, 12 36
    C -4 26, -4 -4, 14 -16 Z`;

  // Position sliding water bead along lower belly arc toward tip
  const bp = clamp01(beadProgress);
  const beadX = lerp(125, 206, bp);
  const beadY = lerp(57, 51, bp) + Math.sin(bp * Math.PI) * 5;

  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <radialGradient id={`${uid}-skin`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.chilliHighlight} />
          <stop offset="28%" stopColor={CHILLI_V4_PALETTE.chilliBright} />
          <stop offset="72%" stopColor={CHILLI_V4_PALETTE.chilliCore} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.chilliDeep} />
        </radialGradient>

        <linearGradient id={`${uid}-stem`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.stemBright} />
          <stop offset="55%" stopColor={CHILLI_V4_PALETTE.stemMid} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.stemDeep} />
        </linearGradient>

        <linearGradient id={`${uid}-pith`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.pithLight} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.pithMid} />
        </linearGradient>

        {/* Clips off intact tip ONLY once pull-away starts so bite stays solid on jaw clamp */}
        <clipPath id={`${uid}-intact-clip`}>
          <rect x={-120} y={-90} width={cutX + 120} height={200} />
        </clipPath>
      </defs>

      {/* Main glossy pepper body */}
      <g clipPath={`url(#${uid}-intact-clip)`}>
        <path d={outerBodyPath} fill={`url(#${uid}-skin)`} />

        {/* Natural pepper lobe crease */}
        <path
          d="M 40 20 C 102 6, 174 8, 232 24"
          fill="none"
          stroke="#6b0614"
          strokeOpacity={0.38}
          strokeWidth={4.5}
          strokeLinecap="round"
        />

        {/* Waxy upper-left window specular ribbon (continuous with key light) */}
        <path
          d="M 38 -15 C 94 -34, 158 -31, 212 -10"
          fill="none"
          stroke="#fff6d6"
          strokeOpacity={0.72}
          strokeWidth={6.5}
          strokeLinecap="round"
        />
        <ellipse cx={72} cy={-16} rx={18} ry={4.5} transform="rotate(-12 72 -16)" fill="#ffffff" opacity={0.62} />

        {/* Cool cyan underside ice reflection rim */}
        {frostStrength > 0.02 && (
          <path
            d={`M 32 42 C 92 59, 176 59, ${tipX - 36} ${botTipY - 12}`}
            fill="none"
            stroke={CHILLI_V4_PALETTE.chilliFrostBounce}
            strokeOpacity={0.68 * frostStrength}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
        )}

        {/* Delicate moisture micro-beads anchored cleanly to skin */}
        <g opacity={0.9}>
          <circle cx={96} cy={-2} r={4.2} fill="#dcfbff" />
          <circle cx={94.6} cy={-3.4} r={1.5} fill="#ffffff" />
          <circle cx={148} cy={14} r={3.6} fill="#dcfbff" />
          <circle cx={146.8} cy={12.8} r={1.2} fill="#ffffff" />
          <circle cx={182} cy={-4} r={2.8} fill="#d7faff" />
        </g>

        {/* Larger glistening droplet sliding to detachment point */}
        {!beadDetached && (
          <g transform={`translate(${beadX}, ${beadY})`}>
            <path d="M 0 -6 C 5 0, 7 7, 0 11 C -7 7, -5 0, 0 -6 Z" fill="#c7f6ff" stroke="#ffffff" strokeOpacity={0.75} strokeWidth={1.2} />
            <circle cx={-1.8} cy={2.5} r={1.8} fill="#ffffff" />
          </g>
        )}
      </g>

      {/* Bitten pith & seed cross-section revealed smoothly on pull-away */}
      {cut > 0.05 && (
        <g transform={`translate(${cutX}, 23)`} opacity={Math.min(1, cut * 1.4)}>
          <ellipse cx={0} cy={0} rx={14} ry={29} fill="#8a0919" stroke="#f54b23" strokeWidth={2.5} />
          <ellipse cx={-1} cy={0} rx={10.5} ry={23} fill={`url(#${uid}-pith)`} />
          {/* Inner central placenta rib */}
          <path d="M -2 -14 C 3 -4, 3 4, -2 14" stroke="#f7cf8c" strokeWidth={4} strokeLinecap="round" fill="none" />
          {/* Seeds */}
          <ellipse cx={-3.5} cy={-9} rx={4.2} ry={2.9} transform="rotate(-18 -3.5 -9)" fill={CHILLI_V4_PALETTE.seedBright} stroke={CHILLI_V4_PALETTE.seedDeep} strokeWidth={1} />
          <ellipse cx={3.5} cy={-3} rx={4} ry={2.7} transform="rotate(14 3.5 -3)" fill={CHILLI_V4_PALETTE.seedBright} stroke={CHILLI_V4_PALETTE.seedDeep} strokeWidth={1} />
          <ellipse cx={-2.5} cy={6} rx={4.2} ry={2.9} transform="rotate(8 -2.5 6)" fill={CHILLI_V4_PALETTE.seedBright} stroke={CHILLI_V4_PALETTE.seedDeep} strokeWidth={1} />
          <ellipse cx={2} cy={13} rx={3.6} ry={2.4} transform="rotate(-12 2 13)" fill={CHILLI_V4_PALETTE.seedBright} stroke={CHILLI_V4_PALETTE.seedDeep} strokeWidth={1} />
        </g>
      )}

      {/* Green calyx cap & curved stem with organic compliance */}
      <g transform={`rotate(${stemFlexDeg} 14 10)`}>
        {/* Curved stem anchored at CHILLI_GRIP_LOCAL=(-16,-6) */}
        <path
          d="M 10 8 C -8 2, -28 -8, -50 -20 C -56 -24, -49 -34, -41 -29 C -21 -17, -4 -7, 16 -2 Z"
          fill={`url(#${uid}-stem)`}
        />
        <path d="M -44 -25 C -24 -15, -6 -5, 11 0" fill="none" stroke="#c3ee7a" strokeOpacity={0.55} strokeWidth={2.5} strokeLinecap="round" />
        {/* Calyx sepal leaves hugging pepper shoulder */}
        <path
          d="M 8 -18 C 26 -24, 38 -15, 29 -5 C 24 0, 35 12, 26 22 C 19 29, 32 34, 18 39 C 7 42, -1 24, 2 8 C 4 -4, 1 -14, 8 -18 Z"
          fill={`url(#${uid}-stem)`}
          stroke="#153714"
          strokeOpacity={0.35}
          strokeWidth={1.5}
        />
      </g>
    </g>
  );
};

interface FrostedPlateAndIceV4Props {
  /** Falling droplet progress 0..1 when detached from chilli tip. */
  dropFall?: number;
  /** Expanding concentric ripple progress 0..1 after splash impact on saucer. */
  rippleProgress?: number;
  /** Chill/frost aura shimmer pulse */
  shimmer?: number;
  /** Grounded contact shadow strength (softens as chilli lifts). */
  chilliShadowOpacity?: number;
  chilliShadowScale?: number;
}

/**
 * Frosted glazed stoneware saucer + faceted translucent ice cubes (014 specular double rims)
 * anchored cleanly on oak countertop.
 */
export const FrostedPlateAndIceV4: React.FC<FrostedPlateAndIceV4Props> = ({
  dropFall = 0,
  rippleProgress = 0,
  shimmer = 0.5,
  chilliShadowOpacity = 0.52,
  chilliShadowScale = 1,
}) => {
  const df = clamp01(dropFall);
  const rp = clamp01(rippleProgress);
  const dropY = lerp(-70, 58, df * df);
  const dropScaleY = lerp(1.0, 1.32, df);

  return (
    <g>
      {/* Grounded ambient contact shadow under ceramic saucer */}
      <ellipse cx={6} cy={126} rx={365} ry={58} fill="#1f0e08" opacity={0.55} />
      <ellipse cx={-10} cy={118} rx={340} ry={46} fill="#31170d" opacity={0.35} />

      {/* Outer stoneware plate base */}
      <ellipse cx={0} cy={72} rx={336} ry={78} fill="#6b93aa" />
      <ellipse cx={0} cy={58} rx={334} ry={74} fill={CHILLI_V4_PALETTE.plateMid} />
      <ellipse cx={0} cy={54} rx={322} ry={66} fill={CHILLI_V4_PALETTE.plateRim} />
      {/* Glazed saucer recessed inner well */}
      <ellipse cx={0} cy={58} rx={248} ry={46} fill="#b7d8e8" />
      <ellipse cx={0} cy={62} rx={232} ry={40} fill="#96c3d8" />

      {/* Rear translucent faceted ice cubes (014 crisp bevel rims) */}
      <g transform="translate(-145, -18) rotate(-8)">
        <polygon points="-58,-46 38,-56 72,-16 54,52 -46,60 -78,12" fill={CHILLI_V4_PALETTE.iceDeep} opacity={0.92} />
        <polygon points="-58,-46 38,-56 18,4 -72,-2" fill={CHILLI_V4_PALETTE.iceTop} opacity={0.95} />
        <polygon points="18,4 72,-16 54,52 -24,54" fill={CHILLI_V4_PALETTE.iceMid} opacity={0.86} />
        <path d="M -52 -42 L 32 -52 L 66 -15" fill="none" stroke="#ffffff" strokeOpacity={0.85} strokeWidth={3} strokeLinecap="round" />
        <path d="M -24 -24 L 8 12 L -16 36" fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={2} />
      </g>

      <g transform="translate(152, -8) rotate(11)">
        <polygon points="-52,-40 44,-48 68,-6 48,50 -48,48 -68,6" fill={CHILLI_V4_PALETTE.iceDeep} opacity={0.9} />
        <polygon points="-52,-40 44,-48 16,2 -64,-2" fill={CHILLI_V4_PALETTE.iceTop} opacity={0.95} />
        <polygon points="16,2 68,-6 48,50 -20,46" fill={CHILLI_V4_PALETTE.iceMid} opacity={0.85} />
        <path d="M -46 -36 L 39 -43 L 62 -7" fill="none" stroke="#ffffff" strokeOpacity={0.8} strokeWidth={2.8} strokeLinecap="round" />
      </g>

      {/* Center hero ice block resting on plate */}
      <g transform="translate(8, 22)">
        <polygon points="-84,-28 74,-34 94,16 68,50 -74,52 -96,12" fill={CHILLI_V4_PALETTE.iceMid} opacity={0.92} />
        <polygon points="-84,-28 74,-34 38,8 -88,8" fill={CHILLI_V4_PALETTE.iceTop} opacity={0.96} />
        <path d="M -78 -24 L 68 -30" fill="none" stroke="#ffffff" strokeOpacity={0.88} strokeWidth={3.5} strokeLinecap="round" />
      </g>

      {/* Softening cast shadow directly tied to chilli elevation */}
      {chilliShadowOpacity > 0.01 && (
        <ellipse
          cx={6}
          cy={28}
          rx={195 * chilliShadowScale}
          ry={30 * chilliShadowScale}
          fill="#1b435c"
          opacity={chilliShadowOpacity}
        />
      )}

      {/* Subtle cool frost shimmer glow (clean organic ellipse/halo, zero scratch strokes) */}
      <ellipse
        cx={0}
        cy={-10}
        rx={265 + shimmer * 16}
        ry={58 + shimmer * 6}
        fill="#b8f6ff"
        opacity={0.14 + shimmer * 0.06}
      />

      {/* Falling bead before plate impact */}
      {df > 0 && df < 1 && (
        <g transform={`translate(74, ${dropY}) scale(${1 / Math.sqrt(dropScaleY)}, ${dropScaleY})`}>
          <path d="M 0 -9 C 6 0, 8 9, 0 13 C -8 9, -6 0, 0 -9 Z" fill="#ccf7ff" stroke="#ffffff" strokeWidth={1.4} />
          <circle cx={-2} cy={3} r={2} fill="#ffffff" />
        </g>
      )}

      {/* Clean expanding puddle meniscus ripple + splash beads on saucer impact */}
      {rp > 0 && rp < 1 && (
        <g transform="translate(74, 62)" opacity={1 - rp}>
          <ellipse cx={0} cy={0} rx={lerp(10, 56, rp)} ry={lerp(4, 15, rp)} fill="none" stroke="#ffffff" strokeWidth={lerp(3, 1, rp)} />
          <ellipse cx={0} cy={0} rx={lerp(5, 32, rp)} ry={lerp(2, 9, rp)} fill="none" stroke="#a6f1ff" strokeWidth={2} />
          {rp < 0.55 && (
            <>
              <circle cx={lerp(-6, -24, rp * 1.8)} cy={lerp(-2, -16, rp * 1.8) + rp * rp * 20} r={3.5 * (1 - rp)} fill="#e6fcff" />
              <circle cx={lerp(6, 26, rp * 1.8)} cy={lerp(-2, -14, rp * 1.8) + rp * rp * 20} r={3 * (1 - rp)} fill="#e6fcff" />
            </>
          )}
        </g>
      )}
    </g>
  );
};

interface PinchHandV4Props {
  /** World coordinates of pinch grip matching CHILLI_GRIP_LOCAL inside Scene 1. */
  gripX: number;
  gripY: number;
  /** Hand + chilli elevation degrees. */
  tiltDeg: number;
  /** 0..1 glides arm/hand cleanly onto resting stem before grip closes (keeps chilli anchored until pinched). */
  handApproach?: number;
  /** Finger closure amount 0 (open hover) -> 1 (snug pinch onto stem). */
  pinch: number;
  chilliProps: ChilliSpriteV4Props;
}

/**
 * Connected forearm + coral sweater cuff + articulated thumb/fingers pinching chilled chilli stem
 * in Scene 1 (fixes v3 detached floating oval stubs by connecting smoothly to off-screen sleeve).
 */
export const PinchArmWithChilliV4: React.FC<PinchHandV4Props> = ({
  gripX,
  gripY,
  tiltDeg,
  handApproach = 1,
  pinch,
  chilliProps,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const p = clamp01(pinch);
  const app = clamp01(handApproach);
  const approachDx = (1 - app) * -280;
  const approachDy = (1 - app) * -190;
  const openShift = (1 - p) * 18;

  return (
    <g transform={`translate(${gripX}, ${gripY}) rotate(${tiltDeg})`}>
      <defs>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.skinLight} />
          <stop offset="60%" stopColor={CHILLI_V4_PALETTE.skinMid} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.skinShade} />
        </linearGradient>
        <linearGradient id={`${uid}-sleeve`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.shirtHighlight} />
          <stop offset="55%" stopColor={CHILLI_V4_PALETTE.shirtBright} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.shirtMid} />
        </linearGradient>
      </defs>

      {/* Layer 1: Back curled fingers + index tip tucked cleanly behind stem */}
      <g transform={`translate(${approachDx - openShift * 0.4}, ${approachDy - openShift * 0.7})`}>
        {/* Back middle & ring curl */}
        <path
          d="M -92 -10 C -72 -30, -34 -34, -18 -10 C -10 2, -26 20, -48 18 L -88 18 Z"
          fill="#d97c4d"
        />
        {/* Index finger reaching over behind stem */}
        <path
          d="M -78 -24 C -54 -44, -22 -42, -6 -22 C 2 -11, -10 4, -26 -2 C -42 -8, -58 -6, -78 -2 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#b8583c"
          strokeOpacity={0.35}
          strokeWidth={1.5}
        />
      </g>

      {/* Layer 2: Chilli Sprite anchored directly at CHILLI_GRIP_LOCAL */}
      <g transform={`translate(${-CHILLI_GRIP_LOCAL[0]}, ${-CHILLI_GRIP_LOCAL[1]})`}>
        <ChilliSpriteV4 {...chilliProps} />
      </g>

      {/* Layer 3: Continuous young-boy forearm + clean coral cuff extending smoothly off-canvas + Front thumb pinch */}
      <g transform={`translate(${approachDx - openShift * 0.5}, ${approachDy + openShift * 0.4})`}>
        {/* Forearm continuous connection */}
        <path
          d="M -390 -240 C -265 -168, -162 -102, -96 -36 C -68 -8, -68 20, -96 26 C -152 38, -260 -30, -425 -135 Z"
          fill={`url(#${uid}-skin)`}
        />
        {/* Crisp sleeve cuff interior lip & orange coral cuff cleanly enclosing forearm */}
        <ellipse cx={-255} cy={-129} rx={22} ry={44} transform="rotate(32 -255 -129)" fill="#6e1627" />
        <path
          d="M -520 -330 L -245 -162 C -244 -138, -252 -114, -272 -96 L -545 -258 Z"
          fill={`url(#${uid}-sleeve)`}
        />
        <path
          d="M -247 -159 C -244 -138, -252 -115, -270 -99"
          fill="none"
          stroke={CHILLI_V4_PALETTE.shirtCollar}
          strokeOpacity={0.7}
          strokeWidth={5.5}
          strokeLinecap="round"
        />

        {/* Lower palm & thumb pressing firmly over the front of green stem */}
        <path
          d="M -102 -28 C -86 -6, -54 14, -20 14 C -4 14, 12 4, 4 -10 C -4 -22, -26 -24, -46 -18 C -64 -12, -80 -22, -102 -28 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#bb583d"
          strokeOpacity={0.35}
          strokeWidth={1.5}
        />
        {/* Soft thumb highlight */}
        <ellipse cx={-12} cy={-4} rx={8} ry={3.5} transform="rotate(-12 -12 -4)" fill="#fff2d6" opacity={0.55} />
      </g>
    </g>
  );
};
