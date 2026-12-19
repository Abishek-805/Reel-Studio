import React from "react";
import { interpolate } from "remotion";

export interface ChilledVectorChilliProps {
  /** Frame counter for subtle alive shimmer */
  frame?: number;
  /** 0 = resting on frosted stoneware plate & ice, 1 = lifted slightly into hero focus */
  liftProgress?: number;
  /** Condensation drop slide 0..1 */
  dropletSlide?: number;
  /** Pinching warm hand visibility 0..1 */
  handVisible?: number;
  /** Render open bite cut revealing pith & seeds */
  bitten?: boolean;
}

/**
 * UnknownEnergy premium vector chilled chilli hero built directly from the channel's
 * 017-bread-rising chilli DNA (#ffac59 -> #f13a18 -> #a5081c -> #460f19) & 010-popcorn
 * stoneware/water clarity — elevated with undulating pepper lobes, translucent faceted
 * vector ice cubes, stoneware glaze rim, and edge-anchored adult hand.
 */
export const ChilledVectorChilli: React.FC<ChilledVectorChilliProps> = ({
  frame = 0,
  liftProgress = 0.52,
  dropletSlide = 0.44,
  handVisible = 1,
  bitten = false,
}) => {
  const liftY = interpolate(liftProgress, [0, 1], [0, -145]);
  const liftTilt = interpolate(liftProgress, [0, 1], [-12, -23]);
  const beadY = interpolate(dropletSlide, [0, 1], [0, 68]);
  const beadScale = 1 + 0.18 * Math.sin(dropletSlide * Math.PI);
  const floatBob = Math.sin(frame * 0.06) * 2.5;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, overflow: "visible" }}
    >
      <defs>
        {/* UnknownEnergy 017-bread red chilli gradient palette */}
        <radialGradient id="ueChilliFill" cx="0.28" cy="0.26" r="0.82">
          <stop offset="0%" stopColor="#ffbc69" />
          <stop offset="22%" stopColor="#f3441e" />
          <stop offset="62%" stopColor="#b10a1f" />
          <stop offset="92%" stopColor="#580d19" />
          <stop offset="100%" stopColor="#350914" />
        </radialGradient>
        <linearGradient id="ueChilliCrease" x1="0.1" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#ffd199" stopOpacity="0.26" />
          <stop offset="50%" stopColor="#720c18" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#320814" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ueStemGrad" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#b7da6b" />
          <stop offset="52%" stopColor="#659039" />
          <stop offset="100%" stopColor="#264319" />
        </linearGradient>

        {/* Translucent ice gradients anchored on 016-brain-freeze & 011-onion wet palette */}
        <linearGradient id="ueIceTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#9af5ff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#3494b6" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="ueIceSideA" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#bffbff" stopOpacity="0.84" />
          <stop offset="100%" stopColor="#21688b" stopOpacity="0.86" />
        </linearGradient>
        <linearGradient id="ueIceSideB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#67cfe3" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#133d58" stopOpacity="0.9" />
        </linearGradient>

        {/* Stoneware plate glaze matching teal kitchen & warm key */}
        <radialGradient id="uePlateRim" cx="0.33" cy="0.26" r="0.72">
          <stop offset="0%" stopColor="#fff9eb" />
          <stop offset="48%" stopColor="#b2d3d8" />
          <stop offset="86%" stopColor="#427280" />
          <stop offset="100%" stopColor="#193444" />
        </radialGradient>
        <radialGradient id="uePlateWell" cx="0.38" cy="0.35" r="0.68">
          <stop offset="0%" stopColor="#e5f4f6" />
          <stop offset="60%" stopColor="#85b0b9" />
          <stop offset="100%" stopColor="#2b505d" />
        </radialGradient>

        {/* Water droplet matching 011-onion wet refraction */}
        <radialGradient id="ueWetDrop" cx="0.35" cy="0.26" r="0.72">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="32%" stopColor="#97f6ff" />
          <stop offset="72%" stopColor="#32abc9" />
          <stop offset="100%" stopColor="#165785" />
        </radialGradient>

        {/* Warm UnknownEnergy adult skin (017-bread-rising Hands DNA) */}
        <radialGradient id="ueHandSkin" cx="0.32" cy="0.24" r="0.84">
          <stop offset="0%" stopColor="#ffd7a1" />
          <stop offset="48%" stopColor="#e8955e" />
          <stop offset="88%" stopColor="#a04431" />
          <stop offset="100%" stopColor="#68292d" />
        </radialGradient>
      </defs>

      {/* Frosted Ceramic Dish + Translucent Ice Cubes resting solidly on the Oak Countertop */}
      <g transform="translate(540 1078)">
        {/* Grounded deep plum-brown shadow on oak wood grain */}
        <ellipse cx="14" cy="48" rx="342" ry="62" fill="#18121f" opacity="0.68" />
        <ellipse cx="4" cy="36" rx="284" ry="46" fill="#0d0b16" opacity="0.58" />

        {/* Plate pedestal & rim */}
        <ellipse cx="0" cy="34" rx="268" ry="52" fill="#1e3c4c" stroke="#75b1bd" strokeWidth="4" />
        <ellipse
          cx="0"
          cy="14"
          rx="324"
          ry="74"
          fill="url(#uePlateRim)"
          stroke="#fff3d8"
          strokeWidth="5"
        />
        <ellipse
          cx="0"
          cy="10"
          rx="246"
          ry="49"
          fill="url(#uePlateWell)"
          stroke="#487c8a"
          strokeWidth="3"
        />
        {/* Crisp upper-left window glaze arc */}
        <path
          d="M-268 -6C-194 -48 -58 -58 92 -42"
          fill="none"
          stroke="#ffffff"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.68"
        />

        {/* Subtle chilled mist halo on plate */}
        <ellipse cx="-16" cy="4" rx="198" ry="30" fill="#a2f4ff" opacity="0.22" />

        {/* Faceted Vector Ice Cube 1 (left) */}
        <g transform="translate(-172 -48) rotate(-13)">
          <ellipse cx="56" cy="98" rx="64" ry="18" fill="#133d58" opacity="0.48" />
          <path
            d="M14 20Q42 6 72 4L118 26Q96 42 62 46Z"
            fill="url(#ueIceTop)"
            stroke="#e8ffff"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M14 20L62 46Q64 70 58 92Q32 82 10 66Q8 42 14 20Z"
            fill="url(#ueIceSideA)"
            stroke="#c6fbff"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M62 46Q96 42 118 26Q118 52 112 76Q84 90 58 92Q64 70 62 46Z"
            fill="url(#ueIceSideB)"
            stroke="#8ee8f6"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Crisp crystal bevel highlight & internal frosted crack */}
          <path
            d="M28 24Q54 14 82 16 M62 48L59 84"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
          <path d="M24 44L46 66L36 74" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.48" />
        </g>

        {/* Faceted Vector Ice Cube 2 (mid-back) */}
        <g transform="translate(-18 -64) rotate(9) scale(0.84)">
          <ellipse cx="54" cy="96" rx="58" ry="16" fill="#133d58" opacity="0.42" />
          <path
            d="M14 20Q42 6 72 4L118 26Q96 42 62 46Z"
            fill="url(#ueIceTop)"
            stroke="#e8ffff"
            strokeWidth="3.5"
          />
          <path
            d="M14 20L62 46Q64 70 58 92Q32 82 10 66Z"
            fill="url(#ueIceSideA)"
            stroke="#b6f8ff"
            strokeWidth="3"
          />
          <path
            d="M62 46Q96 42 118 26Q118 52 112 76Q84 90 58 92Z"
            fill="url(#ueIceSideB)"
            stroke="#7fdceb"
            strokeWidth="2.5"
          />
          <path d="M26 24Q56 14 84 16" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.78" />
        </g>

        {/* Faceted Vector Ice Cube 3 (right) */}
        <g transform="translate(86 -34) rotate(17) scale(0.95)">
          <ellipse cx="52" cy="90" rx="56" ry="15" fill="#133d58" opacity="0.45" />
          <path
            d="M12 18Q38 5 66 4L108 24Q88 38 56 42Z"
            fill="url(#ueIceTop)"
            stroke="#e8ffff"
            strokeWidth="3.5"
          />
          <path
            d="M12 18L56 42Q58 64 52 84Q28 74 8 60Z"
            fill="url(#ueIceSideA)"
            stroke="#c6fbff"
            strokeWidth="3"
          />
          <path
            d="M56 42Q88 38 108 24Q108 48 102 70Q76 82 52 84Z"
            fill="url(#ueIceSideB)"
            stroke="#8ee8f6"
            strokeWidth="2.5"
          />
          <path d="M24 22L74 14 M56 44L54 78" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.76" />
        </g>
      </g>

      {/* Contact shadow under chilli that softens gracefully as lifted */}
      <ellipse
        cx="555"
        cy="1072"
        rx={interpolate(liftProgress, [0, 1], [240, 155])}
        ry={interpolate(liftProgress, [0, 1], [34, 18])}
        fill="#081526"
        opacity={interpolate(liftProgress, [0, 1], [0.52, 0.24])}
      />

      {/* Hero Red Chilli Pepper + Stem + Condensation + Edge-Anchored Illustrated Fingers */}
      <g transform={`translate(545 ${875 + liftY + floatBob}) rotate(${liftTilt})`}>
        {/* Organic Undulating Chilli Body (evolved directly from Bread010 Chilli DNA) */}
        {bitten ? (
          <path
            d="M-218 -64C-172 -136 -66 -136 32 -86C116 -44 176 -52 222 -72L210 -12C152 64 46 112 -74 106C-176 100 -254 22 -218 -64Z"
            fill="url(#ueChilliFill)"
            stroke="#921722"
            strokeWidth="7"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M-218 -64C-174 -138 -62 -138 36 -84C132 -30 228 -44 334 -124C306 8 178 118 -74 106C-176 100 -254 22 -218 -64Z"
            fill="url(#ueChilliFill)"
            stroke="#921722"
            strokeWidth="7"
            strokeLinejoin="round"
          />
        )}

        {/* Organic Fruit Lobe Undulation & Soft Core Fold */}
        <path
          d="M-192 -12C-106 -52 26 -14 148 -20C214 -24 270 -56 306 -98C236 -18 118 28 -44 38C-134 44 -184 18 -192 -12Z"
          fill="url(#ueChilliCrease)"
        />
        {/* Subtle Cool Ice Bounce Rim along Lower Crimson Belly */}
        <path
          d="M-170 48Q-10 110 198 16"
          fill="none"
          stroke="#9ef5ff"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.34"
        />

        {/* Bread-style Iconic Curved Upper Specular Gloss + Soft Halo */}
        <path
          d="M-148 -78Q-32 -82 114 -30"
          fill="none"
          stroke="#ffbfa0"
          strokeWidth="22"
          strokeLinecap="round"
          opacity="0.36"
        />
        <path
          d="M-140 -78Q-38 -82 88 -38"
          fill="none"
          stroke="#fff6e6"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.92"
        />
        <path
          d="M196 -50Q254 -62 292 -92"
          fill="none"
          stroke="#ffd4b5"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.62"
        />

        {/* Bitten Cross-Section when bite occurs */}
        {bitten ? (
          <g transform="translate(216 -42) rotate(-8)">
            <ellipse cx="0" cy="0" rx="18" ry="31" fill="#fff2ce" stroke="#d43f26" strokeWidth="5" />
            <ellipse cx="-2" cy="0" rx="9" ry="18" fill="#ffc46b" />
            <circle cx="-1" cy="-9" r="3.5" fill="#fffbe6" />
            <circle cx="3" cy="8" r="3.5" fill="#fffbe6" />
          </g>
        ) : null}

        {/* Green Calyx Crown & Stem */}
        <path
          d="M-228 -58Q-214 -168 -368 -196L-362 -228Q-196 -208 -196 -74L-114 -50L-196 -34L-218 46L-268 -24Z"
          fill="url(#ueStemGrad)"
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

        {/* Illustrated Vector Condensation Droplets (011-onion wet refraction styling) */}
        {[
          { x: -116, y: -16, r: 10 },
          { x: -24, y: 26, r: 12 },
          { x: 64, y: -8, r: 8.5 },
          { x: 146, y: 6, r: 10 },
          { x: -144, y: 24, r: 7.5 },
        ].map((d, i) => (
          <g key={i} transform={`translate(${d.x} ${d.y})`}>
            <ellipse cx="2" cy="4" rx={d.r * 0.92} ry={d.r * 0.72} fill="#460d14" opacity="0.52" />
            <ellipse
              cx="0"
              cy="0"
              rx={d.r}
              ry={d.r * 0.88}
              fill="url(#ueWetDrop)"
              stroke="#c9fbff"
              strokeWidth="2"
            />
            <circle cx={-d.r * 0.34} cy={-d.r * 0.32} r={d.r * 0.3} fill="#ffffff" />
          </g>
        ))}

        {/* Hero Sliding Condensation Drop */}
        <g
          transform={`translate(${-56 - dropletSlide * 10} ${-6 + beadY}) scale(${1 / Math.sqrt(beadScale)} ${beadScale})`}
        >
          <ellipse cx="2" cy="9" rx="14" ry="18" fill="#3a0910" opacity="0.52" />
          <path
            d="M0 -20C11 -6 15 4 15 12C15 21 8 27 0 27C-8 27 -15 21 -15 12C-15 4 -11 -6 0 -20Z"
            fill="url(#ueWetDrop)"
            stroke="#d4fcff"
            strokeWidth="2.5"
          />
          <ellipse cx="-4" cy="4" rx="4" ry="6.5" transform="rotate(-14 -4 4)" fill="#ffffff" />
        </g>

        {/* Edge-Anchored UnknownEnergy Warm Adult Wrist & Pinching Fingers */}
        {handVisible > 0.02 ? (
          <g transform="translate(-355 -208)" opacity={handVisible}>
            {/* Forearm reaching past canvas left edge (no floating cutout) */}
            <path
              d="M-660 -360L-210 -150Q-146 -116 -96 -62L-144 40Q-210 20 -286 -14L-690 -210Z"
              fill="url(#ueHandSkin)"
              stroke="#853343"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {/* Back thumb pinching stem underside */}
            <path
              d="M-148 -14C-104 12 -52 32 -12 36C18 38 26 16 6 2C-28 -22 -74 -44 -128 -62Z"
              fill="url(#ueHandSkin)"
              stroke="#853343"
              strokeWidth="5.5"
            />
            {/* Fore-index finger pinching stem top cleanly */}
            <path
              d="M-204 -124C-126 -136 -50 -104 0 -52C20 -30 8 -4 -20 -4C-64 -4 -122 -34 -172 -74Z"
              fill="url(#ueHandSkin)"
              stroke="#853343"
              strokeWidth="6"
            />
            {/* Crisp fingernail highlight oval matching 017-bread hands */}
            <ellipse
              cx="-9"
              cy="-31"
              rx="15"
              ry="10"
              transform="rotate(24 -9 -31)"
              fill="#ffe4c8"
              opacity="0.88"
            />
          </g>
        ) : null}
      </g>
    </svg>
  );
};
