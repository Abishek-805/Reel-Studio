import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  easeInOutCubic,
  easeOutExpo,
  springProgress,
  waveCycle,
} from "../../animations/primitives";
import { AnatomicalCallout } from "../../components/AnatomicalCallout";
import { ArticulatedCrocodile } from "../../components/ArticulatedCrocodile";

export const Scene2PalatalValve: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Beat A (0..165): 90% submerged + nictitating membrane sweep
  // Beat B (165..371): Zoom into anatomical cutaway of jaw opening & palatal valve sealing throat
  const cutawayTransition = interpolate(frame, [155, 185], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const bgShift = interpolate(frame, [0, durationInFrames], [0, -65]);
  const nictitatingSweep = interpolate(frame, [38, 86, 132], [0, 1, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  // Jaw opens underwater in Beat B while palatal valve seals throat
  const jawOpenAngle = interpolate(frame, [185, 250, 355], [2, 24, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const valveSealAngle = interpolate(frame, [185, 232], [-36, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const airPulse = (frame % 42) / 42;
  const headerPop = springProgress(frame, fps, 0, 18, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#031018", overflow: "hidden" }}>
      {/* ComfyUI Deep Underwater Abyss Layer */}
      <AbsoluteFill style={{ scale: 1.12, translate: `0px ${bgShift}px` }}>
        <Img
          src={staticFile("crocodile-hidden-abilities/underwater_abyss_bg.png")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(3,16,24,0.55) 0%, rgba(4,24,34,0.38) 55%, rgba(2,10,16,0.82) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* BEAT A: 90% Submerged Predator + Nictitating Goggle Membrane */}
      <AbsoluteFill style={{ opacity: 1 - cutawayTransition }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs>
            <linearGradient id="s2WaterLine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#072b38" stopOpacity="0.54" />
              <stop offset="100%" stopColor="#020c12" stopOpacity="0.82" />
            </linearGradient>
          </defs>

          {/* Articulated crocodile: eyes at y~799 and nostril at y~836 breaking 840px waterline */}
          <ArticulatedCrocodile
            translateY={-158 + 5 * waveCycle(frame, 55)}
            nictitatingSweep={nictitatingSweep}
            showLimbs
          />

          {/* Semi-transparent underwater tint over submerged 90% body */}
          <rect x={0} y={840} width={1080} height={1080} fill="url(#s2WaterLine)" />
          <path
            d={`M -40 840 Q ${270 + 25 * waveCycle(frame, 60)} 826 540 840 T 1120 836`}
            fill="none"
            stroke="#5eead4"
            strokeWidth={4}
            strokeOpacity={0.85}
          />
          {/* Subtle air-surface ring highlighting dorsal nostril above waterline */}
          <ellipse
            cx={894}
            cy={836 + 5 * waveCycle(frame, 55)}
            rx={26}
            ry={14}
            fill="none"
            stroke="#38bdf8"
            strokeOpacity={0.65}
            strokeWidth={2.5}
          />
        </svg>

        {/* 90% Submerged Stat Badge */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 470,
            backgroundColor: "rgba(4, 16, 24, 0.9)",
            border: "2px solid #5eead4",
            borderRadius: 18,
            padding: "16px 24px",
          }}
        >
          <div style={{ fontSize: 52, fontWeight: 900, color: "#facc15", fontFamily: "system-ui, sans-serif" }}>
            90%
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#e2e8f0", fontFamily: "system-ui, sans-serif" }}>
            Body hidden underwater
          </div>
        </div>

        <AnatomicalCallout
          anchorX={547}
          anchorY={799}
          cardX={460}
          cardY={470}
          cardWidth={370}
          title="Periscope Eye & Goggle"
          subtitle="Third eyelid protects vision underwater"
          startFrame={18}
          endFrame={165}
          accentColor="#facc15"
        />
      </AbsoluteFill>

      {/* BEAT B: Anatomical Palatal Valve Cutaway */}
      <AbsoluteFill style={{ opacity: cutawayTransition }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs>
            <radialGradient id="s2RadialBackdrop" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#041520" stopOpacity="0.92" />
              <stop offset="72%" stopColor="#04131c" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#031018" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cutawayBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#264332" />
              <stop offset="55%" stopColor="#172c21" />
              <stop offset="100%" stopColor="#0d1c15" />
            </linearGradient>
            <linearGradient id="s2ValveMuscle" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="45%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
            <linearGradient id="s2Tooth" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="s2FadeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="9%" stopColor="black" />
              <stop offset="25%" stopColor="white" />
              <stop offset="100%" stopColor="white" />
            </linearGradient>
            <mask id="s2LeftFade" maskUnits="userSpaceOnUse" x={0} y={550} width={1080} height={820}>
              <rect x={0} y={550} width={1080} height={820} fill="url(#s2FadeGrad)" />
            </mask>
          </defs>

          <ellipse cx={500} cy={955} rx={460} ry={365} fill="url(#s2RadialBackdrop)" />

          <g mask="url(#s2LeftFade)">
            {/* Throat / Trachea Airway (Behind Palatal Valve) */}
            <path
              d="M 105 928 C 225 928, 295 948, 324 1004 L 326 1255 L 222 1255 L 218 1044 C 206 1012, 184 1002, 105 1002 Z"
              fill="#07222e"
              stroke="#38bdf8"
              strokeOpacity={0.75}
              strokeWidth={2.5}
            />

            {/* Organic Upper Skull & Cranial Cross-Section */}
            <path
              d="M 95 768 C 215 708, 342 666, 446 728 C 495 756, 560 778, 672 794 C 756 806, 822 806, 862 808 C 898 812, 912 850, 886 882 C 864 902, 745 906, 424 898 C 368 870, 314 880, 272 912 L 95 908 Z"
              fill="url(#cutawayBg)"
              stroke="#5eead4"
              strokeOpacity={0.8}
              strokeWidth={2.8}
            />
          {/* Subtle upper palatal mucosa / cranial highlight */}
          <path
            d="M 432 886 Q 645 894 856 886"
            fill="none"
            stroke="#94a3b8"
            strokeOpacity={0.38}
            strokeWidth={4}
            strokeLinecap="round"
          />

          {/* Nasal Airway Canal (Nostril -> Behind Valve) */}
          <path
            d="M 852 824 Q 650 842 420 860 Q 310 870 272 955"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={16}
            strokeLinecap="round"
            strokeOpacity={0.28}
          />
          {/* Animated Oxygen Flow Pulse */}
          <path
            d="M 852 824 Q 650 842 420 860 Q 310 870 272 955 L 272 1225"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={5.5}
            strokeDasharray="24 22"
            strokeDashoffset={-airPulse * 140}
            strokeLinecap="round"
          />

          {/* Sculpted Dorsal Nostril & Eye with Brow Crest */}
          <ellipse cx={854} cy={818} rx={17} ry={10} fill="#06120c" stroke="#38bdf8" strokeWidth={2.4} />
          <path
            d="M 380 758 Q 412 710 452 732 Q 460 755 436 772 Z"
            fill="#2c4e38"
            stroke="#0e1e13"
            strokeWidth={2.5}
          />
          <ellipse cx={418} cy={748} rx={19} ry={15} fill="#facc15" stroke="#0b170f" strokeWidth={2.5} />
          <ellipse cx={419} cy={748} rx={3.4} ry={12} fill="#040806" />
          <circle cx={413} cy={743} r={3} fill="#ffffff" opacity={0.85} />

          {/* Upper Jaw Conical Teeth */}
          {[492, 558, 622, 688, 752, 810].map((tx, i) => (
            <path
              key={i}
              d={`M ${tx} 898 Q ${tx + 7} ${924 - (i % 2) * 5} ${tx + 14} 898 Z`}
              fill="url(#s2Tooth)"
              stroke="#64748b"
              strokeWidth={1}
            />
          ))}

          {/* Lower Jaw Opening Underwater + Soft Tongue Floor */}
          <g transform={`rotate(${jawOpenAngle}, 340, 955)`}>
            <path
              d="M 95 962 C 195 954, 295 956, 350 960 C 520 966, 710 946, 848 928 C 882 930, 886 962, 858 980 C 715 1022, 490 1034, 338 1028 L 95 1022 Z"
              fill="#203b2a"
              stroke="#5eead4"
              strokeOpacity={0.78}
              strokeWidth={2.8}
            />
            {/* Fleshy Tongue Cushion */}
            <path
              d="M 358 962 C 470 942, 660 944, 780 944 C 720 966, 510 976, 358 972 Z"
              fill="#be123c"
              fillOpacity={0.55}
            />
            {/* Sculpted Conical Lower Teeth */}
            {[462, 524, 584, 646, 706, 766, 820].map((tx, i) => (
              <path
                key={i}
                d={`M ${tx} 944 Q ${tx + 8} ${914 + (i % 2) * 4} ${tx + 16} 942 Z`}
                fill="url(#s2Tooth)"
                stroke="#64748b"
                strokeWidth={1}
              />
            ))}
          </g>

          {/* Animated Water Droplets Entering Open Mouth & Deflecting */}
          {[0, 1, 2].map((idx) => {
            const p = ((frame + idx * 14) % 45) / 45;
            const dx = interpolate(p, [0, 0.7, 1], [820, 415, 445]);
            const dy = interpolate(p, [0, 0.7, 1], [910 + idx * 12, 925, 995]);
            return (
              <circle
                key={idx}
                cx={dx}
                cy={dy}
                r={6.5}
                fill="#38bdf8"
                opacity={0.9 * (1 - p * 0.6)}
              />
            );
          })}

          {/* Muscular Palatal Valve Hinged at Base of Tongue Sealing Throat */}
          <g transform={`rotate(${valveSealAngle}, 355, 975)`}>
            <path
              d="M 326 986 C 316 932, 336 882, 366 882 C 392 884, 394 928, 376 992 Z"
              fill="url(#s2ValveMuscle)"
              stroke="#fecdd3"
              strokeWidth={2.6}
            />
            <path
              d="M 346 968 Q 348 920 364 900"
              fill="none"
              stroke="#ffe4e6"
              strokeOpacity={0.65}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </g>
          </g>
        </svg>

        <AnatomicalCallout
          anchorX={358}
          anchorY={932}
          cardX={85}
          cardY={415}
          cardWidth={365}
          title="Palatal Valve Seal"
          subtitle="Blocks water from throat when jaws open"
          startFrame={188}
          endFrame={369}
          accentColor="#fb7185"
        />
        <AnatomicalCallout
          anchorX={650}
          anchorY={842}
          cardX={495}
          cardY={415}
          cardWidth={365}
          title="Bypass Airway"
          subtitle="Dorsal nostrils route air behind the seal"
          startFrame={210}
          endFrame={369}
          accentColor="#38bdf8"
        />
      </AbsoluteFill>

      {/* Scene Title Pill */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          scale: 0.92 + 0.08 * headerPop,
          backgroundColor: "rgba(5, 16, 26, 0.88)",
          border: "2px solid rgba(56, 189, 248, 0.55)",
          borderRadius: 999,
          padding: "11px 24px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          fontSize: 23,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: "#38bdf8",
          textTransform: "uppercase",
        }}
      >
        Ability 01 · Watertight Stealth
      </div>
    </AbsoluteFill>
  );
};
