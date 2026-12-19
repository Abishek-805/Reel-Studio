import React from "react";
import { move } from "../../../components/filmMotion";

const N = (n: number) => Array.from({ length: n }, (_, i) => i);
const { sin } = Math;

export interface TrigeminalNervePathwayProps {
  /** Local frame inside Scene 5 (0..104) */
  t: number;
}

/**
 * Scene 5: Backlit deep-navy anatomical head cutaway matching 016-brain-freeze-v2 DNA
 * adapted to the young boy's profile silhouette. Shows oral nerve endings firing along the
 * lingual/mandibular branch into a trigeminal ganglion relay node and up to the sensory cortex.
 */
export const TrigeminalNervePathway: React.FC<TrigeminalNervePathwayProps> = ({ t }) => {
  const tongueFire = move(t, 4, 24);
  const leg1 = move(t, 12, 52);
  const relayHit = move(t, 46, 62);
  const leg2 = move(t, 52, 86);
  const cortexHit = move(t, 76, 102);

  const zoom = 0.96 + 0.14 * move(t, 0, 96);
  const panX = 35 * move(t, 36, 92);
  const panY = 55 * move(t, 36, 92);

  const branch1 = "M295 965Q455 985 452 876T628 776";
  const branch2 = "M628 776Q776 742 752 630Q728 530 572 482";

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="v3NeuralBg" x1="0.1" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#102745" />
          <stop offset="52%" stopColor="#1d5880" />
          <stop offset="100%" stopColor="#0f132e" />
        </linearGradient>
        <radialGradient id="v3WarnGlow" cx="0.5" cy="0.5" r="0.55">
          <stop offset="0%" stopColor="#fffbc2" />
          <stop offset="48%" stopColor="#ff8924" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ff3322" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1080" height="1920" fill="url(#v3NeuralBg)" />

      {/* Concentric resonance rings centered around trigeminal relay */}
      {N(10).map((i) => (
        <circle
          key={i}
          cx="628"
          cy="776"
          r={88 + i * 74 + t * 0.15}
          stroke="#7fdbed"
          strokeOpacity="0.11"
          fill="none"
          strokeWidth="2.5"
        />
      ))}

      <g transform={`translate(${520 + panX} ${710 + panY}) scale(${zoom}) translate(-520 -770)`}>
        {/* Youthful Boy Profile Silhouette (curly boyish crown + softer jaw) */}
        <path
          d="M770 1235L724 1015Q960 760 886 550Q878 440 790 398Q716 320 605 344Q504 316 410 374Q310 388 280 510L266 675L182 806Q154 854 254 876L248 942L268 1018Q252 1132 380 1142L470 1138L486 1238"
          fill="#174765"
          stroke="#85e0e6"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        {/* Profile eye */}
        <path d="M272 716Q340 644 404 722Q338 764 272 716" fill="#e4fcfa" />
        <circle cx="324" cy="710" r="29" fill="#10344c" />

        {/* Mouth cavity & Tongue */}
        <path d="M250 946Q424 874 470 1024Q304 1042 250 988" fill="#101f39" />
        <path d="M254 994Q326 948 448 1008" stroke="#f6908b" strokeWidth="28" fill="none" strokeLinecap="round" />
        <path d="M248 946Q298 914 398 944" fill="none" stroke="#8afaff" strokeWidth="11" strokeLinecap="round" />

        {/* Sculpted Brain Cortex */}
        <path
          d="M396 536Q412 428 528 442Q640 388 712 456Q884 466 854 642Q844 714 738 698L538 650Q396 648 396 536"
          fill="#965068"
          stroke="#ffb5ae"
          strokeWidth="9"
        />
        {N(5).map((i) => (
          <path
            key={i}
            d={`M${442 + i * 78} ${528 - 36 * sin(i)}q42 -60 58 0t-20 74`}
            stroke="#e0888e"
            strokeWidth="16"
            fill="none"
            strokeLinecap="round"
          />
        ))}

        {/* Inactive Background Nerve Fiber Tracts */}
        <path d={branch1} stroke="#092137" strokeWidth="36" fill="none" strokeLinecap="round" />
        <path d={branch2} stroke="#092137" strokeWidth="36" fill="none" strokeLinecap="round" />
        {/* Secondary facial sensory branches for anatomical grounding */}
        <path
          d="M628 776Q472 678 320 605 M628 776Q488 770 368 805"
          stroke="#10344e"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
        />

        {/* Active Traveling Signal Along Leg 1 (Tongue -> Trigeminal Relay) */}
        <path
          d={branch1}
          stroke="#ffbd50"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - leg1}
        />
        <path
          d={branch1}
          stroke="#ffffff"
          strokeWidth="22"
          fill="none"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="0.06 1"
          strokeDashoffset={-((t * 0.032) % 1)}
          opacity={leg1}
        />

        {/* Active Traveling Signal Along Leg 2 (Trigeminal Relay -> Cortex) */}
        <path
          d={branch2}
          stroke="#ff963c"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - leg2}
        />
        <path
          d={branch2}
          stroke="#ffffff"
          strokeWidth="22"
          fill="none"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="0.06 1"
          strokeDashoffset={-((Math.max(0, t - 48) * 0.035) % 1)}
          opacity={leg2}
        />

        {/* Oral Tongue Receptor Activation Glow */}
        <circle cx="295" cy="965" r={48 * tongueFire} fill="url(#v3WarnGlow)" />

        {/* Trigeminal Ganglion Relay Node */}
        <circle
          cx="628"
          cy="776"
          r={30 + 12 * relayHit}
          fill="#ffdf8e"
          stroke="#092137"
          strokeWidth="9"
        />
        <circle cx="628" cy="776" r={16 * relayHit} fill="#ffffff" opacity={0.85} />

        {/* Cortex Warning Ripples (no literal flames or lightning!) */}
        {cortexHit > 0.05 && (
          <g>
            {[0, 1, 2].map((i) => {
              const p = ((t * 0.035 + i * 0.33) % 1) * cortexHit;
              return (
                <circle
                  key={i}
                  cx="572"
                  cy="482"
                  r={36 + 135 * p}
                  fill="none"
                  stroke="#ffe583"
                  strokeWidth="6"
                  opacity={(1 - p) * cortexHit * 0.85}
                />
              );
            })}
            <circle cx="572" cy="482" r={116 * cortexHit} fill="url(#v3WarnGlow)" />
          </g>
        )}
      </g>

      {/* Clean Label Safely Below Neck & Above Caption Zone */}
      <text
        x="540"
        y="1232"
        textAnchor="middle"
        fill="#fff4dd"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontSize="32"
        fontWeight="700"
        style={{ paintOrder: "stroke", stroke: "#081929", strokeWidth: 8 }}
      >
        Trigeminal nerve relay (simplified)
      </text>
    </svg>
  );
};
