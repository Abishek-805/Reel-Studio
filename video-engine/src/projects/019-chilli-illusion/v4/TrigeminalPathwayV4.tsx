import React from 'react';
import { Label } from '../../../components/StudioMaster';
import { arcPoint } from '../../../components/poseTrack';
import { CHILLI_V4_PALETTE, clamp01, lerp, smoothstep } from './ChilliPaletteV4';

interface TrigeminalPathwayV4Props {
  /**
   * 0.00..0.34: Oral terminal trigger (mouthFocus bright)
   * 0.34..0.68: Impulse sweeps mandibular tract -> trigeminal ganglion relay
   * 0.68..1.00: Cortex sensory folds ignite warm heat-alarm ripples (cortexFocus)
   */
  progress: number;
  showLabels?: boolean;
}

/**
 * Anatomical head/neck/shoulder cutaway (016-brain-freeze-v2 Nerves DNA) matching YoungBoyV4:
 * - Youthful curly crown & upturned profile contour
 * - Grounded shoulders extending smoothly into bottom vignette (fixes v3 chopped neck)
 * - Progressive landmark emphasis mouthFocus -> relayFocus -> cortexFocus
 */
export const TrigeminalPathwayV4: React.FC<TrigeminalPathwayV4Props> = ({
  progress,
  showLabels = true,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const p = clamp01(progress);

  const mouthFocus = 1 - smoothstep(0.45, 0.72, p) * 0.4;
  const relayTravel = smoothstep(0.18, 0.62, p);
  const relayFocus = smoothstep(0.32, 0.58, p);
  const cortexTravel = smoothstep(0.54, 0.86, p);
  const cortexFocus = smoothstep(0.72, 0.96, p);

  // Smooth impulse positions along oral->ganglion and ganglion->cortex tracts
  const oralToRelayPos = arcPoint([322, 822], [442, 795], [538, 700], relayTravel);
  const relayToCortexPos = arcPoint([538, 700], [575, 585], [612, 472], cortexTravel);

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#163f52" />
            <stop offset="52%" stopColor="#091d34" />
            <stop offset="100%" stopColor="#040b18" />
          </linearGradient>
          <radialGradient id={`${uid}-head-fill`} cx="45%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#1c4c63" />
            <stop offset="65%" stopColor="#0f283f" />
            <stop offset="100%" stopColor="#071324" />
          </radialGradient>
          <linearGradient id={`${uid}-shoulder-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2c243a" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#13192b" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#040b18" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`${uid}-cortex-glow`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#ffd77e" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#ff8938" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff8938" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-top-scrim`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0.88" />
            <stop offset="65%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0.32" />
            <stop offset="100%" stopColor={CHILLI_V4_PALETTE.topScrim} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill={`url(#${uid}-bg)`} />
        <rect x={0} y={0} width={1080} height={290} fill={`url(#${uid}-top-scrim)`} />

        {/* Backlit Youthful Curly Hair Crown & Bust Silhouette (fades seamlessly with zero bottom cut line) */}
        <g>
          <path
            d="M 190 1640 L 210 1380
               C 254 1110, 355 1020, 446 974
               L 452 895
               C 380 886, 326 862, 314 824
               L 318 796
               L 290 785
               L 322 762
               C 302 745, 294 720, 316 694
               L 254 656
               C 242 642, 246 624, 272 608
               L 304 548
               C 295 450, 348 378, 410 340
               C 448 258, 578 242, 675 276
               C 768 308, 845 385, 855 495
               C 864 605, 804 712, 742 784
               L 740 970
               C 825 1018, 922 1095, 965 1380
               L 975 1640"
            fill={`url(#${uid}-head-fill)`}
            stroke="#58b9c7"
            strokeOpacity={0.34}
            strokeWidth={3.5}
          />

          {/* Subtle Youthful Curly Crown Hint + Grounded Sweater Collar Fade (no bottom frame line) */}
          <path
            d="M 380 390 C 425 322, 520 296, 615 314 C 695 330, 765 398, 782 490 C 724 445, 620 412, 488 424 C 425 430, 392 415, 380 390 Z"
            fill="#321e39"
            opacity={0.78}
          />
          <path
            d="M 436 968 Q 595 1025, 748 966 C 835 1024, 925 1115, 965 1380 L 975 1640 L 180 1640 L 210 1380 C 254 1115, 348 1020, 436 968 Z"
            fill={`url(#${uid}-shoulder-fade)`}
          />

          {/* Expressive Side-Profile Eye & Brow (016 DNA) */}
          <g transform="translate(384, 578)">
            <path d="M -26 -24 Q 4 -38, 34 -22" fill="none" stroke="#8ad5df" strokeOpacity={0.65} strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={6} cy={0} rx={17} ry={13} fill="#e8fbfd" opacity={0.85} />
            <circle cx={0} cy={1} r={8} fill="#1b5963" />
            <circle cx={-3} cy={-2} r={2.5} fill="#ffffff" />
          </g>
        </g>

        {/* Brain Cerebrum & Stem Folds (anatomical inner map) */}
        <g transform="translate(595, 486)">
          <path
            d="M -165 20
               C -175 -78, -95 -144, 15 -142
               C 122 -140, 194 -64, 184 36
               C 178 96, 128 134, 64 134
               C 20 134, -8 106, -34 106
               C -98 106, -158 84, -165 20 Z"
            fill="#19445b"
            stroke="#6ad0dc"
            strokeOpacity={0.35}
            strokeWidth={2.5}
          />
          {/* Subtle gyri folds */}
          <g stroke="#6ed7e4" strokeOpacity={0.28} strokeWidth={3} fill="none" strokeLinecap="round">
            <path d="M -112 -22 C -74 -58, -16 -52, 8 -18" />
            <path d="M 18 -68 C 72 -84, 128 -44, 118 8" />
            <path d="M -92 44 C -42 66, 26 52, 54 20" />
          </g>
          {/* Sensory cortex hotspot responding ONLY as signal arrives */}
          <circle cx={14} cy={-16} r={lerp(24, 96, cortexFocus)} fill={`url(#${uid}-cortex-glow)`} opacity={cortexFocus} />
          {cortexFocus > 0.15 && (
            <>
              <circle
                cx={14}
                cy={-16}
                r={lerp(24, 126, (p * 2.2) % 1)}
                fill="none"
                stroke={CHILLI_V4_PALETTE.amberAlert}
                strokeOpacity={(1 - ((p * 2.2) % 1)) * 0.72 * cortexFocus}
                strokeWidth={3.5}
              />
              <circle
                cx={14}
                cy={-16}
                r={lerp(24, 95, (p * 2.2 + 0.5) % 1)}
                fill="none"
                stroke="#ffd885"
                strokeOpacity={(1 - ((p * 2.2 + 0.5) % 1)) * 0.58 * cortexFocus}
                strokeWidth={3}
              />
            </>
          )}
        </g>

        {/* Oral Cavity & Tongue Nerve Terminal Cluster */}
        <g>
          <path d="M 294 790 C 344 786, 405 796, 428 820 C 398 845, 336 844, 294 790 Z" fill="#8c3245" opacity={0.8} />
          {/* Oral lingual fiber branches */}
          <g stroke={CHILLI_V4_PALETTE.amberAlert} strokeOpacity={0.4 + mouthFocus * 0.5} strokeWidth={3.5} fill="none" strokeLinecap="round">
            <path d="M 322 822 C 385 818, 468 775, 538 700" />
            <path d="M 352 805 C 398 800, 465 765, 538 700" strokeOpacity={0.28 + mouthFocus * 0.4} strokeWidth={2.5} />
            <path d="M 338 838 C 402 835, 480 785, 538 700" strokeOpacity={0.25 + mouthFocus * 0.35} strokeWidth={2.5} />
          </g>
          {/* Active tongue sensory glowing focal dot */}
          <circle cx={322} cy={822} r={14} fill={CHILLI_V4_PALETTE.amberAlert} opacity={0.35 * mouthFocus} />
          <circle cx={322} cy={822} r={6.5} fill="#fff3c4" opacity={0.9 * mouthFocus} />
        </g>

        {/* Ascending Trigeminal Ganglion -> Cortex Pathway */}
        <path
          d="M 538 700 Q 575 585, 612 472"
          fill="none"
          stroke={CHILLI_V4_PALETTE.amberAlert}
          strokeOpacity={0.28 + relayFocus * 0.58}
          strokeWidth={4.5}
          strokeLinecap="round"
        />

        {/* Trigeminal Ganglion Relay Node */}
        <g transform="translate(538, 700)">
          <circle cx={0} cy={0} r={28} fill={CHILLI_V4_PALETTE.amberAlert} opacity={0.18 + relayFocus * 0.34} />
          <circle cx={0} cy={0} r={13} fill="#46a3b5" stroke="#c4f8ff" strokeWidth={2.5} />
          <circle cx={0} cy={0} r={7} fill={CHILLI_V4_PALETTE.amberAlert} opacity={relayFocus} />
        </g>

        {/* Smooth Traveling Signal Pulses (zero jagged lightning!) */}
        {relayTravel > 0.02 && relayTravel < 0.99 && (
          <g transform={`translate(${oralToRelayPos[0]}, ${oralToRelayPos[1]})`}>
            <circle cx={0} cy={0} r={22} fill={CHILLI_V4_PALETTE.amberAlert} opacity={0.35} />
            <circle cx={0} cy={0} r={9} fill="#fff6d4" />
          </g>
        )}
        {cortexTravel > 0.02 && cortexTravel < 0.99 && (
          <g transform={`translate(${relayToCortexPos[0]}, ${relayToCortexPos[1]})`}>
            <circle cx={0} cy={0} r={24} fill={CHILLI_V4_PALETTE.amberAlert} opacity={0.4} />
            <circle cx={0} cy={0} r={10} fill="#fff6d4" />
          </g>
        )}
      </svg>

      {showLabels && (
        <>
          <Label text="Oral nerves" x={295} y={760} toX={324} toY={820} />
          <Label text="Trigeminal relay" x={975} y={615} toX={556} toY={692} />
          {cortexFocus > 0.25 && (
            <Label text="Brain heat alarm" x={975} y={345} toX={648} toY={446} />
          )}
        </>
      )}
    </div>
  );
};
