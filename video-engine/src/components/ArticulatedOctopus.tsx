import React from "react";

export interface ArticulatedOctopusProps {
  translateX?: number;
  translateY?: number;
  scale?: number;
  rotateDeg?: number;
  /** Continuous cycle phase in radians for sinuous arm crawling wave */
  crawlPhase?: number;
  /** 0 = upright crawling pose, 1 = streamlined horizontal jet-swimming pose */
  swimPose?: number;
  /** 0 = opaque skin, 1 = anatomical 3-heart circulatory cutaway inside mantle */
  cutawayAlpha?: number;
  /** 0..1 rhythmic pulse scale offset for the 2 outer branchial hearts */
  branchialBeat?: number;
  /** 0..1 rhythmic pulse scale offset for the central systemic heart */
  systemicBeat?: number;
  /** Highlights systemic heart in amber paused state during jet compression */
  systemicPaused?: boolean;
  /** 0..1 siphon jet cone intensity */
  jetBlast?: number;
}

const SUCKER_OFFSETS = [0.22, 0.38, 0.54, 0.70, 0.84];

export const ArticulatedOctopus: React.FC<ArticulatedOctopusProps> = ({
  translateX = 0,
  translateY = 0,
  scale = 1,
  rotateDeg = 0,
  crawlPhase = 0,
  swimPose = 0,
  cutawayAlpha = 0.22,
  branchialBeat = 0,
  systemicBeat = 0,
  systemicPaused = false,
  jetBlast = 0,
}) => {
  // Subtle mantle squeeze & tilt between crawling and jet propulsion
  const mantleSquashX = 1 - 0.11 * swimPose;
  const mantleStretchY = 1 + 0.08 * swimPose;
  const bodyAngle = rotateDeg - 54 * swimPose;

  // Compute deterministic arm wave offsets
  const armWaveA = Math.sin(crawlPhase) * (18 * (1 - swimPose * 0.72));
  const armWaveB = Math.cos(crawlPhase * 1.15 + 0.9) * (22 * (1 - swimPose * 0.72));
  const armWaveC = Math.sin(crawlPhase * 0.9 + 2.1) * (20 * (1 - swimPose * 0.72));
  const armWaveD = Math.cos(crawlPhase * 1.05 + 3.0) * (16 * (1 - swimPose * 0.72));

  const streamSpread = (1 - swimPose) * 1.0 + swimPose * 0.32;
  const bScale = 1 + 0.16 * branchialBeat;
  const sScale = systemicPaused ? 0.88 : 1 + 0.2 * systemicBeat;

  return (
    <g
      transform={`translate(${translateX + 540}, ${translateY + 1020}) scale(${scale}) rotate(${bodyAngle}) translate(-540, -1020)`}
    >
      <defs>
        <radialGradient id="octoMantleGrad" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="48%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#881337" />
        </radialGradient>
        <linearGradient id="octoArmGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f43f5e" />
          <stop offset="65%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
        <linearGradient id="octoArmBackGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#be123c" />
          <stop offset="100%" stopColor="#4c0519" />
        </linearGradient>
        <radialGradient id="octoRim" cx="30%" cy="20%" r="75%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="heartGlowBlue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="55%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0369a1" />
        </radialGradient>
        <radialGradient id="heartGlowAmber" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="60%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#9a3412" />
        </radialGradient>
      </defs>

      {/* 1. Background Pair of Trailing Arms (depth separation) */}
      <g>
        <path
          d={`M 455 1135 C ${375 - 45 * swimPose} ${1165 + armWaveC * 0.5}, ${300 - 30 * swimPose} ${1235 - 55 * swimPose + armWaveC}, ${245} ${1295 - 75 * swimPose + armWaveC * 1.1} C ${285} ${1282 - 70 * swimPose + armWaveC}, ${355} ${1220 - 30 * swimPose + armWaveC * 0.4}, 470 1162 Z`}
          fill="url(#octoArmBackGrad)"
          stroke="#4c0519"
          strokeWidth={2.4}
        />
        <path
          d={`M 625 1135 C ${705 - 35 * swimPose} ${1170 + armWaveD * 0.5}, ${770 - 55 * swimPose} ${1240 - 45 * swimPose + armWaveD}, ${825 - 75 * swimPose} ${1290 - 70 * swimPose + armWaveD * 1.1} C ${785 - 70 * swimPose} ${1278 - 60 * swimPose + armWaveD}, ${710 - 30 * swimPose} ${1215 - 25 * swimPose + armWaveD * 0.4}, 608 1164 Z`}
          fill="url(#octoArmBackGrad)"
          stroke="#4c0519"
          strokeWidth={2.4}
        />
      </g>

      {/* 2. Muscular Siphon Funnel + Optional Jet Stream */}
      <g>
        <path
          d="M 432 1082 C 390 1084, 362 1098, 355 1118 C 362 1132, 392 1134, 444 1122 Z"
          fill="#be123c"
          stroke="#4c0519"
          strokeWidth={2.5}
        />
        <ellipse cx={360} cy={1112} rx={7} ry={12} fill="#082f49" stroke="#fda4af" strokeWidth={1.8} />
        {jetBlast > 0.05 && (
          <g opacity={jetBlast}>
            <path
              d="M 352 1106 L 160 1072 L 155 1152 L 352 1120 Z"
              fill="#38bdf8"
              fillOpacity={0.28}
            />
            {[0, 1, 2].map((i) => (
              <ellipse
                key={i}
                cx={310 - i * 64}
                cy={1112}
                rx={10 + i * 7}
                ry={22 + i * 10}
                fill="none"
                stroke="#67e8f9"
                strokeOpacity={0.75 - i * 0.22}
                strokeWidth={3}
              />
            ))}
          </g>
        )}
      </g>

      {/* 3. Foreground Sinuous Articulated Arms + Suckers */}
      {[
        {
          bx: 472,
          by: 1146,
          c1x: 410,
          c1y: 1215 * streamSpread + (1 - streamSpread) * 1160 + armWaveA * 0.5,
          ex: 315 - 55 * swimPose,
          ey: 1345 - 85 * swimPose + armWaveA,
          dir: -1,
        },
        {
          bx: 512,
          by: 1156,
          c1x: 485,
          c1y: 1245 + armWaveB * 0.5,
          ex: 448 - 40 * swimPose,
          ey: 1380 - 95 * swimPose + armWaveB,
          dir: -1,
        },
        {
          bx: 568,
          by: 1156,
          c1x: 600,
          c1y: 1245 + armWaveC * 0.5,
          ex: 645 - 65 * swimPose,
          ey: 1378 - 95 * swimPose + armWaveC,
          dir: 1,
        },
        {
          bx: 606,
          by: 1144,
          c1x: 678,
          c1y: 1205 * streamSpread + (1 - streamSpread) * 1165 + armWaveD * 0.5,
          ex: 775 - 100 * swimPose,
          ey: 1335 - 85 * swimPose + armWaveD,
          dir: 1,
        },
      ].map((arm, idx) => {
        const midX = (arm.bx + arm.ex) * 0.5 + (arm.c1x - arm.bx) * 0.35;
        const midY = (arm.by + arm.ey) * 0.5;
        return (
          <g key={idx}>
            <path
              d={`M ${arm.bx - 18} ${arm.by} Q ${arm.c1x - 16} ${arm.c1y} ${arm.ex} ${arm.ey} Q ${arm.c1x + 18} ${arm.c1y + 12} ${arm.bx + 20} ${arm.by} Z`}
              fill="url(#octoArmGrad)"
              stroke="#4c0519"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
            {/* Ventral suckers along arm curve */}
            {SUCKER_OFFSETS.map((t, sIdx) => {
              const sx = arm.bx * (1 - t) * (1 - t) + 2 * (1 - t) * t * midX + t * t * arm.ex + arm.dir * 6;
              const sy = arm.by * (1 - t) * (1 - t) + 2 * (1 - t) * t * midY + t * t * arm.ey + 8;
              return (
                <circle
                  key={sIdx}
                  cx={sx}
                  cy={sy}
                  r={7.2 - sIdx * 0.85}
                  fill="#ffe4e6"
                  stroke="#9f1239"
                  strokeWidth={1.3}
                />
              );
            })}
          </g>
        );
      })}

      {/* 4. Sculpted Bulbous Mantle + Head & Expressive Eyes */}
      <g transform={`translate(540, 1020) scale(${mantleSquashX}, ${mantleStretchY}) translate(-540, -1020)`}>
        <path
          d="M 432 1086 C 402 1015, 394 912, 434 832 C 472 756, 565 740, 632 786 C 696 832, 706 942, 654 1036 C 640 1062, 635 1112, 622 1142 C 584 1166, 496 1166, 456 1142 C 446 1118, 442 1098, 432 1086 Z"
          fill="url(#octoMantleGrad)"
          stroke="#4c0519"
          strokeWidth={3.2}
        />
        {/* Rim lighting from ocean surface */}
        <path
          d="M 442 842 C 482 770, 562 758, 622 796"
          fill="none"
          stroke="url(#octoRim)"
          strokeWidth={12}
          strokeLinecap="round"
        />
        {/* Subtle organic skin mottling spots */}
        {[
          { cx: 472, cy: 845, rx: 14, ry: 9 },
          { cx: 598, cy: 828, rx: 16, ry: 10 },
          { cx: 632, cy: 892, rx: 12, ry: 8 },
          { cx: 454, cy: 924, rx: 11, ry: 7 },
        ].map((sp, i) => (
          <ellipse
            key={i}
            cx={sp.cx}
            cy={sp.cy}
            rx={sp.rx}
            ry={sp.ry}
            fill="#881337"
            fillOpacity={0.34}
          />
        ))}

        {/* 5. Internal Three-Heart Circulatory System Cutaway (Revealed inside Mantle) */}
        {cutawayAlpha > 0.02 && (
          <g opacity={cutawayAlpha}>
            {/* Translucent anatomical window */}
            <ellipse
              cx={542}
              cy={935}
              rx={106}
              ry={128}
              fill="#041526"
              fillOpacity={0.86}
              stroke="#38bdf8"
              strokeOpacity={0.55}
              strokeWidth={2.5}
            />

            {/* Twin Feathered Gills */}
            <g opacity={0.9}>
              <ellipse cx={466} cy={948} rx={22} ry={46} transform="rotate(-14, 466, 948)" fill="#0c4a6e" stroke="#38bdf8" strokeWidth={2} />
              <ellipse cx={618} cy={948} rx={22} ry={46} transform="rotate(14, 618, 948)" fill="#0c4a6e" stroke="#38bdf8" strokeWidth={2} />
              {[-22, -8, 6, 20].map((dy, i) => (
                <g key={i} stroke="#67e8f9" strokeOpacity={0.65} strokeWidth={1.6}>
                  <line x1={454} y1={948 + dy} x2={478} y2={944 + dy} />
                  <line x1={606} y1={944 + dy} x2={630} y2={948 + dy} />
                </g>
              ))}
            </g>

            {/* Circulatory Vessels (Branchial -> Gills -> Systemic -> Head/Arms) */}
            <path
              d="M 488 994 Q 468 972 466 948 Q 492 918 542 912"
              fill="none"
              stroke="#38bdf8"
              strokeWidth={5}
              strokeLinecap="round"
            />
            <path
              d="M 596 994 Q 616 972 618 948 Q 592 918 542 912"
              fill="none"
              stroke="#38bdf8"
              strokeWidth={5}
              strokeLinecap="round"
            />
            <path
              d="M 542 912 L 542 835 M 542 945 L 495 1068 M 542 945 L 589 1068"
              fill="none"
              stroke={systemicPaused ? "#f97316" : "#67e8f9"}
              strokeWidth={4.5}
              strokeOpacity={systemicPaused ? 0.45 : 0.85}
              strokeLinecap="round"
            />

            {/* Two Outer Branchial (Gill) Hearts */}
            <g transform={`translate(490, 996) scale(${bScale})`}>
              <ellipse cx={0} cy={0} rx={18} ry={22} fill="url(#heartGlowBlue)" stroke="#bae6fd" strokeWidth={2} />
            </g>
            <g transform={`translate(594, 996) scale(${bScale})`}>
              <ellipse cx={0} cy={0} rx={18} ry={22} fill="url(#heartGlowBlue)" stroke="#bae6fd" strokeWidth={2} />
            </g>

            {/* Larger Central Systemic Heart */}
            <g transform={`translate(542, 912) scale(${sScale})`}>
              <path
                d="M 0 -28 C 22 -36, 34 -12, 26 12 C 18 28, 6 34, 0 38 C -6 34, -18 28, -26 12 C -34 -12, -22 -36, 0 -28 Z"
                fill={systemicPaused ? "url(#heartGlowAmber)" : "url(#heartGlowBlue)"}
                stroke={systemicPaused ? "#fde047" : "#e0f2fe"}
                strokeWidth={2.5}
              />
            </g>
          </g>
        )}

        {/* Characteristic Horizontal-Pupil Octopus Eyes */}
        <g>
          <ellipse cx={478} cy={1074} rx={24} ry={22} fill="#9f1239" stroke="#4c0519" strokeWidth={2.5} />
          <ellipse cx={478} cy={1074} rx={17} ry={16} fill="#facc15" stroke="#1e293b" strokeWidth={2} />
          <rect x={467} y={1071} width={22} height={6} rx={3} fill="#090d16" />
          <circle cx={472} cy={1067} r={3.5} fill="#ffffff" opacity={0.9} />

          <ellipse cx={602} cy={1074} rx={24} ry={22} fill="#9f1239" stroke="#4c0519" strokeWidth={2.5} />
          <ellipse cx={602} cy={1074} rx={17} ry={16} fill="#facc15" stroke="#1e293b" strokeWidth={2} />
          <rect x={591} y={1071} width={22} height={6} rx={3} fill="#090d16" />
          <circle cx={596} cy={1067} r={3.5} fill="#ffffff" opacity={0.9} />
        </g>
      </g>
    </g>
  );
};
