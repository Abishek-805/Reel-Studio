import React from "react";
import { interpolateColors } from "remotion";
import { waveCycle } from "../animations/primitives";

export interface ArticulatedWoodFrogProps {
  /** Remotion frame counter */
  frame: number;
  /** Freezing progression 0 (warm alive) -> 1 (subzero extracellular frost) */
  freezeRatio?: number;
  /** Heartbeat pulse amplitude 0..1 (0 = stopped in winter freeze) */
  heartPulse?: number;
  /** Breathing throat pulse 0..1 (0 = breathing stopped) */
  breathPulse?: number;
  /** Translucent chest/liver cutaway opacity 0..1 */
  cutawayOpacity?: number;
  /** Cyan frost shell crystal buildup 0..1 */
  iceCoverage?: number;
  /** Overall SVG scale */
  scale?: number;
}

/**
 * Stylized, moderately detailed articulated Rana sylvatica (Wood Frog) rig.
 * Features the signature dark facial "robber mask" stripe across the tympanum,
 * skin tone shifting smoothly from frosted slate-blue to warm spring cinnamon,
 * breathing throat pouch, heart cutaway, and translucent extracellular frost.
 */
export const ArticulatedWoodFrog: React.FC<ArticulatedWoodFrogProps> = ({
  frame,
  freezeRatio = 0,
  heartPulse = 1,
  breathPulse = 1,
  cutawayOpacity = 0,
  iceCoverage = 0,
  scale = 1,
}) => {
  const skinTop = interpolateColors(freezeRatio, [0, 1], ["#c87941", "#6c89a6"]);
  const skinMid = interpolateColors(freezeRatio, [0, 1], ["#9a5228", "#476582"]);
  const bellyTint = interpolateColors(freezeRatio, [0, 1], ["#f5e6d3", "#cbd5e1"]);

  const beatScale =
    heartPulse > 0.01 ? 1 + 0.16 * heartPulse * Math.max(0, Math.sin(frame * 0.34)) : 1;
  const throatSwell = breathPulse > 0.01 ? 5 * breathPulse * waveCycle(frame, 36) : 0;
  const hopLift = breathPulse > 0.4 ? 4 * waveCycle(frame, 52) : 0;

  return (
    <svg
      width={680}
      height={460}
      viewBox="0 0 680 460"
      style={{
        overflow: "visible",
        transform: `scale(${scale}) translateY(${-hopLift}px)`,
        filter: "drop-shadow(0 18px 26px rgba(2, 12, 24, 0.58))",
      }}
    >
      <defs>
        <linearGradient id="frogDorsal" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={skinTop} />
          <stop offset="100%" stopColor={skinMid} />
        </linearGradient>
        <radialGradient id="heartGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={freezeRatio > 0.6 && heartPulse < 0.1 ? "#7dd3fc" : "#fb7185"} />
          <stop offset="100%" stopColor={freezeRatio > 0.6 && heartPulse < 0.1 ? "#0284c7" : "#be123c"} />
        </radialGradient>
        <linearGradient id="iceCrystalGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Back folded hind leg (far side hint) */}
      <path
        d="M 185 275 Q 112 245 106 312 Q 116 364 218 358 Z"
        fill={skinMid}
        stroke="#1e293b"
        strokeWidth={3}
      />

      {/* Main crouched frog torso */}
      <path
        d="M 148 292 C 138 228, 222 152, 342 146 C 435 142, 528 164, 560 222 C 566 250, 526 278, 456 306 C 362 342, 212 346, 148 292 Z"
        fill="url(#frogDorsal)"
        stroke="#1e293b"
        strokeWidth={3.5}
      />

      {/* Belly & throat gular pouch */}
      <path
        d={`M 426 266 Q 486 ${286 + throatSwell} 546 244 Q 504 294 422 308 Z`}
        fill={bellyTint}
        stroke="#1e293b"
        strokeWidth={2.5}
      />

      {/* Subtle dorsolateral ridge highlight (hallmark of Rana sylvatica) */}
      <path
        d="M 192 224 Q 305 168 438 184"
        fill="none"
        stroke="#fef3c7"
        strokeWidth={3.5}
        strokeOpacity={freezeRatio > 0.5 ? 0.35 : 0.62}
        strokeLinecap="round"
      />

      {/* Signature Wood Frog dark "robber mask" stripe behind eye & across tympanum */}
      <path
        d="M 444 176 L 548 206 L 522 232 L 424 214 Z"
        fill="#271c19"
        fillOpacity={0.92}
      />
      {/* Ear tympanum circle inside mask */}
      <circle cx={456} cy={204} r={17} fill="#45271e" stroke="#78350f" strokeWidth={2} />

      {/* Bulging golden-rimmed eye */}
      <g transform="translate(490, 168)">
        <ellipse cx={0} cy={0} rx={24} ry={21} fill="#ca8a04" stroke="#1e293b" strokeWidth={3} />
        <ellipse cx={2} cy={0} rx={13} ry={8} fill="#090d16" />
        <circle cx={-4} cy={-5} r={4.5} fill="#ffffff" />
      </g>

      {/* Near folded muscular hind leg */}
      <path
        d="M 222 288 C 148 242, 118 298, 134 342 C 154 374, 246 374, 304 364 C 318 360, 314 344, 286 342 C 254 340, 224 334, 260 302 Z"
        fill="url(#frogDorsal)"
        stroke="#1e293b"
        strokeWidth={3.2}
      />
      {/* Hind webbed toes */}
      <g stroke="#1e293b" strokeWidth={2.5} strokeLinecap="round" fill={skinMid}>
        <path d="M 294 358 L 348 368" />
        <path d="M 294 352 L 352 350" />
        <path d="M 288 346 L 336 334" />
      </g>

      {/* Translucent internal anatomy cutaway: Heart + Liver + Vascular lines */}
      {cutawayOpacity > 0.02 && (
        <g opacity={cutawayOpacity}>
          <ellipse
            cx={340}
            cy={224}
            rx={110}
            ry={54}
            fill="#09192b"
            fillOpacity={0.86}
            stroke="#38bdf8"
            strokeWidth={2.5}
          />
          {/* Vessels & glucose/oxygen pathways */}
          <g
            stroke={freezeRatio > 0.6 && heartPulse < 0.1 ? "#7dd3fc" : "#f43f5e"}
            strokeWidth={4}
            strokeOpacity={0.78}
            fill="none"
            strokeLinecap="round"
          >
            <path d="M 374 222 Q 416 206 444 206" />
            <path d="M 374 228 Q 410 248 434 256" />
            <path d="M 360 222 Q 300 216 250 236" />
          </g>
          {/* Liver glycogen reserve lobe */}
          <path
            d="M 270 218 Q 308 196 338 222 Q 316 252 272 244 Z"
            fill="#b45309"
            fillOpacity={0.88}
            stroke="#fbbf24"
            strokeWidth={2}
          />
          {/* Heart chamber */}
          <g transform={`translate(376, 222) scale(${beatScale})`}>
            <path
              d="M 0 -18 C 12 -30, 28 -14, 18 6 C 12 18, 0 24, 0 24 C 0 24, -12 18, -18 6 C -28 -14, -12 -30, 0 -18 Z"
              fill="url(#heartGlow)"
              stroke="#ffffff"
              strokeOpacity={0.55}
              strokeWidth={2}
            />
          </g>
        </g>
      )}

      {/* Forelimb supporting chest (outside body wall) */}
      <path
        d="M 398 264 Q 412 316 428 352 L 466 360"
        fill="none"
        stroke={skinTop}
        strokeWidth={22}
        strokeLinecap="round"
      />
      <path
        d="M 398 264 Q 412 316 428 352 L 466 360"
        fill="none"
        stroke="#1e293b"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeOpacity={0.35}
      />

      {/* Creeping translucent extracellular frost crystals on skin */}
      {iceCoverage > 0.02 && (
        <g opacity={iceCoverage * 0.85}>
          <polygon
            points="162,258 192,226 218,248 248,214 272,244 236,282 186,286"
            fill="url(#iceCrystalGrad)"
            stroke="#bae6fd"
            strokeWidth={2}
          />
          <polygon
            points="310,168 354,148 394,174 360,192 318,184"
            fill="url(#iceCrystalGrad)"
            stroke="#e0f2fe"
            strokeWidth={2}
          />
          <polygon
            points="146,320 184,296 226,334 190,356 152,344"
            fill="url(#iceCrystalGrad)"
            stroke="#bae6fd"
            strokeWidth={2}
          />
          <polygon
            points="446,278 482,254 514,272 478,296"
            fill="url(#iceCrystalGrad)"
            stroke="#e0f2fe"
            strokeWidth={2}
          />
        </g>
      )}
    </svg>
  );
};
