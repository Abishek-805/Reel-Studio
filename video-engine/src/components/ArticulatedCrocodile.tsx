import React from "react";

export interface ArticulatedCrocodileProps {
  /** Vertical offset applied to entire crocodile */
  translateY?: number;
  /** Horizontal offset applied to entire crocodile */
  translateX?: number;
  /** Whole-head/body pitch in degrees around (540, 1020) */
  pitchDeg?: number;
  /** Lower jaw open angle in degrees (positive opens downward) */
  jawOpenDeg?: number;
  /** Sinusoidal tail tip deflection in px */
  tailSwing?: number;
  /** Eye vertical scale (1 = open, 0.12 = blinked) */
  blink?: number;
  /** Translucent nictitating membrane sweep (0..1) */
  nictitatingSweep?: number;
  /** Nostril scale multiplier for subtle breathing */
  nostrilScale?: number;
  /** Show submerged forelimbs and hindlimbs */
  showLimbs?: boolean;
  /** Scale around (540, 1020) */
  scale?: number;
}

const UPPER_TEETH = [
  { x: 642, h: 15, w: 9 },
  { x: 676, h: 19, w: 10 },
  { x: 712, h: 13, w: 8 },
  { x: 748, h: 18, w: 10 },
  { x: 784, h: 14, w: 9 },
  { x: 822, h: 20, w: 10 },
  { x: 858, h: 14, w: 8 },
  { x: 890, h: 16, w: 9 },
];

const LOWER_TEETH = [
  { x: 658, h: 14, w: 8 },
  { x: 694, h: 17, w: 9 },
  { x: 730, h: 15, w: 9 },
  { x: 766, h: 13, w: 8 },
  { x: 804, h: 18, w: 10 },
  { x: 842, h: 14, w: 8 },
  { x: 874, h: 17, w: 9 },
];

const DORSAL_SCUTES = [
  { x: 246, y: 1126, h: 16, w: 28 },
  { x: 284, y: 1104, h: 19, w: 30 },
  { x: 324, y: 1086, h: 21, w: 32 },
  { x: 366, y: 1071, h: 22, w: 32 },
  { x: 408, y: 1060, h: 20, w: 30 },
  { x: 450, y: 1054, h: 16, w: 26 },
];

const ISO_DOTS = [
  { x: 618, y: 1036 },
  { x: 648, y: 1041 },
  { x: 682, y: 1039 },
  { x: 716, y: 1042 },
  { x: 750, y: 1039 },
  { x: 786, y: 1041 },
  { x: 820, y: 1038 },
  { x: 854, y: 1037 },
  { x: 886, y: 1034 },
  { x: 910, y: 1029 },
];

export const ArticulatedCrocodile: React.FC<ArticulatedCrocodileProps> = ({
  translateY = 0,
  translateX = 0,
  pitchDeg = 0,
  jawOpenDeg = 0,
  tailSwing = 0,
  blink = 1,
  nictitatingSweep = 0,
  nostrilScale = 1,
  showLimbs = true,
  scale = 1,
}) => {
  return (
    <g
      transform={`translate(${translateX}, ${translateY}) rotate(${pitchDeg}, 540, 1020) scale(${scale})`}
    >
      <defs>
        <linearGradient id="crocTorsoGrad" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#35583d" />
          <stop offset="48%" stopColor="#203827" />
          <stop offset="100%" stopColor="#0f1e15" />
        </linearGradient>
        <linearGradient id="crocHeadGrad" x1="0" y1="0" x2="1" y2="0.9">
          <stop offset="0%" stopColor="#456e4b" />
          <stop offset="45%" stopColor="#2d4c33" />
          <stop offset="100%" stopColor="#16291c" />
        </linearGradient>
        <linearGradient id="crocBellyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4f6d52" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#8ca37d" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="crocRimLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="crocEyeIris" cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#854d0e" />
        </radialGradient>
      </defs>

      {/* 1. Articulated Muscular Tail with Curved Caudal Scutes */}
      <g>
        <path
          d={`M 235 1138 Q 145 ${1165 + tailSwing * 0.45} 58 ${1150 + tailSwing * 0.85} Q 15 ${1144 + tailSwing} -10 ${1132 + tailSwing} Q 40 ${1182 + tailSwing * 0.85} 125 ${1212 + tailSwing * 0.45} Q 205 1232 275 1226 Z`}
          fill="#15281b"
          stroke="#0a160f"
          strokeWidth={2.5}
        />
        {[65, 112, 160, 204].map((tx, idx) => {
          const factor = 1 - idx * 0.2;
          const cy = 1146 + tailSwing * factor * 0.72 + idx * 4;
          return (
            <path
              key={idx}
              d={`M ${tx} ${cy} Q ${tx + 12} ${cy - 16} ${tx + 26} ${cy - 4} Z`}
              fill="#2c4a33"
              stroke="#0f1f14"
              strokeWidth={1.6}
            />
          );
        })}
      </g>

      {/* 2. Organic Neck-to-Torso Body & Hindlimb */}
      <g>
        {showLimbs && (
          <path
            d="M 285 1192 Q 262 1244 226 1272 Q 214 1284 226 1290 Q 252 1292 272 1272 Q 305 1242 325 1198 Z"
            fill="#14271b"
            stroke="#0a150e"
            strokeWidth={2.5}
          />
        )}

        <path
          d="M 225 1142 Q 332 1076 470 1060 Q 548 1054 598 1090 Q 634 1128 590 1176 Q 505 1220 362 1222 Q 260 1218 225 1192 Z"
          fill="url(#crocTorsoGrad)"
          stroke="#0d1b12"
          strokeWidth={2.8}
        />

        {/* Subtle ventral scale bands */}
        <path
          d="M 268 1196 Q 438 1222 578 1168 Q 558 1198 442 1215 Q 325 1218 268 1196 Z"
          fill="url(#crocBellyGrad)"
        />

        {/* Sculpted lateral scute bands */}
        <path
          d="M 280 1148 Q 410 1114 552 1118"
          fill="none"
          stroke="#466b4c"
          strokeOpacity={0.38}
          strokeWidth={3}
          strokeDasharray="16 10"
        />
        <path
          d="M 305 1172 Q 435 1148 570 1148"
          fill="none"
          stroke="#102116"
          strokeOpacity={0.55}
          strokeWidth={2.5}
          strokeDasharray="14 12"
        />

        {/* Curved Dorsal Osteoderm Armor Plates */}
        {DORSAL_SCUTES.map((s, idx) => (
          <path
            key={idx}
            d={`M ${s.x} ${s.y} Q ${s.x + s.w * 0.45} ${s.y - s.h} ${s.x + s.w} ${s.y - 2} Z`}
            fill="#325439"
            stroke="#0f1f14"
            strokeWidth={2}
          />
        ))}

        {/* Articulated Submerged Forelimb */}
        {showLimbs && (
          <g>
            <path
              d="M 522 1175 Q 505 1228 476 1260 Q 452 1280 434 1282 Q 446 1296 472 1290 Q 506 1272 536 1230 Q 554 1202 558 1178 Z"
              fill="#1b3322"
              stroke="#0a160e"
              strokeWidth={2.5}
            />
            <path
              d="M 440 1283 L 422 1292 M 452 1288 L 436 1300 M 466 1289 L 456 1303"
              stroke="#94a3b8"
              strokeOpacity={0.55}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </g>
        )}
      </g>

      {/* 3. Articulated Lower Jaw + Varied Interlocking Teeth */}
      <g transform={`rotate(${jawOpenDeg}, 548, 1062)`}>
        <path
          d="M 520 1062 Q 675 1072 872 1044 Q 906 1042 912 1058 Q 906 1078 864 1084 Q 705 1106 534 1096 Z"
          fill="#213a28"
          stroke="#0d1b12"
          strokeWidth={3}
        />
        <path
          d="M 555 1086 Q 715 1094 872 1072"
          fill="none"
          stroke="#6b8569"
          strokeOpacity={0.45}
          strokeWidth={2.5}
        />
        {LOWER_TEETH.map((t, idx) => (
          <path
            key={idx}
            d={`M ${t.x} 1052 Q ${t.x + t.w * 0.45} ${1052 - t.h} ${t.x + t.w} 1052 Z`}
            fill="#f1f5f9"
            stroke="#64748b"
            strokeWidth={0.9}
          />
        ))}
      </g>

      {/* 4. Contoured Upper Skull, Snout & Sensory Domes */}
      <g>
        <path
          d="M 432 1062 Q 465 994 514 968 Q 552 924 596 942 Q 640 964 708 978 Q 815 992 894 988 Q 930 988 934 1014 Q 932 1042 892 1046 Q 722 1066 525 1064 Z"
          fill="url(#crocHeadGrad)"
          stroke="#0e1e13"
          strokeWidth={3.2}
        />

        {/* Subtle twilight rim highlight along cranial bridge & snout */}
        <path
          d="M 526 968 Q 560 932 595 947 Q 648 972 718 984 Q 820 996 912 994"
          fill="none"
          stroke="url(#crocRimLight)"
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Upper snout keratin scale contours */}
        <path
          d="M 605 978 Q 730 996 876 1004"
          fill="none"
          stroke="#59875f"
          strokeOpacity={0.58}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <path
          d="M 624 1002 Q 748 1018 886 1022"
          fill="none"
          stroke="#132619"
          strokeOpacity={0.75}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        {/* Subtle scale polygons on cheek */}
        <path
          d="M 480 1014 L 502 1006 L 516 1022 L 494 1034 Z M 516 1022 L 538 1014 L 552 1030 L 528 1040 Z"
          fill="#223b28"
          fillOpacity={0.55}
          stroke="#132518"
          strokeWidth={1.4}
        />

        {/* Upper conical teeth */}
        {UPPER_TEETH.map((t, idx) => (
          <path
            key={idx}
            d={`M ${t.x} 1050 Q ${t.x + t.w * 0.5} ${1050 + t.h} ${t.x + t.w} 1048 Z`}
            fill="#f8fafc"
            stroke="#94a3b8"
            strokeWidth={0.8}
          />
        ))}

        {/* Pigmented Integumentary Sense Organs (ISOs) along jawline */}
        {ISO_DOTS.map((d, idx) => (
          <circle
            key={idx}
            cx={d.x}
            cy={d.y}
            r={3.2}
            fill="#08120c"
            stroke="#86efac"
            strokeOpacity={0.45}
            strokeWidth={1.1}
          />
        ))}

        {/* Sculpted Dorsal Nostril Boss */}
        <g transform={`translate(894, 994) scale(${nostrilScale})`}>
          <ellipse cx={0} cy={0} rx={20} ry={11} fill="#315238" stroke="#102116" strokeWidth={2.4} />
          <ellipse cx={3} cy={-1} rx={7.5} ry={4.2} fill="#060e08" />
        </g>

        {/* Far Supraorbital Ridge & Eye */}
        <g>
          <path
            d="M 568 952 Q 588 920 612 936 Q 618 954 602 964 Z"
            fill="#27422d"
            stroke="#0e1e13"
            strokeWidth={2.2}
          />
          <ellipse cx={593} cy={945} rx={12} ry={10.5 * blink} fill="url(#crocEyeIris)" />
          <ellipse cx={594} cy={945} rx={2.3} ry={8.5 * blink} fill="#040705" />
        </g>

        {/* Near Elevated Supraorbital Brow Crest & Golden Slit Eye */}
        <g>
          <path
            d="M 504 974 Q 534 915 580 934 Q 596 958 576 984 Q 534 994 504 974 Z"
            fill="#395c40"
            stroke="#0f1f14"
            strokeWidth={2.8}
          />
          <ellipse cx={546} cy={957} rx={20} ry={15.5 * blink} fill="#09130c" />
          <ellipse cx={547} cy={957} rx={16.5} ry={13.5 * blink} fill="url(#crocEyeIris)" />
          <ellipse cx={548} cy={957} rx={3} ry={11.5 * blink} fill="#030604" />
          <circle cx={542} cy={951} r={3.3} fill="#ffffff" opacity={0.9 * blink} />

          {/* Optional Translucent Nictitating Membrane Sweep */}
          {nictitatingSweep > 0.02 && (
            <ellipse
              cx={547 - 14 * (1 - nictitatingSweep)}
              cy={957}
              rx={17 * nictitatingSweep}
              ry={13.5}
              fill="#99f6e4"
              fillOpacity={0.52}
              stroke="#5eead4"
              strokeWidth={1.4}
            />
          )}
        </g>
      </g>
    </g>
  );
};
