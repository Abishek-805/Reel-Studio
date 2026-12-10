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
} from "../animations/primitives";
import { AnatomicalCallout } from "../components/AnatomicalCallout";

export const Scene2PalatalValve: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Beat A (0..175): 90% submerged + nictitating membrane sweep
  // Beat B (175..376): Zoom into anatomical cutaway of jaw opening & palatal valve sealing throat
  const cutawayTransition = interpolate(frame, [155, 195], [0, 1], {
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

  // Jaw opens 0 -> 24 deg underwater in Beat B while palatal valve seals throat
  const jawOpenAngle = interpolate(frame, [195, 255, 345], [2, 24, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });
  const valveSealAngle = interpolate(frame, [195, 240], [-36, 0], {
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
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#03121a" stopOpacity="0.72" />
            </linearGradient>
          </defs>

          {/* Waterline high in frame to emphasize 90% submerged depth */}
          <rect x={0} y={810} width={1080} height={1110} fill="url(#s2WaterLine)" />
          <path
            d={`M -40 810 Q ${270 + 25 * waveCycle(frame, 60)} 796 540 810 T 1120 806`}
            fill="none"
            stroke="#5eead4"
            strokeWidth={4}
          />

          {/* Full submerged body silhouette */}
          <g transform={`translate(0, ${5 * waveCycle(frame, 55)})`}>
            <path
              d="M 110 1090 Q 40 1120 12 1065 Q 60 1155 170 1140 L 290 1125 Q 480 1165 730 1095 Q 810 1055 775 1005 Q 620 960 470 965 Q 290 980 110 1090 Z"
              fill="#1b3424"
              stroke="#2dd4bf"
              strokeOpacity={0.35}
              strokeWidth={2.5}
            />
            {/* Foreleg & Hindleg */}
            <path d="M 520 1095 Q 490 1185 450 1225 Q 485 1230 520 1190 Z" fill="#172d1f" />
            <path d="M 285 1105 Q 250 1190 215 1220 Q 250 1225 290 1185 Z" fill="#172d1f" />

            {/* Cranial Table & Snout breaking 810px waterline */}
            <path
              d="M 465 980 Q 495 812 545 786 Q 582 770 618 796 Q 680 835 885 820 Q 922 820 924 855 Q 924 888 880 894 Q 705 918 525 975 Z"
              fill="#2e4f36"
              stroke="#102115"
              strokeWidth={3.5}
            />
            {/* Nostril above surface */}
            <ellipse cx={882} cy={824} rx={16} ry={10} fill="#0b170f" stroke="#38bdf8" strokeWidth={2.5} />

            {/* Eye with animated translucent nictitating membrane */}
            <ellipse cx={565} cy={804} rx={24} ry={19} fill="#facc15" stroke="#0c1910" strokeWidth={3} />
            <ellipse cx={566} cy={804} rx={4} ry={15} fill="#040806" />
            {/* Translucent goggle sweep */}
            <ellipse
              cx={565 - 18 * (1 - nictitatingSweep)}
              cy={804}
              rx={23 * nictitatingSweep}
              ry={18}
              fill="#99f6e4"
              fillOpacity={0.55}
              stroke="#5eead4"
              strokeWidth={1.5}
            />
          </g>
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
          anchorX={565}
          anchorY={804}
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
            <linearGradient id="cutawayBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1c2f24" />
              <stop offset="100%" stopColor="#0f1f17" />
            </linearGradient>
            <linearGradient id="oralCavity" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#082a38" />
              <stop offset="100%" stopColor="#0c4a5e" />
            </linearGradient>
          </defs>

          {/* Cutaway Outer Card Frame */}
          <rect
            x={72}
            y={560}
            width={850}
            height={780}
            rx={34}
            fill="rgba(5, 16, 24, 0.9)"
            stroke="#38bdf8"
            strokeOpacity={0.55}
            strokeWidth={3}
          />

          {/* Throat / Trachea Airway (Behind Palatal Valve) */}
          <path
            d="M 150 935 Q 250 935 320 985 L 320 1245 L 220 1245 L 220 1030 Q 190 1005 140 1005 Z"
            fill="#0a2633"
            stroke="#38bdf8"
            strokeWidth={2.5}
          />

          {/* Upper Skull & Dorsal Nasal Airway */}
          <path
            d="M 140 760 Q 340 670 460 755 Q 640 795 855 815 Q 890 820 890 858 Q 890 892 840 898 L 415 898 Q 350 865 290 895 L 140 895 Z"
            fill="url(#cutawayBg)"
            stroke="#5eead4"
            strokeWidth={3}
          />
          {/* Nasal Airway Canal (Nostril -> Behind Valve) */}
          <path
            d="M 852 824 Q 650 842 420 860 Q 310 870 272 955"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={14}
            strokeLinecap="round"
            strokeOpacity={0.35}
          />
          {/* Animated Oxygen Flow Pulse */}
          <path
            d="M 852 824 Q 650 842 420 860 Q 310 870 272 955 L 272 1210"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={6}
            strokeDasharray="24 22"
            strokeDashoffset={-airPulse * 140}
            strokeLinecap="round"
          />

          {/* Dorsal Nostril & Eye */}
          <ellipse cx={854} cy={820} rx={16} ry={10} fill="#06120c" stroke="#38bdf8" strokeWidth={2.5} />
          <ellipse cx={418} cy={748} rx={22} ry={17} fill="#facc15" stroke="#0b170f" strokeWidth={3} />
          <ellipse cx={419} cy={748} rx={3.5} ry={13} fill="#040806" />

          {/* Lower Jaw Opening Underwater */}
          <g transform={`rotate(${jawOpenAngle}, 340, 955)`}>
            <path
              d="M 145 960 L 340 960 L 845 930 Q 875 935 870 968 Q 710 1020 340 1025 L 145 1025 Z"
              fill="#223b2a"
              stroke="#5eead4"
              strokeWidth={3}
            />
            {[460, 520, 580, 640, 700, 760, 815].map((tx, i) => (
              <polygon key={i} points={`${tx},942 ${tx + 9},914 ${tx + 18},942`} fill="#f8fafc" />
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
                r={7}
                fill="#38bdf8"
                opacity={1 - p * 0.6}
              />
            );
          })}

          {/* Muscular Palatal Valve Hinged at Base of Tongue Sealing Throat */}
          <g transform={`rotate(${valveSealAngle}, 355, 975)`}>
            <path
              d="M 332 982 Q 320 925 348 890 Q 378 885 385 935 L 372 990 Z"
              fill="#fb7185"
              stroke="#fecdd3"
              strokeWidth={3}
            />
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
          startFrame={198}
          endFrame={374}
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
          startFrame={225}
          endFrame={374}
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
