import React from "react";
import { interpolate } from "remotion";
import { Kitchen, Stage } from "../../../components/Illustration";
import { move, settle } from "../../../components/filmMotion";

const N = (n: number) => Array.from({ length: n }, (_, i) => i);
const { sin } = Math;

export interface ChilliPropProps {
  /** 0 = intact chilli, 1 = bitten cross-section revealing pale pith & seeds */
  bitten?: number;
  /** Subtle wetness / condensation droplets visibility 0..1 */
  wetness?: number;
  /** 0..1 compression squeeze on tip during bite contact */
  tipSquish?: number;
}

/**
 * Reusable dimensional vector red chilli anchored on 017-bread-rising & 019-v2 DNA:
 * undulating lobe folds, jewel-toned radial red shading, cool cyan ice bounce rim,
 * crisp curling specular highlight, green calyx crown, refracting water droplets,
 * and clean bitten cross-section with pith and golden seeds.
 */
export const ChilliProp: React.FC<ChilliPropProps> = ({
  bitten = 0,
  wetness = 1,
  tipSquish = 0,
}) => {
  const isBitten = bitten > 0.5;
  const squishY = 1 - 0.14 * tipSquish;
  const squishX = 1 + 0.06 * tipSquish;

  return (
    <g transform={`scale(${squishX} ${squishY})`}>
      <defs>
        <radialGradient id="v3ChilliFill" cx="0.28" cy="0.26" r="0.82">
          <stop offset="0%" stopColor="#ffbc69" />
          <stop offset="22%" stopColor="#f3441e" />
          <stop offset="62%" stopColor="#b10a1f" />
          <stop offset="92%" stopColor="#580d19" />
          <stop offset="100%" stopColor="#350914" />
        </radialGradient>
        <linearGradient id="v3ChilliCrease" x1="0.1" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#ffd199" stopOpacity="0.24" />
          <stop offset="50%" stopColor="#720c18" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#320814" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="v3StemGrad" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#b7da6b" />
          <stop offset="52%" stopColor="#659039" />
          <stop offset="100%" stopColor="#264319" />
        </linearGradient>
        <radialGradient id="v3WetDrop" cx="0.35" cy="0.26" r="0.72">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="32%" stopColor="#97f6ff" />
          <stop offset="72%" stopColor="#32abc9" />
          <stop offset="100%" stopColor="#165785" />
        </radialGradient>
      </defs>

      {isBitten ? (
        <path
          d="M-218 -64C-172 -136 -66 -136 32 -86C116 -44 172 -54 214 -72L204 -10C148 64 46 112 -74 106C-176 100 -254 22 -218 -64Z"
          fill="url(#v3ChilliFill)"
          stroke="#8d1621"
          strokeWidth="7"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M-218 -64C-174 -138 -62 -138 36 -84C132 -30 228 -44 334 -124C306 8 178 118 -74 106C-176 100 -254 22 -218 -64Z"
          fill="url(#v3ChilliFill)"
          stroke="#8d1621"
          strokeWidth="7"
          strokeLinejoin="round"
        />
      )}

      {/* Organic fruit lobe fold */}
      <path
        d="M-192 -12C-106 -52 26 -14 148 -20C205 -23 254 -48 288 -82C222 -14 112 28 -44 38C-134 44 -184 18 -192 -12Z"
        fill="url(#v3ChilliCrease)"
      />

      {/* Cool ice reflection bounce rim along underside */}
      <path
        d="M-168 48Q-10 108 186 18"
        fill="none"
        stroke="#9ef5ff"
        strokeWidth="6"
        strokeLinecap="round"
        opacity={0.34 * wetness}
      />

      {/* Glossy Bread-style curved specular highlight */}
      <path
        d="M-148 -78Q-32 -82 114 -30"
        fill="none"
        stroke="#ffbfa0"
        strokeWidth="22"
        strokeLinecap="round"
        opacity="0.34"
      />
      <path
        d="M-140 -78Q-38 -82 88 -38"
        fill="none"
        stroke="#fff6e6"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.92"
      />
      {!isBitten && (
        <path
          d="M196 -50Q254 -62 292 -92"
          fill="none"
          stroke="#ffd4b5"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.62"
        />
      )}

      {/* Clean bitten pith and seeds cross-section */}
      {isBitten && (
        <g transform="translate(208 -41) rotate(-8)">
          <ellipse cx="0" cy="0" rx="19" ry="32" fill="#fff2ce" stroke="#d43f26" strokeWidth="5" />
          <ellipse cx="-2" cy="0" rx="10" ry="19" fill="#ffc46b" />
          <circle cx="-1" cy="-10" r="3.8" fill="#fffbe6" />
          <circle cx="4" cy="7" r="3.8" fill="#fffbe6" />
          <circle cx="-4" cy="9" r="3" fill="#ffe79e" />
        </g>
      )}

      {/* Green Calyx Crown & Stem */}
      <path
        d="M-228 -58Q-214 -168 -368 -196L-362 -228Q-196 -208 -196 -74L-114 -50L-196 -34L-218 46L-268 -24Z"
        fill="url(#v3StemGrad)"
        stroke="#2f5620"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M-352 -208Q-244 -194 -208 -86"
        fill="none"
        stroke="#dff6a3"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Refracting condensation beads */}
      {wetness > 0.05 &&
        [
          { x: -116, y: -16, r: 9.5 },
          { x: -24, y: 26, r: 11.5 },
          { x: 64, y: -8, r: 8.5 },
          { x: 146, y: 6, r: 9.5 },
          { x: -144, y: 24, r: 7.5 },
        ].map((d, i) => (
          <g key={i} transform={`translate(${d.x} ${d.y})`} opacity={wetness}>
            <ellipse cx="2" cy="4" rx={d.r * 0.92} ry={d.r * 0.72} fill="#460d14" opacity="0.52" />
            <ellipse
              cx="0"
              cy="0"
              rx={d.r}
              ry={d.r * 0.88}
              fill="url(#v3WetDrop)"
              stroke="#c9fbff"
              strokeWidth="2"
            />
            <circle cx={-d.r * 0.34} cy={-d.r * 0.32} r={d.r * 0.3} fill="#ffffff" />
          </g>
        ))}
    </g>
  );
};

export interface FrostedIcePlateProps {
  x?: number;
  y?: number;
  scale?: number;
  frame?: number;
}

/**
 * Reusable frosted stoneware saucer with 3 faceted translucent ice cubes resting on the oak counter.
 */
export const FrostedIcePlate: React.FC<FrostedIcePlateProps> = ({
  x = 540,
  y = 1085,
  scale = 1,
  frame = 0,
}) => {
  const mistPulse = 0.2 + 0.05 * sin(frame * 0.08);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="v3IceTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#9af5ff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#3494b6" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="v3IceSideA" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#bffbff" stopOpacity="0.84" />
          <stop offset="100%" stopColor="#21688b" stopOpacity="0.86" />
        </linearGradient>
        <linearGradient id="v3IceSideB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#67cfe3" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#133d58" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="v3PlateRim" cx="0.33" cy="0.26" r="0.72">
          <stop offset="0%" stopColor="#fff9eb" />
          <stop offset="48%" stopColor="#b2d3d8" />
          <stop offset="86%" stopColor="#427280" />
          <stop offset="100%" stopColor="#193444" />
        </radialGradient>
        <radialGradient id="v3PlateWell" cx="0.38" cy="0.35" r="0.68">
          <stop offset="0%" stopColor="#e5f4f6" />
          <stop offset="60%" stopColor="#85b0b9" />
          <stop offset="100%" stopColor="#2b505d" />
        </radialGradient>
      </defs>

      {/* Contact shadow on oak wood counter */}
      <ellipse cx="14" cy="48" rx="342" ry="62" fill="#18121f" opacity="0.68" />
      <ellipse cx="4" cy="36" rx="284" ry="46" fill="#0d0b16" opacity="0.58" />

      {/* Plate pedestal & rim */}
      <ellipse cx="0" cy="34" rx="268" ry="52" fill="#1e3c4c" stroke="#75b1bd" strokeWidth="4" />
      <ellipse cx="0" cy="14" rx="324" ry="74" fill="url(#v3PlateRim)" stroke="#fff3d8" strokeWidth="5" />
      <ellipse cx="0" cy="10" rx="246" ry="49" fill="url(#v3PlateWell)" stroke="#487c8a" strokeWidth="3" />
      <path
        d="M-268 -6C-194 -48 -58 -58 92 -42"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.68"
      />
      <ellipse cx="-16" cy="4" rx="198" ry="30" fill="#a2f4ff" opacity={mistPulse} />

      {/* 3 Faceted Ice Cubes */}
      {[
        { tx: -172, ty: -48, rot: -13, sc: 1 },
        { tx: -18, ty: -64, rot: 9, sc: 0.85 },
        { tx: 86, ty: -34, rot: 17, sc: 0.95 },
      ].map((c, idx) => (
        <g key={idx} transform={`translate(${c.tx} ${c.ty}) rotate(${c.rot}) scale(${c.sc})`}>
          <ellipse cx="56" cy="98" rx="64" ry="18" fill="#133d58" opacity="0.45" />
          <path
            d="M14 20Q42 6 72 4L118 26Q96 42 62 46Z"
            fill="url(#v3IceTop)"
            stroke="#e8ffff"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M14 20L62 46Q64 70 58 92Q32 82 10 66Q8 42 14 20Z"
            fill="url(#v3IceSideA)"
            stroke="#c6fbff"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M62 46Q96 42 118 26Q118 52 112 76Q84 90 58 92Q64 70 62 46Z"
            fill="url(#v3IceSideB)"
            stroke="#8ee8f6"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M28 24Q54 14 82 16 M62 48L59 84"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
          <path
            d="M24 44L46 66L36 74"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.48"
          />
        </g>
      ))}
    </g>
  );
};

export interface ChilledChilliHeroProps {
  /** Local frame inside opening scene (0..104) */
  t: number;
}

/**
 * Scene 1: Cold red chilli rests on faceted ice in the sunlit 017-style kitchen.
 * A condensation droplet slides and falls onto the stoneware saucer; an articulated young
 * hand reaches in, pinches the stem cleanly, and lifts the chilled pepper into hero focus.
 */
export const ChilledChilliHero: React.FC<ChilledChilliHeroProps> = ({ t }) => {
  const dropSlide = move(t, 4, 42);
  const dropFall = move(t, 42, 64);
  const splash = move(t, 62, 82);

  const handReach = move(t, 30, 62);
  const pinchClose = move(t, 56, 68);
  const liftUp = move(t, 64, 102);
  const liftSettle = settle(Math.max(0, t - 64), 30);

  const zoom = 1 + 0.075 * move(t, 56, 104);
  const chilliX = 605 - 12 * liftUp;
  const chilliY = 980 - 205 * liftUp - 16 * Math.sin(liftSettle * Math.PI * 0.5) * (1 - liftUp);
  const chilliRot = -7 - 15 * liftUp + 2.5 * Math.sin(t * 0.07) * liftUp;

  const handOffsetX = interpolate(handReach, [0, 1], [-480, 12]);
  const handOffsetY = interpolate(handReach, [0, 1], [-220, 6]);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Stage />
      <defs>
        <radialGradient id="v3HeroHandSkin" cx="0.32" cy="0.24" r="0.84">
          <stop offset="0%" stopColor="#ffe2af" />
          <stop offset="48%" stopColor="#f6a167" />
          <stop offset="88%" stopColor="#bb4c3e" />
          <stop offset="100%" stopColor="#7a2c2b" />
        </radialGradient>
        <radialGradient id="v3HeroDrop" cx="0.35" cy="0.26" r="0.72">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="32%" stopColor="#97f6ff" />
          <stop offset="72%" stopColor="#32abc9" />
          <stop offset="100%" stopColor="#165785" />
        </radialGradient>
        <linearGradient id="v3TopShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081622" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#081622" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g transform={`translate(520 920) scale(${zoom}) translate(-520 -920)`}>
        <Kitchen f={t} />
        <FrostedIcePlate x={540} y={1085} frame={t} />

        {/* Subtle chilled mist curls rising gently off ice */}
        {N(4).map((i) => {
          const drift = ((t + i * 24) % 96) / 96;
          return (
            <path
              key={i}
              d={`M${380 + i * 102} ${1020 - drift * 110}q${18 * sin(i + t * 0.08)} -24 0 -48`}
              fill="none"
              stroke="#c9fbff"
              strokeWidth="6"
              strokeLinecap="round"
              opacity={0.28 * Math.sin(drift * Math.PI)}
            />
          );
        })}

        {/* Contact shadow under chilli that softens as lifted */}
        <ellipse
          cx="555"
          cy="1076"
          rx={interpolate(liftUp, [0, 1], [230, 130])}
          ry={interpolate(liftUp, [0, 1], [32, 16])}
          fill="#081526"
          opacity={interpolate(liftUp, [0, 1], [0.5, 0.18])}
        />

        {/* Condensation Splash Ring on Ice/Plate when droplet lands */}
        {splash > 0.02 && splash < 0.98 && (
          <ellipse
            cx="504"
            cy="1084"
            rx={14 + 48 * splash}
            ry={5 + 14 * splash}
            fill="none"
            stroke="#c9fbff"
            strokeWidth="4"
            opacity={(1 - splash) * 0.78}
          />
        )}

        {/* Hero Chilli + Attached Hand Pinching Stem */}
        <g transform={`translate(${chilliX} ${chilliY}) rotate(${chilliRot}) scale(1.06)`}>
          {/* Back thumb behind stem */}
          <g transform={`translate(${-340 + handOffsetX} ${-195 + handOffsetY})`} opacity={move(t, 28, 38)}>
            <path
              d="M-150 -8C-105 18 -54 36 -14 38C18 40 24 18 4 4C-28 -18 -72 -40 -124 -58Z"
              fill="url(#v3HeroHandSkin)"
              stroke="#853343"
              strokeWidth="5.5"
              transform={`translate(0 ${-16 * pinchClose})`}
            />
          </g>

          <ChilliProp bitten={0} wetness={1} />

          {/* Sliding & Detaching Hero Condensation Droplet */}
          <g
            transform={`translate(${-48 - 10 * dropSlide} ${4 + 44 * dropSlide + 135 * dropFall}) scale(${
              1 - 0.35 * dropFall
            } ${1 + 0.45 * dropFall})`}
            opacity={1 - move(t, 58, 65)}
          >
            <ellipse cx="2" cy="9" rx="13" ry="17" fill="#3a0910" opacity="0.45" />
            <path
              d="M0 -19C10 -5 14 4 14 12C14 20 8 26 0 26C-8 26 -14 20 -14 12C-14 4 -10 -5 0 -19Z"
              fill="url(#v3HeroDrop)"
              stroke="#d4fcff"
              strokeWidth="2.5"
            />
            <ellipse cx="-4" cy="4" rx="4" ry="6" transform="rotate(-14 -4 4)" fill="#ffffff" />
          </g>

          {/* Edge-Anchored Forearm + Fore-Index Finger Pinching Stem Top */}
          <g transform={`translate(${-340 + handOffsetX} ${-195 + handOffsetY})`} opacity={move(t, 28, 38)}>
            <path
              d="M-720 -310L-205 -142Q-136 -112 -90 -58L-126 18Q-196 12 -284 -24L-740 -175Z"
              fill="url(#v3HeroHandSkin)"
              stroke="#853343"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path
              d="M-204 -124C-126 -136 -50 -104 0 -52C20 -30 8 -4 -20 -4C-64 -4 -122 -34 -172 -74Z"
              fill="url(#v3HeroHandSkin)"
              stroke="#853343"
              strokeWidth="6"
              transform={`translate(0 ${14 * pinchClose})`}
            />
            <ellipse
              cx="-9"
              cy={-31 + 14 * pinchClose}
              rx="14"
              ry="9"
              transform={`rotate(24 -9 ${-31 + 14 * pinchClose})`}
              fill="#ffe4c8"
              opacity="0.88"
            />
          </g>
        </g>
      </g>

      {/* Calm top gradient keeping UnknownEnergy wordmark legible */}
      <rect width="1080" height="390" fill="url(#v3TopShade)" />
    </svg>
  );
};
