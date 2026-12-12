import React from "react";
import { waveCycle } from "../../animations/primitives";

export interface RecoveryShrimpProps {
  /** Frame counter driving leg paddle, antennae sway, and breathing micro-motion */
  frame: number;
  /** Snapper claw jaw opening in degrees (0 = shut, 55 = cocked open) */
  clawOpenDeg?: number;
  /** Toggle translucent mechanical plunger + socket overlay inside large claw */
  cutawayMode?: boolean;
  /** Highlight intensity 0..1 on the plunger & socket cutaway */
  plungerGlow?: number;
  /** Overall SVG scale */
  scale?: number;
  /** Facing direction (1 = facing right toward target, -1 = left) */
  facing?: 1 | -1;
}

/**
 * Stylized, moderately detailed articulated Alpheus pistol shrimp vector rig.
 * Features an asymmetric enlarged snapper claw with hinged dactylus + plunger,
 * segmented coral-orange exoskeleton, rim highlights, walking legs, and swept antennae.
 */
export const RecoveryShrimp: React.FC<RecoveryShrimpProps> = ({
  frame,
  clawOpenDeg = 0,
  cutawayMode = false,
  plungerGlow = 0,
  scale = 1,
  facing = 1,
}) => {
  const bobY = 3.5 * waveCycle(frame, 54);
  const tailFan = 5 * waveCycle(frame, 48, 0.8);
  const antennaWave1 = 6 * waveCycle(frame, 42);
  const antennaWave2 = -5 * waveCycle(frame, 36, 1.1);
  const legSwing = 8 * waveCycle(frame, 32);

  return (
    <svg
      width={720}
      height={440}
      viewBox="0 0 720 440"
      style={{
        overflow: "visible",
        transform: `scale(${scale * facing}, ${scale}) translateY(${bobY}px)`,
        filter: "drop-shadow(0 16px 24px rgba(2, 12, 24, 0.6))",
      }}
    >
      <defs>
        <linearGradient id="shrimpShell" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#ff7b47" />
          <stop offset="48%" stopColor="#e8532a" />
          <stop offset="100%" stopColor="#9e2a1b" />
        </linearGradient>
        <linearGradient id="shrimpBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd1a3" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="snapperClawGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="50%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
        <radialGradient id="cutawayCavity" cx="55%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#164e63" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#082f49" stopOpacity="0.98" />
        </radialGradient>
        <filter id="cyanSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Long swept sensory antennae */}
      <g fill="none" strokeLinecap="round" opacity={0.85}>
        <path
          d={`M 362 184 Q 445 ${110 + antennaWave1}, 590 ${78 + antennaWave1 * 1.4}`}
          stroke="#fdba74"
          strokeWidth={2.8}
        />
        <path
          d={`M 366 196 Q 470 ${145 + antennaWave2}, 625 ${132 + antennaWave2 * 1.3}`}
          stroke="#38bdf8"
          strokeWidth={2}
          strokeOpacity={0.65}
        />
      </g>

      {/* Walking legs (pereiopods) */}
      <g stroke="#c2410c" strokeWidth={6} strokeLinecap="round" fill="none">
        <path d={`M 235 268 L ${222 + legSwing * 0.4} 325 L ${242 + legSwing * 0.6} 360`} />
        <path d={`M 268 272 L ${258 - legSwing * 0.4} 330 L ${282 - legSwing * 0.6} 365`} />
        <path d={`M 302 270 L ${296 + legSwing * 0.5} 328 L ${322 + legSwing * 0.5} 362`} />
      </g>

      {/* Smaller feeder claw (non-snapping cheliped behind) */}
      <g opacity={0.88}>
        <path
          d="M 326 244 Q 368 272 405 264"
          stroke="#c2410c"
          strokeWidth={11}
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx={418} cy={262} rx={20} ry={10} fill="#ea580c" stroke="#431407" strokeWidth={2} />
      </g>

      {/* Segmented tail & uropod fan */}
      <g transform={`rotate(${tailFan}, 215, 232)`}>
        {/* Tail fan */}
        <ellipse cx={72} cy={244} rx={36} ry={13} transform="rotate(-18 72 244)" fill="#ea580c" stroke="#431407" strokeWidth={2.5} />
        <ellipse cx={74} cy={264} rx={38} ry={13} transform="rotate(14 74 264)" fill="#dc2626" stroke="#431407" strokeWidth={2.5} />
        <ellipse cx={64} cy={254} rx={34} ry={10} fill="#f97316" stroke="#431407" strokeWidth={2} />

        {/* Abdomen segments */}
        <path
          d="M 96 242 Q 130 202 182 195 L 188 265 Q 134 268 96 254 Z"
          fill="url(#shrimpShell)"
          stroke="#431407"
          strokeWidth={3}
        />
        <path d="M 122 213 Q 130 236 125 260" stroke="url(#shrimpBand)" strokeWidth={5} strokeLinecap="round" fill="none" />
        <path d="M 152 200 Q 160 230 156 263" stroke="url(#shrimpBand)" strokeWidth={5} strokeLinecap="round" fill="none" />
      </g>

      {/* Cephalothorax (carapace) */}
      <path
        d="M 176 196 Q 275 162 374 202 Q 382 245 344 274 Q 254 282 178 266 Z"
        fill="url(#shrimpShell)"
        stroke="#431407"
        strokeWidth={3.2}
      />
      {/* Fine overlapping shell plates; warm key with cool reef rim. */}
      <g fill="none" stroke="#ffb183" strokeWidth="1.4" opacity=".48">
        <path d="M192 211 Q261 181 354 213 M192 220 Q261 194 360 222 M192 231 Q261 209 356 235 M194 243 Q268 225 350 248"/>
        <path d="M103 241 116 252 M120 220 133 255 M150 211 166 257"/>
      </g>
      {/* Cyan moonlight rim light on carapace dorsal ridge */}
      <path
        d="M 190 202 Q 276 172 360 202"
        stroke="#7dd3fc"
        strokeWidth={3}
        strokeOpacity={0.55}
        fill="none"
        strokeLinecap="round"
      />
      {/* Exoskeleton band markings */}
      <path d="M 218 188 Q 228 228 220 269" stroke="url(#shrimpBand)" strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M 268 182 Q 280 225 272 272" stroke="url(#shrimpBand)" strokeWidth={6} strokeLinecap="round" fill="none" />

      {/* Hooded orbital eye */}
      <circle cx={346} cy={214} r={9} fill="#0f172a" stroke="#fbbf24" strokeWidth={2.5} />
      <circle cx={349} cy={211} r={2.6} fill="#ffffff" />

      {/* Oversized Asymmetric Snapping Claw */}
      <g transform="translate(345, 226)">
        {/* Carpus/arm link */}
        <path
          d="M -10 18 Q 22 30 56 20"
          stroke="#9a3412"
          strokeWidth={22}
          strokeLinecap="round"
          fill="none"
        />

        {/* Lower Propodus (main palm + fixed lower finger with plunger socket) */}
        <path
          d="M 42 6 C 72 -52, 165 -58, 224 -20 C 242 -8, 248 10, 272 8 C 292 7, 304 20, 294 34 C 266 56, 178 68, 86 58 C 52 54, 34 32, 42 6 Z"
          fill={cutawayMode ? "url(#cutawayCavity)" : "url(#snapperClawGrad)"}
          stroke={cutawayMode ? "#38bdf8" : "#431407"}
          strokeWidth={cutawayMode ? 3.5 : 3.5}
        />

        {/* Teal rim lighting on claw top */}
        {!cutawayMode && (
          <path
            d="M 60 -18 C 102 -46, 168 -44, 214 -18"
            stroke="#fed7aa"
            strokeWidth={3.5}
            strokeOpacity={0.65}
            fill="none"
            strokeLinecap="round"
          />
        )}

        {/* Socket recess inside fixed lower finger */}
        <path
          d="M 218 8 C 228 24, 250 26, 260 12"
          fill="#02131d"
          stroke={cutawayMode ? "#38bdf8" : "#7c2d12"}
          strokeWidth={cutawayMode ? 3.5 : 2.5}
        />
        {cutawayMode && (
          <circle
            cx={239}
            cy={16}
            r={12}
            fill="#38bdf8"
            fillOpacity={0.22 + 0.45 * plungerGlow}
            filter="url(#cyanSoftGlow)"
          />
        )}

        {/* Hinged Upper Dactylus (movable snapping hammer with tooth-like plunger) */}
        <g transform={`rotate(${-clawOpenDeg}, 202, -8)`}>
          <path
            d="M 192 -12 C 218 -38, 286 -34, 312 -4 C 316 4, 298 12, 274 8 C 260 6, 254 20, 240 20 C 228 20, 224 4, 206 4 Z"
            fill={cutawayMode ? "#0369a1" : "#f97316"}
            fillOpacity={cutawayMode ? 0.85 : 1}
            stroke={cutawayMode ? "#7dd3fc" : "#431407"}
            strokeWidth={3.2}
          />
          {/* Plunger tooth protruding down into socket */}
          <path
            d="M 230 5 L 235 22 Q 241 28 247 22 L 252 6 Z"
            fill={cutawayMode ? "#facc15" : "#fed7aa"}
            stroke={cutawayMode ? "#fef08a" : "#7c2d12"}
            strokeWidth={2}
            filter={plungerGlow > 0.2 ? "url(#cyanSoftGlow)" : undefined}
          />
        </g>
      </g>
    </svg>
  );
};
