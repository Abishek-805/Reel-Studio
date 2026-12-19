import React from "react";

const N = (n: number) => Array.from({ length: n }, (_, i) => i);
const rand = (i: number) => 0.5 + 0.5 * Math.sin(i * 314.721 + Math.sin(i * 53) * 83);

export interface VectorKitchenWorldProps {
  /** Subtle ambient motion frame for light dust motes or bokeh drift */
  frame?: number;
  /** Optional subtle vignette darkness multiplier (0..1) */
  depthDarken?: number;
}

/**
 * Cohesive UnknownEnergy SVG culinary kitchen environment anchored on 010-popcorn & 017-bread-rising DNA:
 * teal ceramic tiled walls, warm sunlit left window beam, botanical sprigs in frosted teal vessel,
 * warm pendant lamp glow, and grained oak countertop with fine specular flecks.
 */
export const VectorKitchenWorld: React.FC<VectorKitchenWorldProps> = ({
  frame = 0,
  depthDarken = 0.22,
}) => {
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <linearGradient id="ueWall" x1="0.1" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#2a6e72" />
          <stop offset="48%" stopColor="#144454" />
          <stop offset="100%" stopColor="#091f30" />
        </linearGradient>
        <linearGradient id="ueOakCounter" x1="0.08" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor="#c98d52" />
          <stop offset="28%" stopColor="#774b32" />
          <stop offset="68%" stopColor="#351f23" />
          <stop offset="100%" stopColor="#0f1f2a" />
        </linearGradient>
        <linearGradient id="ueWindowSky" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#fff8d4" />
          <stop offset="52%" stopColor="#ffd486" />
          <stop offset="100%" stopColor="#7ebcba" />
        </linearGradient>
        <linearGradient id="ueFrostVessel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d4ffff" />
          <stop offset="35%" stopColor="#85c4c4" />
          <stop offset="70%" stopColor="#19424b" />
          <stop offset="100%" stopColor="#4c8c92" />
        </linearGradient>
        <radialGradient id="ueSunHalo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff8d0" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#ffd07d" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#da6323" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ueLampGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff4c4" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffbc4d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ueBottomFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#061529" stopOpacity="0" />
          <stop offset="58%" stopColor="#061529" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#051122" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="ueTopCaptionShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081622" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#081622" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Teal Tiled Kitchen Wall */}
      <rect width="1080" height="1920" fill="url(#ueWall)" />
      {N(10).map((i) => (
        <path
          key={`tile-${i}`}
          d={`M0 ${i * 124}h1080 M${i * 138} 0v1020`}
          stroke="#a8e8d8"
          strokeWidth="4"
          opacity="0.11"
        />
      ))}

      {/* Warm Backlit Kitchen Window (left midground) */}
      <g>
        <rect x="-32" y="102" width="510" height="716" rx="14" fill="url(#ueWindowSky)" />
        {N(14).map((i) => (
          <circle
            key={`wb-${i}`}
            cx={420 * rand(i)}
            cy={130 + 640 * rand(i + 88)}
            r={26 + rand(i + 41) * 78}
            fill={i % 2 ? "#fffde0" : "#c69253"}
            opacity="0.22"
          />
        ))}
        {/* Timber Frame & Crossbars */}
        <path
          d="M-32 102H478V818H-32 M194 102V818 M-32 436H478"
          fill="none"
          stroke="#644432"
          strokeWidth="30"
          strokeLinejoin="round"
        />
        <path
          d="M194 115V805 M0 436H465"
          fill="none"
          stroke="#fff0c5"
          strokeWidth="10"
          opacity="0.45"
        />
      </g>

      {/* Hanging Pendant Lamp (right upper accent balancing composition) */}
      <g transform="translate(886 245)">
        <path d="M0 -260V0" stroke="#0d2332" strokeWidth="10" />
        <circle cy="56" r="195" fill="url(#ueLampGlow)" />
        <circle cy="52" r="28" fill="#fff2be" />
        <path
          d="M-104 48Q-78 -36 0 -32Q78 -36 104 48Z"
          fill="#205260"
          stroke="#ffbb72"
          strokeWidth="7"
        />
        <ellipse cy="48" rx="103" ry="10" fill="#ffe194" />
      </g>

      {/* Illustrated Leaf Sprigs & Frosted Teal Vase (right midground, 017-bread botanical DNA) */}
      <g transform="translate(0 28)">
        <path
          d="M956 896Q762 496 864 316 M962 812Q942 572 1060 398"
          stroke="#5c8468"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        {N(10).map((i) => (
          <g
            key={`leaf-${i}`}
            transform={`translate(${910 + (i % 2 ? 1 : -1) * 96} ${365 + 42 * i}) rotate(${i % 2 ? -38 : 30})`}
          >
            <ellipse
              rx="82"
              ry="24"
              fill={i % 2 ? "#42735b" : "#789859"}
              stroke="#b7d88f"
              strokeWidth="2.5"
              strokeOpacity="0.38"
            />
            <path d="M-64 0H64" stroke="#cde8a5" strokeWidth="3" opacity="0.5" />
          </g>
        ))}
        <path
          d="M846 616Q874 756 802 832Q714 926 832 1018H1038Q1124 886 1048 820Q984 762 996 616Z"
          fill="url(#ueFrostVessel)"
          opacity="0.72"
          stroke="#bdece8"
          strokeWidth="4"
        />
      </g>

      {/* Atmospheric Diagonal Sunlight Shaft & Left Halo */}
      <path d="M0 112L940 1070H310L0 618" fill="#ffe09d" opacity="0.14" />
      <circle
        cx={190 + Math.sin(frame * 0.03) * 8}
        cy="435"
        r="580"
        fill="url(#ueSunHalo)"
        opacity="0.68"
      />

      {/* Grained Oak Countertop (y=980..1920) matching 017-bread-rising */}
      <path d="M0 980H1080V1920H0Z" fill="url(#ueOakCounter)" />
      <path d="M0 980H1080" stroke="#ffd294" strokeWidth="10" opacity="0.82" />
      {N(28).map((i) => (
        <path
          key={`grain-${i}`}
          d={`M0 ${996 + i * 24}q240 ${19 * Math.sin(i)} 560 1t520 -1`}
          stroke={i % 3 ? "#361c18" : "#ffd684"}
          opacity="0.22"
          strokeWidth={2 + (i % 4)}
          fill="none"
        />
      ))}
      {N(95).map((i) => (
        <ellipse
          key={`fleck-${i}`}
          cx={rand(i) * 1080}
          cy={1000 + rand(i + 190) * 260}
          rx={1.5 + rand(i * 5) * 5.5}
          ry="2"
          fill="#fff0c5"
          opacity="0.45"
        />
      ))}

      {/* Gentle Ambient Depth Vignettes keeping Safe Zones calm */}
      <rect width="1080" height="1920" fill="#061926" opacity={depthDarken} />
      <rect width="1080" height="390" fill="url(#ueTopCaptionShade)" />
      <rect y="1280" width="1080" height="640" fill="url(#ueBottomFade)" />
    </svg>
  );
};
