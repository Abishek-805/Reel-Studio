import React from "react";
import { interpolate } from "remotion";

export interface ChilledChilliRigProps {
  /** Frame counter */
  frame: number;
  /** Vertical lift progress 0 (resting on frosted saucer) -> 1 (lifted into macro focus) */
  liftProgress?: number;
  /** Condensation bead slide progress 0..1 */
  dropletSlide?: number;
  /** Pinching fingertips visibility 0..1 */
  handVisible?: number;
  /** Show a visible bite cut from the tip */
  bitten?: boolean;
  /** Overall wrapper scale */
  scale?: number;
}

/**
 * Dimensional lineless multi-layer red chilli pepper resting above / lifted off
 * a frosted ceramic dish with sculpted faceted ice cubes, refracting water droplets,
 * and an edge-anchored anatomical pinching hand matching warm upper-left lighting.
 */
export const ChilledChilliRig: React.FC<ChilledChilliRigProps> = ({
  frame,
  liftProgress = 0,
  dropletSlide = 0.25,
  handVisible = 1,
  bitten = false,
  scale = 1,
}) => {
  const liftY = interpolate(liftProgress, [0, 1], [0, -155]);
  const liftTilt = interpolate(liftProgress, [0, 1], [-8, -21]);
  const beadY = interpolate(dropletSlide, [0, 1], [0, 72]);
  const beadStretch = 1 + 0.22 * Math.sin(dropletSlide * Math.PI);
  const ambientDrift = Math.sin(frame * 0.06) * 2.2;

  return (
    <svg
      width="980"
      height="920"
      viewBox="0 0 980 920"
      style={{ overflow: "visible", transform: `scale(${scale})` }}
    >
      <defs>
        {/* Frosted matte-glazed stoneware plate */}
        <radialGradient id="saucerGrad" cx="36%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#d9e4e8" />
          <stop offset="52%" stopColor="#8da3ab" />
          <stop offset="88%" stopColor="#354d56" />
          <stop offset="100%" stopColor="#1b2b32" />
        </radialGradient>
        <radialGradient id="saucerRim" cx="32%" cy="26%" r="68%">
          <stop offset="0%" stopColor="#f2f8fa" />
          <stop offset="58%" stopColor="#a3b9c0" />
          <stop offset="100%" stopColor="#324852" />
        </radialGradient>

        {/* Translucent ice crystal gradients */}
        <linearGradient id="iceTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f3fdff" stopOpacity="0.94" />
          <stop offset="48%" stopColor="#a8e2ee" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#3b7283" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="iceLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c5edf5" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#265464" stopOpacity="0.86" />
        </linearGradient>
        <linearGradient id="iceRight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6eb4c4" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#173845" stopOpacity="0.90" />
        </linearGradient>

        {/* Lineless sculpted crimson pepper with subsurface warm upper-left illumination */}
        <linearGradient id="chilliBodyGrad" x1="16%" y1="12%" x2="80%" y2="88%">
          <stop offset="0%" stopColor="#ff8866" />
          <stop offset="22%" stopColor="#f35b42" />
          <stop offset="55%" stopColor="#c42d30" />
          <stop offset="84%" stopColor="#75121b" />
          <stop offset="100%" stopColor="#330b15" />
        </linearGradient>
        <linearGradient id="chilliLobeFold" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#ff9b7d" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#6b0f17" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#2a0a12" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="chilliBellyBounce" cx="58%" cy="78%" r="55%">
          <stop offset="0%" stopColor="#72d3dc" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#142027" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="calyxGrad" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#abd06d" />
          <stop offset="55%" stopColor="#588035" />
          <stop offset="100%" stopColor="#213817" />
        </linearGradient>
        <linearGradient id="handSkinFront" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#f8d8b7" />
          <stop offset="48%" stopColor="#dfa47c" />
          <stop offset="88%" stopColor="#8e5143" />
          <stop offset="100%" stopColor="#543030" />
        </linearGradient>
        <linearGradient id="handSkinBack" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d49571" />
          <stop offset="65%" stopColor="#854a3e" />
          <stop offset="100%" stopColor="#46262a" />
        </linearGradient>
        <radialGradient id="waterBead" cx="35%" cy="26%" r="72%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="32%" stopColor="#dcf7fc" stopOpacity="0.74" />
          <stop offset="76%" stopColor="#58a5b6" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#142027" stopOpacity="0.78" />
        </radialGradient>
        <filter id="softShadowBlur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="tightHighlight" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4.5" />
        </filter>
      </defs>

      {/* Ceramic Dish Base & Grounded Countertop Contact Shadow */}
      <g transform="translate(500 690)">
        {/* Soft ambient cast shadow + deep contact line */}
        <ellipse cx="22" cy="70" rx="310" ry="64" fill="#060d11" opacity="0.82" filter="url(#softShadowBlur)" />
        <ellipse cx="4" cy="48" rx="255" ry="44" fill="#050a0e" opacity="0.75" filter="url(#tightHighlight)" />

        {/* Ceramic plate foot & upper bevel */}
        <ellipse cx="0" cy="42" rx="252" ry="52" fill="#2c414a" />
        <ellipse cx="0" cy="24" rx="292" ry="68" fill="url(#saucerRim)" />
        <ellipse cx="0" cy="20" rx="224" ry="46" fill="url(#saucerGrad)" />
        {/* Warm specular arc along upper-left ceramic rim */}
        <path
          d="M-246 4 C-190 -32 -70 -44 62 -36"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.48"
          fill="none"
        />

        {/* Chilled condensation halo on plate surface */}
        <ellipse cx="-18" cy="18" rx="190" ry="30" fill="#a7e6f2" opacity="0.18" filter="url(#softShadowBlur)" />

        {/* Faceted Ice Cube 1 (left) */}
        <g transform="translate(-156 -32) rotate(-14)">
          <ellipse cx="48" cy="96" rx="56" ry="16" fill="#0d1e26" opacity="0.52" filter="url(#tightHighlight)" />
          <path d="M12 18 L66 4 L108 26 L56 44 Z" fill="url(#iceTop)" />
          <path d="M12 18 L56 44 L54 90 L10 64 Z" fill="url(#iceLeft)" />
          <path d="M56 44 L108 26 L104 72 L54 90 Z" fill="url(#iceRight)" />
          {/* Internal crystal refraction planes */}
          <path d="M30 46 L52 38 L50 74 L26 62 Z" fill="#ffffff" opacity="0.22" />
          <path d="M16 20 L66 6 L104 26 M56 44 L12 18 M56 44 L54 88" stroke="#f0fcff" strokeWidth="2.2" opacity="0.72" fill="none" />
        </g>

        {/* Faceted Ice Cube 2 (center-back) */}
        <g transform="translate(-12 -46) rotate(8) scale(0.84)">
          <ellipse cx="46" cy="92" rx="52" ry="15" fill="#0d1e26" opacity="0.44" filter="url(#tightHighlight)" />
          <path d="M12 18 L66 4 L108 26 L56 44 Z" fill="url(#iceTop)" />
          <path d="M12 18 L56 44 L54 90 L10 64 Z" fill="url(#iceLeft)" />
          <path d="M56 44 L108 26 L104 72 L54 90 Z" fill="url(#iceRight)" />
          <path d="M16 20 L66 6 L104 26" stroke="#ffffff" strokeWidth="2" opacity="0.6" fill="none" />
        </g>

        {/* Faceted Ice Cube 3 (right foreground) */}
        <g transform="translate(86 -16) rotate(17)">
          <ellipse cx="42" cy="84" rx="50" ry="15" fill="#0d1e26" opacity="0.5" filter="url(#tightHighlight)" />
          <path d="M8 14 L56 2 L94 22 L46 36 Z" fill="url(#iceTop)" />
          <path d="M8 14 L46 36 L44 76 L6 54 Z" fill="url(#iceLeft)" />
          <path d="M46 36 L94 22 L90 62 L44 76 Z" fill="url(#iceRight)" />
          <path d="M12 16 L56 4 L90 22 M46 36 L44 74" stroke="#e9fbff" strokeWidth="2" opacity="0.68" fill="none" />
        </g>
      </g>

      {/* Contact shadow under chilli that softens cleanly as chilli lifts */}
      <ellipse
        cx="512"
        cy="696"
        rx={interpolate(liftProgress, [0, 1], [190, 118])}
        ry={interpolate(liftProgress, [0, 1], [32, 18])}
        fill="#061015"
        opacity={interpolate(liftProgress, [0, 1], [0.68, 0.28])}
        filter="url(#softShadowBlur)"
      />

      {/* Lifted / Resting Hero Chilled Red Chilli */}
      <g transform={`translate(495 ${505 + liftY + ambientDrift}) rotate(${liftTilt})`}>
        {/* Main lineless sculpted glossy chilli silhouette */}
        {bitten ? (
          <path
            d="M-195 -48 C-168 -118 -72 -128 24 -76 C106 -34 166 -48 214 -72 L205 -16 C168 38 78 96 -42 96 C-148 96 -225 30 -195 -48 Z"
            fill="url(#chilliBodyGrad)"
          />
        ) : (
          <path
            d="M-195 -48 C-168 -118 -72 -128 24 -76 C125 -22 212 -46 286 -116 C252 6 142 96 -42 96 C-148 96 -225 30 -195 -48 Z"
            fill="url(#chilliBodyGrad)"
          />
        )}

        {/* Organic longitudinal fruit rib shadow & upper highlight plane */}
        <path
          d="M-184 -10 C-95 -45 25 -12 135 -18 C196 -22 240 -52 272 -96 C210 -20 112 22 -30 32 C-122 38 -175 18 -184 -10 Z"
          fill="url(#chilliLobeFold)"
        />

        {/* Cool kitchen counter & ice bounce light on lower crimson belly */}
        <path
          d="M-175 20 C-102 88 55 82 184 4 C82 54 -82 68 -175 20 Z"
          fill="url(#chilliBellyBounce)"
        />

        {/* Bitten open pith & pale seeds detail when eaten */}
        {bitten ? (
          <g transform="translate(208 -44) rotate(-8)">
            <ellipse cx="0" cy="0" rx="18" ry="30" fill="#fde6c4" />
            <ellipse cx="-2" cy="0" rx="9" ry="18" fill="#f5c678" />
            <circle cx="-1" cy="-8" r="3.5" fill="#fff7dc" />
            <circle cx="3" cy="6" r="3.5" fill="#fff7dc" />
          </g>
        ) : null}

        {/* Sculpted glossy upper-left window reflection rib */}
        <path
          d="M-142 -66 C-78 -98 -4 -76 62 -46 C112 -24 165 -26 205 -44"
          stroke="#ffdad0"
          strokeWidth="15"
          strokeLinecap="round"
          fill="none"
          opacity="0.46"
          filter="url(#tightHighlight)"
        />
        <path
          d="M-130 -66 C-74 -92 -10 -74 52 -46"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
        <ellipse cx="226" cy="-64" rx="16" ry="4" transform="rotate(-24 226 -64)" fill="#ffd8ca" opacity="0.65" />

        {/* Green calyx cap & curved organic stem (lineless sculpted planes) */}
        <path
          d="M-210 -52 C-240 -96 -298 -126 -356 -118 L-350 -148 C-278 -154 -214 -114 -182 -66 L-134 -68 L-168 -30 L-152 8 L-196 -14 L-224 12 Z"
          fill="url(#calyxGrad)"
        />
        <path
          d="M-338 -134 C-284 -138 -232 -108 -196 -68"
          stroke="#dff7b4"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.68"
        />

        {/* Crisp micro condensation droplets clinging to chilled skin */}
        {[
          { x: -95, y: -18, r: 9.5 },
          { x: -34, y: 28, r: 12 },
          { x: 46, y: -8, r: 8 },
          { x: 118, y: 12, r: 10 },
          { x: -128, y: 22, r: 7 },
        ].map((d, i) => (
          <g key={i} transform={`translate(${d.x} ${d.y})`}>
            <ellipse cx="2" cy="4" rx={d.r * 0.9} ry={d.r * 0.72} fill="#38060a" opacity="0.48" />
            <ellipse cx="0" cy="0" rx={d.r} ry={d.r * 0.85} fill="url(#waterBead)" />
            <circle cx={-d.r * 0.34} cy={-d.r * 0.34} r={d.r * 0.28} fill="#ffffff" />
          </g>
        ))}

        {/* Hero sliding water droplet reacting naturally to chilli lift gravity */}
        <g transform={`translate(${-56 - dropletSlide * 12} ${-4 + beadY}) scale(${1 / Math.sqrt(beadStretch)} ${beadStretch})`}>
          <ellipse cx="2" cy="8" rx="13" ry="17" fill="#2e070b" opacity="0.52" />
          <path
            d="M0 -18 C10 -6 14 4 14 11 C14 19 8 24 0 24 C-8 24 -14 19 -14 11 C-14 4 -10 -6 0 -18 Z"
            fill="url(#waterBead)"
          />
          <ellipse cx="-4" cy="4" rx="3.8" ry="6.2" transform="rotate(-14 -4 4)" fill="#ffffff" />
        </g>

        {/* Edge-Anchored Anatomical Wrist & Pinching Fingers entering cleanly from off-canvas left */}
        {handVisible > 0.02 ? (
          <g transform="translate(-310 -142)" opacity={handVisible}>
            {/* Forearm/wrist extending solidly past x < -700 (never floats mid-frame) */}
            <path
              d="M-640 -260 L-220 -128 C-164 -110 -116 -90 -82 -58 L-128 38 C-178 24 -238 4 -292 -18 L-660 -150 Z"
              fill="url(#handSkinFront)"
            />
            {/* Cool underside arm shadow */}
            <path
              d="M-650 -178 L-285 -38 C-215 -14 -165 6 -125 22 L-138 44 C-190 28 -252 6 -312 -18 L-660 -150 Z"
              fill="#3d1e24"
              opacity="0.42"
            />
            {/* Back thumb cradling underside of green stem */}
            <path
              d="M-148 -18 C-104 8 -58 28 -22 36 C8 42 22 22 4 6 C-26 -20 -72 -44 -128 -64 Z"
              fill="url(#handSkinBack)"
            />
            {/* Fore-index finger arching naturally over upper stem */}
            <path
              d="M-192 -118 C-122 -128 -54 -98 -6 -50 C14 -30 4 -6 -22 -4 C-62 -2 -116 -30 -164 -68 Z"
              fill="url(#handSkinFront)"
            />
            {/* Subtle knuckle highlight & clean fingernail plane */}
            <path
              d="M-136 -86 C-102 -88 -68 -74 -46 -54"
              stroke="#ffe2c9"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.45"
              fill="none"
            />
            <path
              d="M-12 -46 C4 -40 10 -28 3 -19 C-4 -14 -16 -18 -20 -29 Z"
              fill="#fae3cf"
              opacity="0.82"
            />
          </g>
        ) : null}
      </g>
    </svg>
  );
};
