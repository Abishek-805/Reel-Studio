import React from 'react';
import {
  CHILLI_V4_PALETTE,
  clamp01,
  lerp,
  solveArm2Link,
} from './ChilliPaletteV4';
import {
  CHILLI_GRIP_LOCAL,
  CHILLI_TIP_LOCAL,
  ChilliSpriteV4,
} from './ChilledChilliV4';

export type BoyExpressionMood = 'curious' | 'bite' | 'neutral' | 'wince' | 'aha';

export interface YoungBoyV4Props {
  /** Horizontal staging offset in scene (0 center, -118 for payoff ice re-check). */
  shiftX?: number;
  headLeanX?: number;
  headBobY?: number;
  headTiltDeg?: number;
  lookX?: number;
  lookY?: number;
  eyeOpen?: number;
  browMood?: number;
  jawOpen?: number;
  mood?: BoyExpressionMood;
  /** 0 = chilli lowered cleanly beside waist/chest; 1 = tip inside teeth cavity. */
  bringToMouth?: number;
  biteSquish?: number;
  cutReveal?: number;
  exhaleStrength?: number;
  ahaGlow?: number;
  fanRaise?: number;
  fanWave?: number;
  shoulderRecoilY?: number;
  showChilli?: boolean;
}

const HEAD_CX = 540;
const HEAD_CY = 485;
const MOUTH_LOCAL: readonly [number, number] = [0, 114];
const RIGHT_SHOULDER: readonly [number, number] = [338, 882];
const LEFT_SHOULDER: readonly [number, number] = [742, 882];
const UPPER_ARM_LEN = 182;
const FORE_ARM_LEN = 182;
const CHILLI_SCALE = 0.44;

/** Smoothly tapered rounded limb ribbon between two joints with zero capsule circles. */
function buildLimbPolygon(
  a: readonly [number, number],
  b: readonly [number, number],
  radiusA: number,
  radiusB: number,
): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.max(1e-3, Math.hypot(dx, dy));
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  const ax1 = a[0] + nx * radiusA;
  const ay1 = a[1] + ny * radiusA;
  const ax2 = a[0] - nx * radiusA;
  const ay2 = a[1] - ny * radiusA;
  const bx1 = b[0] + nx * radiusB;
  const by1 = b[1] + ny * radiusB;
  const bx2 = b[0] - nx * radiusB;
  const by2 = b[1] - ny * radiusB;

  const capAx = a[0] - ux * radiusA * 0.92;
  const capAy = a[1] - uy * radiusA * 0.92;
  const capBx = b[0] + ux * radiusB * 0.92;
  const capBy = b[1] + uy * radiusB * 0.92;

  return `M ${ax1.toFixed(1)} ${ay1.toFixed(1)}
    L ${bx1.toFixed(1)} ${by1.toFixed(1)}
    Q ${(bx1 + capBx - b[0]).toFixed(1)} ${(by1 + capBy - b[1]).toFixed(1)} ${capBx.toFixed(1)} ${capBy.toFixed(1)}
    Q ${(bx2 + capBx - b[0]).toFixed(1)} ${(by2 + capBy - b[1]).toFixed(1)} ${bx2.toFixed(1)} ${by2.toFixed(1)}
    L ${ax2.toFixed(1)} ${ay2.toFixed(1)}
    Q ${(ax2 + capAx - a[0]).toFixed(1)} ${(ay2 + capAy - a[1]).toFixed(1)} ${capAx.toFixed(1)} ${capAy.toFixed(1)}
    Q ${(ax1 + capAx - a[0]).toFixed(1)} ${(ay1 + capAy - a[1]).toFixed(1)} ${ax1.toFixed(1)} ${ay1.toFixed(1)} Z`;
}

/**
 * Connected 2D/2.5D young boy rig (016-brain-freeze-v2 Kid DNA) with:
 * - Natural proportioned boy shirt & deep slate trousers (no tall orange gown taper)
 * - Continuous path-built sleeves & curved elbows using userSpaceOnUse shading (no joint circles)
 * - Analytical 2-link shoulder->elbow->wrist->hand->chilli hierarchy
 * - Exact teeth-cavity bite occlusion & delayed pith reveal
 */
export const YoungBoyV4: React.FC<YoungBoyV4Props> = ({
  shiftX = 0,
  headLeanX = 0,
  headBobY = 0,
  headTiltDeg = 0,
  lookX = -0.35,
  lookY = 0.1,
  eyeOpen = 1,
  browMood = 0.3,
  jawOpen = 0.18,
  mood = 'curious',
  bringToMouth = 0,
  biteSquish = 0,
  cutReveal = 0,
  exhaleStrength = 0,
  ahaGlow = 0,
  fanRaise = 0,
  fanWave = 0,
  shoulderRecoilY = 0,
  showChilli = true,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const hcx = HEAD_CX + headLeanX;
  const hcy = HEAD_CY + headBobY;
  const hRad = (headTiltDeg * Math.PI) / 180;

  const mouthWorldX = hcx + MOUTH_LOCAL[0] * Math.cos(hRad) - MOUTH_LOCAL[1] * Math.sin(hRad);
  const mouthWorldY = hcy + MOUTH_LOCAL[0] * Math.sin(hRad) + MOUTH_LOCAL[1] * Math.cos(hRad);

  const bring = clamp01(bringToMouth);
  const handTiltDeg = lerp(-22, -10, bring);
  const handRad = (handTiltDeg * Math.PI) / 180;

  const wristToGripLocal: readonly [number, number] = [14, -6];
  const tipFromGripLocal: readonly [number, number] = [
    (CHILLI_TIP_LOCAL[0] - CHILLI_GRIP_LOCAL[0]) * CHILLI_SCALE,
    (CHILLI_TIP_LOCAL[1] - CHILLI_GRIP_LOCAL[1]) * CHILLI_SCALE,
  ];
  const totalTipLocalX = wristToGripLocal[0] + tipFromGripLocal[0];
  const totalTipLocalY = wristToGripLocal[1] + tipFromGripLocal[1];
  const tipOffsetX = totalTipLocalX * Math.cos(handRad) - totalTipLocalY * Math.sin(handRad);
  const tipOffsetY = totalTipLocalX * Math.sin(handRad) + totalTipLocalY * Math.cos(handRad);

  const biteWristTarget: readonly [number, number] = [
    mouthWorldX + 12 - tipOffsetX,
    mouthWorldY + 6 - tipOffsetY,
  ];
  // Rest wrist naturally low-left so shoulder->elbow swings gently out-left without folding onto chest
  const restWristTarget: readonly [number, number] = [302, 1028];
  const rightWristTarget: readonly [number, number] = [
    lerp(restWristTarget[0], biteWristTarget[0], bring),
    lerp(restWristTarget[1], biteWristTarget[1], bring) - Math.sin(bring * Math.PI) * 32,
  ];

  const rightShoulderPos: readonly [number, number] = [
    RIGHT_SHOULDER[0],
    RIGHT_SHOULDER[1] + shoulderRecoilY,
  ];
  // Compare both IK branches and pick outer-left elbow (smallest X) so elbow stays outside torso cleanly
  const rCandA = solveArm2Link(rightShoulderPos, rightWristTarget, UPPER_ARM_LEN, FORE_ARM_LEN, -1);
  const rCandB = solveArm2Link(rightShoulderPos, rightWristTarget, UPPER_ARM_LEN, FORE_ARM_LEN, 1);
  const rightIK = rCandA.elbow[0] <= rCandB.elbow[0] ? rCandA : rCandB;

  const leftShoulderPos: readonly [number, number] = [
    LEFT_SHOULDER[0],
    LEFT_SHOULDER[1] + shoulderRecoilY,
  ];
  const fr = clamp01(fanRaise);
  const leftRestWrist: readonly [number, number] = [805, 1140];
  const leftFanWrist: readonly [number, number] = [
    672 + fanWave * 22,
    616 + Math.abs(fanWave) * 10,
  ];
  const leftWristTarget: readonly [number, number] = [
    lerp(leftRestWrist[0], leftFanWrist[0], fr),
    lerp(leftRestWrist[1], leftFanWrist[1], fr) - Math.sin(fr * Math.PI) * 35,
  ];
  const lCandA = solveArm2Link(leftShoulderPos, leftWristTarget, UPPER_ARM_LEN, FORE_ARM_LEN, 1);
  const lCandB = solveArm2Link(leftShoulderPos, leftWristTarget, UPPER_ARM_LEN, FORE_ARM_LEN, -1);
  const leftIK = lCandA.elbow[0] >= lCandB.elbow[0] ? lCandA : lCandB;

  const eyeScaleY = Math.max(0.06, Math.min(1.1, eyeOpen));
  const cheekHeat = mood === 'wince' ? 0.56 : mood === 'aha' ? 0.42 : 0.28;
  const openMouthAmt = clamp01(jawOpen);

  // Short-to-mid knit sleeves end cleanly BEFORE the elbow so elbow bends naturally in skin tone
  const rCuffPos: readonly [number, number] = [
    lerp(rightIK.shoulder[0], rightIK.elbow[0], 0.54),
    lerp(rightIK.shoulder[1], rightIK.elbow[1], 0.54),
  ];
  const lCuffPos: readonly [number, number] = [
    lerp(leftIK.shoulder[0], leftIK.elbow[0], 0.54),
    lerp(leftIK.shoulder[1], leftIK.elbow[1], 0.54),
  ];

  // Perpendicular cuff hem line points across sleeve tip
  const buildCuffRim = (from: readonly [number, number], to: readonly [number, number], rad: number) => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const l = Math.max(1e-3, Math.hypot(dx, dy));
    const nx = -dy / l;
    const ny = dx / l;
    return `M ${(to[0] + nx * rad).toFixed(1)} ${(to[1] + ny * rad).toFixed(1)} Q ${(to[0] + (dx / l) * 9).toFixed(1)} ${(to[1] + (dy / l) * 9).toFixed(1)} ${(to[0] - nx * rad).toFixed(1)} ${(to[1] - ny * rad).toFixed(1)}`;
  };

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
    >
      <defs>
        <radialGradient id={`${uid}-skin`} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.skinLight} />
          <stop offset="56%" stopColor={CHILLI_V4_PALETTE.skinMid} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.skinShade} />
        </radialGradient>

        {/* Continuous neck shading preventing horizontal ring band */}
        <linearGradient id={`${uid}-neck`} x1="0" y1="650" x2="0" y2="795" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9f4038" />
          <stop offset="38%" stopColor="#d97553" />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.skinMid} />
        </linearGradient>

        {/* World-locked arm skin & shirt shading so arm orientation never flips dark */}
        <linearGradient id={`${uid}-arm-skin`} x1="220" y1="620" x2="860" y2="1120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.skinLight} />
          <stop offset="55%" stopColor={CHILLI_V4_PALETTE.skinMid} />
          <stop offset="100%" stopColor="#d96e52" />
        </linearGradient>

        <linearGradient id={`${uid}-shirt`} x1="280" y1="740" x2="780" y2="1460" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.shirtHighlight} />
          <stop offset="44%" stopColor={CHILLI_V4_PALETTE.shirtBright} />
          <stop offset="86%" stopColor={CHILLI_V4_PALETTE.shirtMid} />
          <stop offset="100%" stopColor="#7a1b34" />
        </linearGradient>

        <linearGradient id={`${uid}-sleeve-shade`} x1="200" y1="780" x2="880" y2="1140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.shirtHighlight} />
          <stop offset="50%" stopColor={CHILLI_V4_PALETTE.shirtBright} />
          <stop offset="100%" stopColor="#bd2943" />
        </linearGradient>

        <linearGradient id={`${uid}-pants`} x1="340" y1="1320" x2="740" y2="1960" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#263d5c" />
          <stop offset="55%" stopColor="#172840" />
          <stop offset="100%" stopColor="#0d1729" />
        </linearGradient>

        <radialGradient id={`${uid}-hair`} cx="36%" cy="28%" r="75%">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.hairLight} />
          <stop offset="54%" stopColor={CHILLI_V4_PALETTE.hairMid} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.hairDeep} />
        </radialGradient>

        <radialGradient id={`${uid}-iris`} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.irisLight} />
          <stop offset="58%" stopColor={CHILLI_V4_PALETTE.irisMid} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.irisDeep} />
        </radialGradient>

        <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={CHILLI_V4_PALETTE.cheekBlush} stopOpacity={cheekHeat} />
          <stop offset="100%" stopColor={CHILLI_V4_PALETTE.cheekBlush} stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`${uid}-aha`} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#ffd77a" stopOpacity={0.55 * ahaGlow} />
          <stop offset="55%" stopColor="#ff9a3d" stopOpacity={0.22 * ahaGlow} />
          <stop offset="100%" stopColor="#ff9a3d" stopOpacity="0" />
        </radialGradient>

        <filter id={`${uid}-softblur`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <g transform={`translate(${shiftX}, 0)`}>
        {ahaGlow > 0.02 && <circle cx={hcx} cy={hcy - 10} r={340} fill={`url(#${uid}-aha)`} />}

        {/* ==================== LAYER 1: PROPORTIONED BOY SHIRT + TROUSERS + NECK + HEAD ==================== */}
        <g transform={`translate(0, ${shoulderRecoilY})`}>
          {/* Grounded slate-blue trousers below knit shirt */}
          <path
            d="M 334 1340 L 746 1340 L 764 2040 L 316 2040 Z"
            fill={`url(#${uid}-pants)`}
          />
          <line x1={540} y1={1485} x2={540} y2={2040} stroke="#0a1220" strokeOpacity={0.55} strokeWidth={6} />

          {/* Natural tapered coral knit polo shirt (broad curved shoulders -> snug rib waist) */}
          <path
            d="M 312 878
               C 332 796, 404 756, 480 756
               L 600 756
               C 676 756, 748 796, 768 878
               C 778 965, 760 1190, 748 1358
               Q 540 1384, 332 1358
               C 320 1190, 302 965, 312 878 Z"
            fill={`url(#${uid}-shirt)`}
          />
          {/* Subtle ribbed sweater hem band */}
          <path
            d="M 332 1334 Q 540 1360, 748 1334 L 748 1362 Q 540 1388, 332 1362 Z"
            fill="#a0203a"
            opacity={0.78}
          />
          {/* Sunlit upper-left shoulder highlight */}
          <path
            d="M 326 862 C 354 795, 422 768, 476 765"
            fill="none"
            stroke="#ffe19e"
            strokeOpacity={0.45}
            strokeWidth={7}
            strokeLinecap="round"
          />
          {/* Polo shirt collar & button placket */}
          <path
            d="M 466 742 L 540 832 L 456 856 C 436 822, 438 774, 466 742 Z"
            fill={CHILLI_V4_PALETTE.shirtBright}
            stroke={CHILLI_V4_PALETTE.shirtCollar}
            strokeOpacity={0.7}
            strokeWidth={3.5}
          />
          <path
            d="M 614 742 L 540 832 L 624 856 C 644 822, 642 774, 614 742 Z"
            fill={CHILLI_V4_PALETTE.shirtMid}
            stroke={CHILLI_V4_PALETTE.shirtCollar}
            strokeOpacity={0.45}
            strokeWidth={3}
          />
          <path d="M 540 832 L 540 970" stroke={CHILLI_V4_PALETTE.shirtDeep} strokeOpacity={0.45} strokeWidth={5} strokeLinecap="round" />
          <circle cx={540} cy={878} r={6} fill={CHILLI_V4_PALETTE.shirtCollar} opacity={0.85} />
          <circle cx={540} cy={924} r={6} fill={CHILLI_V4_PALETTE.shirtCollar} opacity={0.85} />
        </g>

        {/* Seamless gradient neck column */}
        <path
          d="M 484 654 L 480 784 C 498 814, 582 814, 600 784 L 596 654 Z"
          fill={`url(#${uid}-neck)`}
        />

        {/* Head Assembly */}
        <g transform={`translate(${hcx}, ${hcy}) rotate(${headTiltDeg})`}>
          <circle cx={-168} cy={-48} r={54} fill={CHILLI_V4_PALETTE.hairDeep} />
          <circle cx={168} cy={-42} r={52} fill={CHILLI_V4_PALETTE.hairDeep} />

          {/* Rounded Child Ears */}
          <g transform="translate(-174, 18)">
            <ellipse cx={0} cy={0} rx={26} ry={38} fill={CHILLI_V4_PALETTE.skinMid} />
            <path d="M 6 -16 C -10 -12, -10 14, 6 18" fill="none" stroke={CHILLI_V4_PALETTE.skinShade} strokeWidth={4} strokeLinecap="round" />
          </g>
          <g transform="translate(174, 18)">
            <ellipse cx={0} cy={0} rx={26} ry={38} fill={CHILLI_V4_PALETTE.skinMid} />
            <path d="M -6 -16 C 10 -12, 10 14, -6 18" fill="none" stroke={CHILLI_V4_PALETTE.skinShade} strokeWidth={4} strokeLinecap="round" />
          </g>

          {/* Soft Chubby Clean-Shaven Child Face */}
          <path
            d="M 0 -174
               C 108 -174, 174 -102, 172 10
               C 170 112, 106 186, 0 188
               C -106 186, -170 112, -172 10
               C -174 -102, -108 -174, 0 -174 Z"
            fill={`url(#${uid}-skin)`}
          />

          {/* Soft rosy cheeks & freckles */}
          <ellipse cx={-102} cy={52} rx={48} ry={32} fill={`url(#${uid}-blush)`} />
          <ellipse cx={102} cy={52} rx={48} ry={32} fill={`url(#${uid}-blush)`} />
          <g fill="#ba5443" opacity={0.46}>
            <circle cx={-114} cy={42} r={2.8} />
            <circle cx={-95} cy={49} r={2.4} />
            <circle cx={-106} cy={58} r={2.2} />
            <circle cx={-82} cy={43} r={2} />
            <circle cx={114} cy={42} r={2.8} />
            <circle cx={95} cy={49} r={2.4} />
            <circle cx={106} cy={58} r={2.2} />
            <circle cx={82} cy={43} r={2} />
          </g>

          {/* Eyes + Expressive Wince Squint */}
          {[-72, 72].map((ex, idx) => {
            const isLeft = idx === 0;
            const lidClosed = eyeScaleY <= 0.2;
            const winceSquintOffset = mood === 'wince' ? (isLeft ? 10 : -10) : 0;
            return (
              <g key={`eye-${idx}`} transform={`translate(${ex}, -14)`}>
                <ellipse cx={0} cy={4} rx={36} ry={32} fill="#df7f5b" opacity={lidClosed ? 0.12 : 0.22} />
                {!lidClosed ? (
                  <g transform={`scale(1, ${eyeScaleY})`}>
                    <ellipse cx={0} cy={0} rx={32} ry={34} fill="#fffaf3" />
                    <g transform={`translate(${lookX * 11}, ${lookY * 9})`}>
                      <circle cx={0} cy={2} r={21} fill={`url(#${uid}-iris)`} />
                      <circle cx={0} cy={3} r={10.5} fill="#0e1726" />
                      <circle cx={-6.5} cy={-5.5} r={5.4} fill="#ffffff" />
                      <circle cx={5.5} cy={7.5} r={2.6} fill="#ffffff" opacity={0.85} />
                    </g>
                    <path
                      d="M -34 -6 C -18 -38, 18 -38, 34 -6"
                      fill="none"
                      stroke="#3e2030"
                      strokeWidth={5.5}
                      strokeLinecap="round"
                    />
                  </g>
                ) : (
                  <g>
                    {/* Crisp comic tight wince squeeze line + lower-cheek push crease */}
                    <path
                      d={
                        mood === 'wince'
                          ? isLeft
                            ? 'M -32 -12 L 10 2 L -28 16'
                            : 'M 32 -12 L -10 2 L 28 16'
                          : 'M -30 0 Q 0 12, 30 0'
                      }
                      fill="none"
                      stroke="#381d2b"
                      strokeWidth={7.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {mood === 'wince' && (
                      <path
                        d={isLeft ? 'M -30 22 Q -6 15, 14 22' : 'M -14 22 Q 6 15, 30 22'}
                        fill="none"
                        stroke="#c45c44"
                        strokeOpacity={0.55}
                        strokeWidth={3.5}
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                )}
                <path
                  d="M -32 -60 Q 0 -78, 32 -60"
                  transform={`translate(0, ${-browMood * 14}) rotate(${winceSquintOffset + (isLeft ? -browMood * 8 : browMood * 8)})`}
                  fill="none"
                  stroke={CHILLI_V4_PALETTE.hairMid}
                  strokeWidth={8.5}
                  strokeLinecap="round"
                />
              </g>
            );
          })}

          {/* Child button nose */}
          <path d="M -12 36 C -10 50, 10 50, 12 36" fill="none" stroke="#c45c44" strokeWidth={4.5} strokeLinecap="round" />
          <ellipse cx={-3} cy={28} rx={7} ry={4} fill="#ffefc9" opacity={0.55} />

          {/* Back Mouth Cavity (behind incoming chilli tip) */}
          <g transform={`translate(${MOUTH_LOCAL[0]}, ${MOUTH_LOCAL[1]})`}>
            {mood === 'wince' ? (
              <g>
                <path
                  d="M -42 2 C -26 -20, 26 -20, 42 2 C 34 26, -34 26, -42 2 Z"
                  fill={CHILLI_V4_PALETTE.mouthInterior}
                />
                <ellipse cx={0} cy={14} rx={24} ry={10} fill={CHILLI_V4_PALETTE.tongue} />
                <path d="M -26 -6 Q 0 -10, 26 -6 L 22 0 Q 0 -3, -22 0 Z" fill="#fff9ef" />
              </g>
            ) : mood === 'aha' ? (
              <g>
                <path
                  d="M -54 -6 Q 0 6, 54 -6 C 46 34, -46 34, -54 -6 Z"
                  fill={CHILLI_V4_PALETTE.mouthInterior}
                />
                <path d="M -44 -5 Q 0 3, 44 -5 L 38 7 Q 0 12, -38 7 Z" fill="#fffaf0" />
                <ellipse cx={0} cy={19} rx={26} ry={9} fill={CHILLI_V4_PALETTE.tongue} />
              </g>
            ) : (
              <g>
                <path
                  d={`M -42 -4
                      C -22 ${-14 - openMouthAmt * 10}, 22 ${-14 - openMouthAmt * 10}, 42 -4
                      C 34 ${10 + openMouthAmt * 34}, -34 ${10 + openMouthAmt * 34}, -42 -4 Z`}
                  fill={CHILLI_V4_PALETTE.mouthInterior}
                />
                <ellipse cx={0} cy={6 + openMouthAmt * 16} rx={25} ry={8 + openMouthAmt * 4} fill={CHILLI_V4_PALETTE.tongue} />
                <path
                  d={`M -26 ${6 + openMouthAmt * 22} Q 0 ${11 + openMouthAmt * 24}, 26 ${6 + openMouthAmt * 22} L 22 ${2 + openMouthAmt * 18} Q 0 ${5 + openMouthAmt * 19}, -22 ${2 + openMouthAmt * 18} Z`}
                  fill="#f7eedf"
                  opacity={openMouthAmt > 0.25 ? 0.92 : 0}
                />
              </g>
            )}
          </g>

          {/* Unified Organic 6-Curl Dark Plum Hair Crown (zero forehead bar seam) */}
          <g fill={`url(#${uid}-hair)`}>
            <circle cx={-136} cy={-122} r={54} />
            <circle cx={-74} cy={-160} r={60} />
            <circle cx={4} cy={-174} r={64} />
            <circle cx={88} cy={-156} r={58} />
            <circle cx={144} cy={-114} r={50} />
            <circle cx={-28} cy={-138} r={42} />
            <circle cx={38} cy={-136} r={40} />
          </g>
          <path
            d="M -98 -182 C -50 -212, 16 -212, 54 -192"
            fill="none"
            stroke="#9a5b73"
            strokeOpacity={0.58}
            strokeWidth={7}
            strokeLinecap="round"
          />
        </g>

        {/* ==================== LAYER 2: RIGHT ARM IK (Tapered Ribbon Paths, Zero Joint Rings) ==================== */}
        <g id="RightArmChain">
          {/* Continuous skin upper arm -> elbow -> forearm */}
          <path d={buildLimbPolygon(rightIK.shoulder, rightIK.elbow, 29, 27)} fill={`url(#${uid}-arm-skin)`} />
          <path d={buildLimbPolygon(rightIK.elbow, rightIK.wrist, 27, 23)} fill={`url(#${uid}-arm-skin)`} />
          {/* Tapered knit sleeve from shoulder to mid-upper-arm */}
          <path d={buildLimbPolygon(rightIK.shoulder, rCuffPos, 46, 39)} fill={`url(#${uid}-sleeve-shade)`} />
          <path
            d={buildCuffRim(rightIK.shoulder, rCuffPos, 39)}
            fill="none"
            stroke={CHILLI_V4_PALETTE.shirtCollar}
            strokeOpacity={0.42}
            strokeWidth={4.5}
            strokeLinecap="round"
          />

          {/* Articulated Right Hand + Locked Chilli */}
          <g transform={`translate(${rightIK.wrist[0]}, ${rightIK.wrist[1]}) rotate(${handTiltDeg})`}>
            <ellipse cx={16} cy={-22} rx={17} ry={10} transform="rotate(-12 16 -22)" fill="#d6784c" />
            <ellipse cx={24} cy={12} rx={16} ry={11} transform="rotate(14 24 12)" fill="#d6784c" />

            {showChilli && (
              <g
                transform={`translate(${wristToGripLocal[0] - CHILLI_GRIP_LOCAL[0] * CHILLI_SCALE}, ${
                  wristToGripLocal[1] - CHILLI_GRIP_LOCAL[1] * CHILLI_SCALE
                })`}
              >
                <ChilliSpriteV4
                  scale={CHILLI_SCALE}
                  biteSquish={biteSquish}
                  cutReveal={cutReveal}
                  frostStrength={1 - bring * 0.4}
                  beadDetached={true}
                />
              </g>
            )}

            <path
              d="M -26 -22 C -8 -30, 22 -24, 30 -8 C 36 8, 18 28, -4 26 C -22 24, -36 4, -26 -22 Z"
              fill={`url(#${uid}-arm-skin)`}
            />
            <path
              d="M -6 -22 C 14 -26, 36 -18, 42 -6 C 46 2, 32 10, 18 4 C 8 0, -4 -10, -6 -22 Z"
              fill={CHILLI_V4_PALETTE.skinLight}
              stroke="#bd5b3d"
              strokeOpacity={0.35}
              strokeWidth={1.5}
            />
          </g>
        </g>

        {/* ==================== LAYER 3: FRONT UPPER TEETH OCCLUSION & UPPER LIP ==================== */}
        {(mood === 'bite' || mood === 'curious' || mood === 'neutral') && (
          <g transform={`translate(${hcx}, ${hcy}) rotate(${headTiltDeg})`}>
            <g transform={`translate(${MOUTH_LOCAL[0]}, ${MOUTH_LOCAL[1]})`}>
              <path
                d={`M -34 ${-9 - openMouthAmt * 4}
                    Q 0 ${-13 - openMouthAmt * 5}, 34 ${-9 - openMouthAmt * 4}
                    L 30 ${1 - openMouthAmt * 2}
                    Q 0 ${4 - openMouthAmt * 2}, -30 ${1 - openMouthAmt * 2} Z`}
                fill="#fffaf0"
                stroke="#e7d9c3"
                strokeWidth={1}
              />
              <path
                d={`M -44 ${-4 - openMouthAmt * 4}
                    C -24 ${-16 - openMouthAmt * 6}, 24 ${-16 - openMouthAmt * 6}, 44 ${-4 - openMouthAmt * 4}`}
                fill="none"
                stroke="#cc5b47"
                strokeWidth={5.5}
                strokeLinecap="round"
              />
            </g>
          </g>
        )}

        {/* ==================== LAYER 4: LEFT ARM IK (CONNECTED SLEEVE + FANNING PALM) ==================== */}
        <g id="LeftArmChain">
          <path d={buildLimbPolygon(leftIK.shoulder, leftIK.elbow, 29, 27)} fill={`url(#${uid}-arm-skin)`} />
          <path d={buildLimbPolygon(leftIK.elbow, leftIK.wrist, 27, 23)} fill={`url(#${uid}-arm-skin)`} />
          <path d={buildLimbPolygon(leftIK.shoulder, lCuffPos, 46, 39)} fill={`url(#${uid}-sleeve-shade)`} />
          <path
            d={buildCuffRim(leftIK.shoulder, lCuffPos, 39)}
            fill="none"
            stroke={CHILLI_V4_PALETTE.shirtCollar}
            strokeOpacity={0.42}
            strokeWidth={4.5}
            strokeLinecap="round"
          />

          {fr > 0.08 ? (
            <g
              transform={`translate(${leftIK.wrist[0]}, ${leftIK.wrist[1]}) rotate(${lerp(20, -28 + fanWave * 16, fr)})`}
            >
              <ellipse cx={0} cy={-16} rx={24} ry={28} fill={`url(#${uid}-arm-skin)`} />
              <path d="M -18 -4 C -36 -16, -42 -30, -30 -36 C -20 -38, -12 -22, -6 -12 Z" fill={CHILLI_V4_PALETTE.skinLight} />
              <path d="M -16 -36 C -22 -64, -14 -72, -6 -66 C -1 -60, -2 -36, -6 -28 Z" fill={CHILLI_V4_PALETTE.skinLight} />
              <path d="M -4 -38 C -4 -72, 6 -78, 12 -70 C 16 -62, 10 -36, 4 -28 Z" fill={CHILLI_V4_PALETTE.skinLight} />
              <path d="M 8 -34 C 14 -66, 24 -70, 28 -60 C 30 -52, 18 -30, 14 -24 Z" fill={CHILLI_V4_PALETTE.skinMid} />
              <path d="M 16 -24 C 26 -50, 34 -52, 36 -44 C 38 -36, 24 -18, 18 -14 Z" fill={CHILLI_V4_PALETTE.skinMid} />
            </g>
          ) : (
            /* Natural relaxed resting left hand silhouette so forearm never looks unfinished */
            <g transform={`translate(${leftIK.wrist[0]}, ${leftIK.wrist[1]}) rotate(${leftIK.foreAngleDeg + 90})`}>
              <path
                d="M -22 -4 C -26 18, -16 36, 2 34 C 18 32, 26 14, 22 -6 C 18 -18, -16 -18, -22 -4 Z"
                fill={`url(#${uid}-arm-skin)`}
              />
              <path
                d="M -18 -2 C -28 10, -24 24, -12 24 C -4 24, -4 10, -8 0 Z"
                fill={CHILLI_V4_PALETTE.skinLight}
                stroke="#bd5b3d"
                strokeOpacity={0.3}
                strokeWidth={1.5}
              />
              <path
                d="M -4 26 Q 4 16, 14 24"
                fill="none"
                stroke="#ba5a3c"
                strokeOpacity={0.35}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </g>
          )}
        </g>

        {/* ==================== LAYER 5: SOFT WARM EXHALE PLUME ==================== */}
        {exhaleStrength > 0.03 && (
          <g
            transform={`translate(${mouthWorldX + 42}, ${mouthWorldY + 12})`}
            opacity={0.34 * clamp01(exhaleStrength)}
            filter={`url(#${uid}-softblur)`}
          >
            <ellipse cx={26} cy={4} rx={32} ry={16} fill="#ffe4cc" />
            <ellipse cx={64} cy={-4} rx={22} ry={12} fill="#ffb894" opacity={0.65} />
          </g>
        )}
      </g>
    </svg>
  );
};
