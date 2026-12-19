import React from "react";

const N = (n: number) => Array.from({ length: n }, (_, i) => i);

export interface TRPV1VectorCutawayProps {
  /** Frame counter driving gentle lipid drift & ion stream */
  frame?: number;
  /** 0 = closed pore, 1 = activated dilated channel */
  gateOpen?: number;
  /** 0 = capsaicin approaching pocket, 1 = capsaicin docked into pocket */
  capsaicinDocked?: number;
  /** Toggle clean TRPV1/Capsaicin/Ion scientific pointer labels */
  showLabels?: boolean;
}

/**
 * Dimensional UnknownEnergy vector biological cutaway of a tetrameric TRPV1 ion channel
 * embedded in an organic phospholipid bilayer (010-popcorn Inside + 017-bread Micro +
 * 012-gum Inside + 016-brain-freeze Nerves cohesive visual DNA — zero metallic 3D CAD).
 */
export const TRPV1VectorCutaway: React.FC<TRPV1VectorCutawayProps> = ({
  frame = 0,
  gateOpen = 0.88,
  capsaicinDocked = 1,
  showLabels = true,
}) => {
  const spread = 16 * gateOpen;
  const capX = 322 + 92 * capsaicinDocked;
  const capY = 936 - 24 * capsaicinDocked;
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.14);

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        {/* Deep cellular membrane environment matching Popcorn/Onion/Bread Micro */}
        <radialGradient id="ueBioBg" cx="0.48" cy="0.46" r="0.72">
          <stop offset="0%" stopColor="#1b4d5d" />
          <stop offset="52%" stopColor="#102944" />
          <stop offset="100%" stopColor="#071226" />
        </radialGradient>
        <radialGradient id="uePoreGlow" cx="0.5" cy="0.48" r="0.55">
          <stop offset="0%" stopColor="#ffdb78" stopOpacity="0.62" />
          <stop offset="45%" stopColor="#ff7338" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#102944" stopOpacity="0" />
        </radialGradient>

        {/* Multi-lobed organic TRPV1 subunit shading matching UnknownEnergy jewel gradients */}
        <radialGradient id="ueSubunitOuter" cx="0.28" cy="0.24" r="0.82">
          <stop offset="0%" stopColor="#9af7f0" />
          <stop offset="35%" stopColor="#32948f" />
          <stop offset="78%" stopColor="#145360" />
          <stop offset="100%" stopColor="#092438" />
        </radialGradient>
        <radialGradient id="ueSubunitInner" cx="0.32" cy="0.22" r="0.82">
          <stop offset="0%" stopColor="#d1ffff" />
          <stop offset="42%" stopColor="#4ec2ba" />
          <stop offset="86%" stopColor="#196672" />
          <stop offset="100%" stopColor="#0d2e42" />
        </radialGradient>
        <radialGradient id="ueLipidHead" cx="0.31" cy="0.24" r="0.78">
          <stop offset="0%" stopColor="#fff4be" />
          <stop offset="42%" stopColor="#f3ae57" />
          <stop offset="84%" stopColor="#a74e26" />
          <stop offset="100%" stopColor="#5a241a" />
        </radialGradient>
        <radialGradient id="ueCapsaicinHead" cx="0.32" cy="0.24" r="0.78">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="38%" stopColor="#ffb83e" />
          <stop offset="78%" stopColor="#ef4823" />
          <stop offset="100%" stopColor="#7a1521" />
        </radialGradient>
        <radialGradient id="ueIonOrb" cx="0.32" cy="0.26" r="0.76">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="38%" stopColor="#ffe587" />
          <stop offset="85%" stopColor="#f88e1e" />
          <stop offset="100%" stopColor="#b9481c" />
        </radialGradient>
      </defs>

      {/* Cellular Background + Undulating Organic Tissue Strands (017-bread Micro DNA) */}
      <rect width="1080" height="1920" fill="url(#ueBioBg)" />
      {N(10).map((i) => (
        <path
          key={`wave-${i}`}
          d={`M-80 ${240 + i * 165}q300 ${85 * Math.sin(i + frame * 0.015)} 620 10t620 -15`}
          fill="none"
          stroke="#6cdbd6"
          strokeWidth={6 + (i % 4) * 2}
          opacity="0.09"
        />
      ))}
      {/* Concentric nerve resonance ripples near bottom sensory exit (016-brain-freeze Nerves DNA) */}
      {N(5).map((i) => (
        <circle
          key={`ring-${i}`}
          cx="540"
          cy="1180"
          r={160 + i * 125}
          fill="none"
          stroke="#7ee8ed"
          strokeWidth="3"
          opacity={0.07 + 0.03 * Math.sin(frame * 0.06 + i)}
        />
      ))}

      {/* Warm Intracellular Pore Glow */}
      <circle cx="540" cy="870" r={310 + 18 * pulse} fill="url(#uePoreGlow)" />

      {/* Organic Phospholipid Bilayer Wings (Outer & Inner Leaflets with Curvy Tails) */}
      {[
        { startX: 28, count: 6, side: -1 },
        { startX: 774, count: 6, side: 1 },
      ].map((wing, wIdx) => (
        <g key={`wing-${wIdx}`}>
          {N(wing.count).map((i) => {
            const x = wing.startX + i * 50;
            const curveY = 768 + Math.sin(i * 0.7 + frame * 0.03) * 7 + (wIdx === 0 ? -i * 3 : (wing.count - i) * 3);
            const thick = 212;
            return (
              <g key={`lip-${wIdx}-${i}`} transform={`translate(${x} ${curveY})`}>
                {/* Curved hydrophobic tail pair */}
                <path
                  d={`M-7 16q${-6 * wing.side} ${thick * 0.35} 0 ${thick * 0.72}t0 ${thick * 0.16} M7 16q${8 * wing.side} ${thick * 0.42} 0 ${thick * 0.78}`}
                  fill="none"
                  stroke="#de9b62"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  opacity="0.62"
                />
                {/* Outer leaflet head */}
                <circle r="22" fill="url(#ueLipidHead)" stroke="#ffe5a3" strokeWidth="3" />
                <circle cx="-6" cy="-7" r="5" fill="#fffce8" opacity="0.82" />
                {/* Inner leaflet head */}
                <circle cy={thick} r="22" fill="url(#ueLipidHead)" stroke="#ffe5a3" strokeWidth="3" />
                <circle cx="-6" cy={thick - 7} r="5" fill="#fffce8" opacity="0.72" />
              </g>
            );
          })}
        </g>
      ))}

      {/* Back TRPV1 Subunits framing the Interior Pore Tunnel */}
      <g>
        {/* Back-left subunit lobe */}
        <path
          d={`M${438 - spread * 0.5} 628C374 624 352 728 364 868C372 978 394 1114 454 1126C504 1134 522 1038 518 896C514 756 502 634 ${438 - spread * 0.5} 628Z`}
          fill="url(#ueSubunitOuter)"
          stroke="#7be8de"
          strokeWidth="5"
          opacity="0.92"
        />
        {/* Back-right subunit lobe */}
        <path
          d={`M${642 + spread * 0.5} 628C578 634 566 756 562 896C558 1038 576 1134 626 1126C686 1114 708 978 716 868C728 728 706 624 ${642 + spread * 0.5} 628Z`}
          fill="url(#ueSubunitOuter)"
          stroke="#7be8de"
          strokeWidth="5"
          opacity="0.92"
        />
      </g>

      {/* Bright Open Central Ion Pore Lumen */}
      <ellipse
        cx="540"
        cy="868"
        rx={46 + spread * 1.4}
        ry="236"
        fill="#193d54"
        stroke="#ffd478"
        strokeWidth="4"
        opacity="0.88"
      />
      <ellipse cx="540" cy="868" rx={24 + spread * 0.9} ry="210" fill="#ffae42" opacity="0.22" />

      {/* Controlled Flowing Positive Ions (Na+ / Ca2+) Entering Through Open Channel */}
      {N(8).map((i) => {
        const u = ((frame * 0.017 + i * 0.125) % 1);
        const y = 500 + u * 780;
        const funnel = y < 650 || y > 1090 ? 110 : 22;
        const x = 540 + Math.sin(i * 2.3 + u * 4.2) * funnel;
        const r = 16 + (i % 3) * 3;
        return (
          <g key={`ion-${i}`} transform={`translate(${x} ${y})`}>
            <circle r={r + 12} fill="#ffbd44" opacity="0.16" />
            <circle r={r} fill="url(#ueIonOrb)" stroke="#fff7c7" strokeWidth="3" />
            <circle cx={-r * 0.32} cy={-r * 0.34} r={r * 0.28} fill="#ffffff" />
            {/* Tiny subtle '+' charge mark inside center ions for instant clarity */}
            <path d="M-4 0H4 M0 -4V4" stroke="#722312" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
          </g>
        );
      })}

      {/* Foreground Left & Right Organic Sculpted Protein Subunits (4th-subunit cutaway reveals pore + pocket) */}
      <g transform={`translate(${-spread} 0)`}>
        {/* Outer S1-S4 helical domain + carved Vanilloid Pocket */}
        <path
          d="M364 656C296 664 268 744 274 824C280 874 334 872 346 914C358 956 292 982 292 1044C292 1126 350 1168 418 1148C466 1134 480 1030 474 912C468 784 440 648 364 656Z"
          fill="url(#ueSubunitInner)"
          stroke="#b6fff7"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Inner biological lobe ridge highlight */}
        <path
          d="M320 710Q296 774 308 824 M424 696Q448 808 446 960"
          fill="none"
          stroke="#eaffff"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Lower Ankyrin cytoplasmic foot */}
        <path
          d="M312 1084C292 1152 332 1218 394 1210C444 1204 470 1156 450 1106Z"
          fill="url(#ueSubunitOuter)"
          stroke="#7be8de"
          strokeWidth="4.5"
        />
      </g>

      <g transform={`translate(${spread} 0)`}>
        {/* Foreground Right Organic Subunit */}
        <path
          d="M716 656C640 648 612 784 606 912C600 1030 614 1134 662 1148C730 1168 788 1126 788 1044C788 948 796 812 790 744C784 684 762 662 716 656Z"
          fill="url(#ueSubunitInner)"
          stroke="#b6fff7"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M652 700Q628 828 632 986 M746 716Q768 794 760 896"
          fill="none"
          stroke="#eaffff"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.52"
        />
        <path
          d="M628 1106C610 1156 636 1204 686 1210C748 1218 788 1152 768 1084Z"
          fill="url(#ueSubunitOuter)"
          stroke="#7be8de"
          strokeWidth="4.5"
        />
      </g>

      {/* Docked Organic Capsaicin Molecule nestled cleanly inside Left Vanilloid Pocket */}
      <g transform={`translate(${capX} ${capY}) rotate(-18)`}>
        {/* Warm lock highlight aura */}
        <circle r="74" fill="#ffaa3c" opacity={0.22 * capsaicinDocked} />
        {/* Hydrocarbon tail segments */}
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
        {/* Vanilloid hexagon aromatic ring (inspired by 013-apple hexagonal molecule style) */}
        <path
          d="M-14 -34L22 -34L40 0L22 34L-14 34L-32 0Z"
          fill="url(#ueCapsaicinHead)"
          stroke="#fff2c2"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <circle cx="-2" cy="-12" r="7" fill="#ffffff" opacity="0.72" />
      </g>

      {/* Clean UnknownEnergy Biological Pointer Callouts (matches 010-popcorn 'Starch' DNA) */}
      {showLabels ? (
        <g>
          {/* TRPV1 channel pointer */}
          <line
            x1="676"
            y1="712"
            x2="736"
            y2="462"
            stroke="#fff7e2"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="676" cy="712" r="9" fill="#9cf8ef" stroke="#0b2438" strokeWidth="3" />
          <text
            x="556"
            y="404"
            fill="#ffffff"
            fontFamily="'Segoe UI', Arial, sans-serif"
            fontSize="44"
            fontWeight="800"
            style={{ paintOrder: "stroke", stroke: "#081929", strokeWidth: 10 }}
          >
            TRPV1
          </text>
          <text
            x="556"
            y="446"
            fill="#b6f3ed"
            fontFamily="'Segoe UI', Arial, sans-serif"
            fontSize="28"
            fontWeight="600"
            style={{ paintOrder: "stroke", stroke: "#081929", strokeWidth: 8 }}
          >
            heat-sensitive receptor
          </text>

          {/* Capsaicin molecule pointer */}
          <line
            x1="398"
            y1="934"
            x2="262"
            y2="1308"
            stroke="#ffce6e"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="398" cy="934" r="9" fill="#ffc24c" stroke="#0b2438" strokeWidth="3" />
          <text
            x="162"
            y="1356"
            fill="#ffd06b"
            fontFamily="'Segoe UI', Arial, sans-serif"
            fontSize="42"
            fontWeight="800"
            style={{ paintOrder: "stroke", stroke: "#081929", strokeWidth: 10 }}
          >
            Capsaicin
          </text>
        </g>
      ) : null}
    </svg>
  );
};
