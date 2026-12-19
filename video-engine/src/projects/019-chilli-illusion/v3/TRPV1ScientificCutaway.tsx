import React from "react";
import { move, settle } from "../../../components/filmMotion";

const N = (n: number) => Array.from({ length: n }, (_, i) => i);
const { sin } = Math;

interface CoreChannelProps {
  frame: number;
  gateOpen: number;
  /** 0..1 capsaicin dock progress (undefined = omit capsaicin) */
  capsaicinDock?: number;
  /** 0..1 thermal heat wave intensity (for comparison side) */
  thermalHeat?: number;
  /** Offset & scale within parent SVG */
  cx?: number;
  cy?: number;
  scale?: number;
  idPrefix: string;
}

const BilayerAndChannel: React.FC<CoreChannelProps> = ({
  frame,
  gateOpen,
  capsaicinDock,
  thermalHeat = 0,
  cx = 540,
  cy = 860,
  scale = 1,
  idPrefix,
}) => {
  const spread = 34 * gateOpen;
  const pivotDeg = 7 * gateOpen;
  const jitter = thermalHeat * 4.5 * sin(frame * 0.72);
  const pulse = 0.5 + 0.5 * sin(frame * 0.14);

  const capIn = capsaicinDock ?? 0;
  const capX = -420 + 286 * capIn;
  const capY = -125 + 185 * capIn;
  const capRot = -42 + 24 * capIn;

  return (
    <g transform={`translate(${cx + jitter * 0.4} ${cy}) scale(${scale})`}>
      <defs>
        <radialGradient id={`${idPrefix}PoreGlow`} cx="0.5" cy="0.48" r="0.55">
          <stop offset="0%" stopColor="#ffdb78" stopOpacity={0.2 + 0.55 * gateOpen} />
          <stop offset="48%" stopColor="#ff7338" stopOpacity={0.1 + 0.25 * gateOpen} />
          <stop offset="100%" stopColor="#102944" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${idPrefix}SubOuter`} cx="0.28" cy="0.24" r="0.82">
          <stop offset="0%" stopColor="#9af7f0" />
          <stop offset="35%" stopColor="#32948f" />
          <stop offset="78%" stopColor="#145360" />
          <stop offset="100%" stopColor="#092438" />
        </radialGradient>
        <radialGradient id={`${idPrefix}SubInner`} cx="0.32" cy="0.22" r="0.82">
          <stop offset="0%" stopColor="#d1ffff" />
          <stop offset="42%" stopColor="#4ec2ba" />
          <stop offset="86%" stopColor="#196672" />
          <stop offset="100%" stopColor="#0d2e42" />
        </radialGradient>
        <radialGradient id={`${idPrefix}LipidHead`} cx="0.31" cy="0.24" r="0.78">
          <stop offset="0%" stopColor="#fff4be" />
          <stop offset="42%" stopColor="#f3ae57" />
          <stop offset="84%" stopColor="#a74e26" />
          <stop offset="100%" stopColor="#5a241a" />
        </radialGradient>
        <radialGradient id={`${idPrefix}CapHead`} cx="0.32" cy="0.24" r="0.78">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="38%" stopColor="#ffb83e" />
          <stop offset="78%" stopColor="#ef4823" />
          <stop offset="100%" stopColor="#7a1521" />
        </radialGradient>
        <radialGradient id={`${idPrefix}IonOrb`} cx="0.32" cy="0.26" r="0.76">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="38%" stopColor="#ffe587" />
          <stop offset="85%" stopColor="#f88e1e" />
          <stop offset="100%" stopColor="#b9481c" />
        </radialGradient>
      </defs>

      {/* Intracellular activation glow */}
      <circle cx="0" cy="20" r={270 + 20 * pulse} fill={`url(#${idPrefix}PoreGlow)`} />

      {/* Thermal Agitation Waves (>43C) without literal fire */}
      {thermalHeat > 0.05 && (
        <g opacity={thermalHeat}>
          {N(5).map((i) => {
            const xOff = (i - 2) * 86;
            const wavePhase = frame * 0.22 + i * 1.1;
            return (
              <path
                key={`heat-${i}`}
                d={`M${xOff} -310q${22 * sin(wavePhase)} -36 0 -72t0 -72`}
                fill="none"
                stroke="#ffad48"
                strokeWidth={7 + (i % 2) * 3}
                strokeLinecap="round"
                opacity={0.45 + 0.35 * sin(wavePhase)}
              />
            );
          })}
        </g>
      )}

      {/* Phospholipid Bilayer Wings */}
      {[
        { startX: -525, count: 7, side: -1 },
        { startX: 225, count: 7, side: 1 },
      ].map((wing, wIdx) => (
        <g key={`wing-${wIdx}`}>
          {N(wing.count).map((i) => {
            const x = wing.startX + i * 50;
            const curveY =
              -96 +
              Math.sin(i * 0.7 + frame * (0.04 + 0.12 * thermalHeat)) * (6 + 9 * thermalHeat) +
              (wIdx === 0 ? -i * 2.5 : (wing.count - i) * 2.5);
            const thick = 204;
            return (
              <g key={`lip-${wIdx}-${i}`} transform={`translate(${x} ${curveY})`}>
                <path
                  d={`M-7 16q${-6 * wing.side} ${thick * 0.35} 0 ${thick * 0.72}t0 ${
                    thick * 0.16
                  } M7 16q${8 * wing.side} ${thick * 0.42} 0 ${thick * 0.78}`}
                  fill="none"
                  stroke="#de9b62"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  opacity="0.62"
                />
                <circle r="21" fill={`url(#${idPrefix}LipidHead)`} stroke="#ffe5a3" strokeWidth="3" />
                <circle cx="-6" cy="-7" r="4.5" fill="#fffce8" opacity="0.82" />
                <circle cy={thick} r="21" fill={`url(#${idPrefix}LipidHead)`} stroke="#ffe5a3" strokeWidth="3" />
                <circle cx="-6" cy={thick - 7} r="4.5" fill="#fffce8" opacity="0.72" />
              </g>
            );
          })}
        </g>
      ))}

      {/* Back Subunits */}
      <g>
        <path
          d={`M${-82 - spread * 0.45} -224C-146 -228 -168 -124 -156 16C-148 126 -126 262 -66 274C-16 282 2 186 -2 44C-6 -96 -18 -218 ${
            -82 - spread * 0.45
          } -224Z`}
          fill={`url(#${idPrefix}SubOuter)`}
          stroke="#7be8de"
          strokeWidth="5"
          opacity="0.92"
        />
        <path
          d={`M${82 + spread * 0.45} -224C18 -218 6 -96 2 44C-2 186 16 282 66 274C126 262 148 126 156 16C168 -124 146 -228 ${
            82 + spread * 0.45
          } -224Z`}
          fill={`url(#${idPrefix}SubOuter)`}
          stroke="#7be8de"
          strokeWidth="5"
          opacity="0.92"
        />
      </g>

      {/* Open Pore Lumen (scales with gateOpen) */}
      <ellipse
        cx="0"
        cy="18"
        rx={12 + spread * 1.45}
        ry="226"
        fill="#163a52"
        stroke="#ffd478"
        strokeWidth="4"
        opacity={0.25 + 0.7 * gateOpen}
      />

      {/* Positive Cations (Na+ / Ca2+): blocked outside when closed, streaming through when open */}
      {N(7).map((i) => {
        const cycle = (frame * 0.02 + i * 0.142) % 1;
        // When gateOpen < 0.35, ions hover outside top pore; once open, they stream straight down!
        const y =
          gateOpen < 0.35
            ? -260 - (i % 3) * 32 + 10 * sin(frame * 0.09 + i)
            : -260 + cycle * 620;
        const funnel = y < -175 || y > 220 ? 96 : 16;
        const x = sin(i * 2.4 + cycle * 4) * funnel;
        const r = 17 + (i % 3) * 2.5;
        return (
          <g key={`ion-${i}`} transform={`translate(${x} ${y})`}>
            <circle r={r + 10} fill="#ffbd44" opacity="0.18" />
            <circle r={r} fill={`url(#${idPrefix}IonOrb)`} stroke="#fff7c7" strokeWidth="3" />
            <circle cx={-r * 0.32} cy={-r * 0.34} r={r * 0.28} fill="#ffffff" />
            <path d="M-4.5 0H4.5 M0 -4.5V4.5" stroke="#722312" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );
      })}

      {/* Foreground Left Subunit (with carved Vanilloid Pocket) */}
      <g transform={`translate(${-spread - jitter * 0.3} 0) rotate(${-pivotDeg} -110 -120)`}>
        <path
          d="M-142 -198C-216 -190 -248 -110 -242 -30C-236 20 -180 18 -168 60C-156 102 -224 128 -224 190C-224 272 -166 314 -98 294C-46 278 -24 174 -30 56C-36 -72 -66 -206 -142 -198Z"
          fill={`url(#${idPrefix}SubInner)`}
          stroke="#b6fff7"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M-192 -142Q-216 -78 -204 -28 M-96 -156Q-72 -44 -74 108"
          fill="none"
          stroke="#eaffff"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M-204 230C-224 298 -184 364 -122 356C-72 350 -46 302 -66 252Z"
          fill={`url(#${idPrefix}SubOuter)`}
          stroke="#7be8de"
          strokeWidth="4.5"
        />
      </g>

      {/* Foreground Right Subunit */}
      <g transform={`translate(${spread + jitter * 0.3} 0) rotate(${pivotDeg} 110 -120)`}>
        <path
          d="M142 -198C66 -206 36 -72 30 56C24 174 46 278 98 294C166 314 224 272 224 190C224 94 232 -42 226 -110C220 -170 194 -192 142 -198Z"
          fill={`url(#${idPrefix}SubInner)`}
          stroke="#b6fff7"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M96 -154Q72 -26 76 132 M188 -138Q210 -60 202 42"
          fill="none"
          stroke="#eaffff"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.52"
        />
        <path
          d="M66 252C48 302 74 350 124 356C186 364 224 298 204 230Z"
          fill={`url(#${idPrefix}SubOuter)`}
          stroke="#7be8de"
          strokeWidth="4.5"
        />
      </g>

      {/* Schematic Capsaicin Molecule Docking into Vanilloid Pocket */}
      {capsaicinDock !== undefined && (
        <g transform={`translate(${capX - spread} ${capY}) rotate(${capRot})`}>
          <circle r="76" fill="#ffaa3c" opacity={0.28 * Math.max(0, capIn - 0.5) * 2} />
          <path
            d="M-32 4Q-74 28 -114 8T-164 18"
            fill="none"
            stroke="#ffae4c"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M-32 4Q-74 28 -114 8T-164 18"
            fill="none"
            stroke="#fff0be"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M-14 -34L22 -34L40 0L22 34L-14 34L-32 0Z"
            fill={`url(#${idPrefix}CapHead)`}
            stroke="#fff2c2"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <circle cx="-2" cy="-12" r="7" fill="#ffffff" opacity="0.72" />
        </g>
      )}
    </g>
  );
};

export interface TRPV1ActivationSceneProps {
  /** Local frame inside Scene 3 (0..149) */
  t: number;
}

/**
 * Scene 3: Macro cutaway into tongue membrane showing Capsaicin docking into TRPV1,
 * subunits swinging open, and positive ions streaming into the nerve ending.
 */
export const TRPV1ActivationScene: React.FC<TRPV1ActivationSceneProps> = ({ t }) => {
  const capDock = move(t, 12, 72);
  const gateOpen = move(t, 68, 98) + 0.05 * settle(Math.max(0, t - 72), 30) * (1 - move(t, 102, 120));
  const zoom = 0.94 + 0.14 * move(t, 15, 135);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="v3BioBg" cx="0.48" cy="0.46" r="0.72">
          <stop offset="0%" stopColor="#1b4d5d" />
          <stop offset="52%" stopColor="#102944" />
          <stop offset="100%" stopColor="#071226" />
        </radialGradient>
        <radialGradient id="v3BioWarmBloom" cx="0.5" cy="0.45" r="0.52">
          <stop offset="0%" stopColor="#ff9f43" stopOpacity={0.22 * Math.min(1, gateOpen)} />
          <stop offset="100%" stopColor="#ff9f43" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#v3BioBg)" />
      <rect width="1080" height="1920" fill="url(#v3BioWarmBloom)" />

      {/* Organic cellular strands */}
      {N(10).map((i) => (
        <path
          key={`wave-${i}`}
          d={`M-80 ${240 + i * 165}q300 ${85 * sin(i + t * 0.015)} 620 10t620 -15`}
          fill="none"
          stroke="#6cdbd6"
          strokeWidth={6 + (i % 4) * 2}
          opacity="0.09"
        />
      ))}

      <g transform={`translate(540 805) scale(${zoom}) translate(-540 -860)`}>
        <BilayerAndChannel
          frame={t}
          gateOpen={Math.min(1, gateOpen)}
          capsaicinDock={capDock}
          cx={540}
          cy={860}
          scale={0.96}
          idPrefix="act"
        />
      </g>

      {/* Clean UnknownEnergy Callout Labels (safe above caption zone y1250-1490) */}
      <g opacity={move(t, 6, 22)}>
        <path d="M680 635L742 418H565" stroke="#fff6cd" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <circle cx="680" cy="635" r="8.5" fill="#9cf8ef" stroke="#081929" strokeWidth="3" />
        <text
          x="565"
          y="372"
          fill="#ffffff"
          fontFamily="'Segoe UI', Arial, sans-serif"
          fontSize="43"
          fontWeight="700"
          style={{ paintOrder: "stroke", stroke: "#081929", strokeWidth: 9 }}
        >
          TRPV1
        </text>
        <text
          x="565"
          y="408"
          fill="#b6f3ed"
          fontFamily="'Segoe UI', Arial, sans-serif"
          fontSize="26"
          fontWeight="600"
          style={{ paintOrder: "stroke", stroke: "#081929", strokeWidth: 7 }}
        >
          heat receptor
        </text>
      </g>

      <g opacity={move(t, 36, 56)}>
        <path
          d={`M${410 - 34 * gateOpen} 865L278 1090H136`}
          stroke="#ffce6e"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx={410 - 34 * gateOpen} cy="865" r="8.5" fill="#ffc24c" stroke="#081929" strokeWidth="3" />
        <text
          x="136"
          y="1076"
          fill="#ffd06b"
          fontFamily="'Segoe UI', Arial, sans-serif"
          fontSize="42"
          fontWeight="700"
          style={{ paintOrder: "stroke", stroke: "#081929", strokeWidth: 9 }}
        >
          Capsaicin
        </text>
      </g>

      {gateOpen > 0.65 && (
        <text
          x="540"
          y="1218"
          textAnchor="middle"
          fill="#ffe9a3"
          fontFamily="'Segoe UI', Arial, sans-serif"
          fontSize="34"
          fontWeight="700"
          opacity={move(t, 92, 114)}
          style={{ paintOrder: "stroke", stroke: "#081929", strokeWidth: 8 }}
        >
          Positive ions rush in
        </text>
      )}
    </svg>
  );
};

export interface TRPV1HeatComparisonSceneProps {
  /** Local frame inside Scene 4 (0..119) */
  t: number;
}

/**
 * Scene 4: Matched split comparison showing Capsaicin (left, cold chilli) and High Heat >43C
 * (right, wavy thermal energy — zero flames!) opening the exact same TRPV1 channel type.
 */
export const TRPV1HeatComparisonScene: React.FC<TRPV1HeatComparisonSceneProps> = ({ t }) => {
  const heatArrive = move(t, 16, 54);
  const heatOpen = move(t, 44, 78);

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="v3CompBg" cx="0.5" cy="0.46" r="0.72">
          <stop offset="0%" stopColor="#1b4d5d" />
          <stop offset="52%" stopColor="#102944" />
          <stop offset="100%" stopColor="#071226" />
        </radialGradient>
        <clipPath id="v3LeftClip">
          <rect x="28" y="340" width="496" height="840" rx="34" />
        </clipPath>
        <clipPath id="v3RightClip">
          <rect x="556" y="340" width="496" height="840" rx="34" />
        </clipPath>
      </defs>

      <rect width="1080" height="1920" fill="url(#v3CompBg)" />

      {/* Organic left/right atmosphere wash (no boxy UI card borders) */}
      <rect x="28" y="340" width="496" height="840" rx="34" fill="#0d2a3f" fillOpacity="0.45" />
      <rect x="556" y="340" width="496" height="840" rx="34" fill="#2b1b26" fillOpacity="0.48" />
      <line x1="540" y1="360" x2="540" y2="1160" stroke="#7dd3fc" strokeOpacity="0.22" strokeWidth="3" />

      <g clipPath="url(#v3LeftClip)">
        <BilayerAndChannel
          frame={t + 150}
          gateOpen={0.94}
          capsaicinDock={1}
          cx={276}
          cy={830}
          scale={0.54}
          idPrefix="cmpL"
        />
      </g>
      <text
        x="276"
        y="404"
        textAnchor="middle"
        fill="#8ef9ed"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontSize="33"
        fontWeight="800"
        style={{ paintOrder: "stroke", stroke: "#071424", strokeWidth: 7 }}
      >
        CAPSAICIN
      </text>
      <text
        x="276"
        y="444"
        textAnchor="middle"
        fill="#c4f3ee"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontSize="24"
        fontWeight="600"
      >
        from cold chilli
      </text>

      <g clipPath="url(#v3RightClip)">
        <BilayerAndChannel
          frame={t + 150}
          gateOpen={heatOpen}
          thermalHeat={heatArrive}
          cx={804}
          cy={830}
          scale={0.54}
          idPrefix="cmpR"
        />
      </g>
      <text
        x="804"
        y="404"
        textAnchor="middle"
        fill="#ffbe6b"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontSize="33"
        fontWeight="800"
        style={{ paintOrder: "stroke", stroke: "#071424", strokeWidth: 7 }}
      >
        HIGH HEAT
      </text>
      <text
        x="804"
        y="444"
        textAnchor="middle"
        fill="#ffe2b8"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontSize="24"
        fontWeight="600"
      >
        above 43°C
      </text>

      {/* Center Bridge Pill placed cleanly above the bilayers */}
      <g transform={`translate(540 520) scale(${0.85 + 0.15 * move(t, 36, 66)})`}>
        <rect
          x="-116"
          y="-28"
          width="232"
          height="56"
          rx="28"
          fill="#071324"
          stroke="#ffd264"
          strokeWidth="3.5"
        />
        <text
          x="0"
          y="9"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="'Segoe UI', Arial, sans-serif"
          fontSize="24"
          fontWeight="800"
        >
          SAME SENSOR
        </text>
      </g>
    </svg>
  );
};
