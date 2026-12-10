import React from "react";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import smokeCaptionsJson from "../../public/smoke/narration.captions.json";
import {
  easeInOutCubic,
  easeOutExpo,
  springProgress,
  waveCycle,
} from "../animations/primitives";
import { AnatomicalCallout } from "../components/AnatomicalCallout";
import { KineticCaptions } from "../components/KineticCaptions";
import { LayeredSwampBackground } from "../components/LayeredSwampBackground";

const SMOKE_CAPTIONS = smokeCaptionsJson as Caption[];
const WATERLINE_Y = 1040;

export const CrocodileScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Camera push-in + subtle crane framing as predator emerges
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    easing: easeInOutCubic,
  });
  const cameraTranslateY = interpolate(frame, [0, durationInFrames], [28, -18], {
    easing: easeInOutCubic,
  });

  // Crocodile rises from submerged ambush posture to surface emergence
  const emergeProgress = interpolate(frame, [0, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const buoyancyY = 3.5 * waveCycle(frame, 64);
  const crocTranslateY = interpolate(emergeProgress, [0, 1], [82, -16]) + buoyancyY;

  // Subtle jaw & head tilt articulation
  const headPitch = interpolate(emergeProgress, [0, 1], [-2.5, 0.8]) + 0.5 * waveCycle(frame, 75, 10);
  const nostrilFlare = 1 + 0.14 * Math.max(0, waveCycle(frame, 45, 5));

  // Blink briefly at ~3.1s for lifelike detail
  const blinkSquish =
    frame >= 90 && frame <= 97
      ? interpolate(frame, [90, 93, 97], [1, 0.15, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  // Animated water waves
  const waveShiftA = 28 * waveCycle(frame, 70);
  const waveShiftB = -24 * waveCycle(frame, 55, 15);

  // Expanding concentric ripples from snout & eyes
  const rippleProgressA = (frame % 48) / 48;
  const rippleProgressB = ((frame + 24) % 48) / 48;

  const badgePop = springProgress(frame, fps, 0, 20, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#040b14", overflow: "hidden" }}>
      <Audio src={staticFile("smoke/narration.wav")} />

      {/* Camera Rig Layer */}
      <AbsoluteFill
        style={{
          scale: cameraScale,
          translate: `0px ${cameraTranslateY}px`,
          transformOrigin: "540px 1010px",
        }}
      >
        <LayeredSwampBackground waterlineY={WATERLINE_Y} />

        {/* Articulated SVG Crocodile & Water Interface */}
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="crocSkinTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3c5e42" />
              <stop offset="55%" stopColor="#26402c" />
              <stop offset="100%" stopColor="#14261a" />
            </linearGradient>

            <linearGradient id="crocSkinDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1f3524" />
              <stop offset="100%" stopColor="#0d1b12" />
            </linearGradient>

            <linearGradient id="crocBelly" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#728c69" />
              <stop offset="100%" stopColor="#2e4434" />
            </linearGradient>

            <radialGradient id="eyeIris" cx="45%" cy="42%" r="55%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#854d0e" />
            </radialGradient>

            <linearGradient id="waterSurfaceOverlay" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.28" />
              <stop offset="30%" stopColor="#0d5b66" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#031016" stopOpacity="0.82" />
            </linearGradient>

            <clipPath id="aboveWaterClip">
              <rect x={0} y={0} width={1080} height={WATERLINE_Y + 28} />
            </clipPath>

            <clipPath id="belowWaterClip">
              <rect x={0} y={WATERLINE_Y - 6} width={1080} height={1920 - WATERLINE_Y + 6} />
            </clipPath>
          </defs>

          {/* Back Water Ripples behind snout */}
          <g opacity={0.65}>
            <ellipse
              cx={545}
              cy={WATERLINE_Y + 6}
              rx={160 + rippleProgressA * 290}
              ry={16 + rippleProgressA * 28}
              fill="none"
              stroke="#5eead4"
              strokeWidth={2.5}
              strokeOpacity={1 - rippleProgressA}
            />
            <ellipse
              cx={545}
              cy={WATERLINE_Y + 6}
              rx={120 + rippleProgressB * 270}
              ry={12 + rippleProgressB * 24}
              fill="none"
              stroke="#99f6e4"
              strokeWidth={2}
              strokeOpacity={1 - rippleProgressB}
            />
          </g>

          {/* Crocodile Group (Articulated Emergence + Pitch) */}
          <g transform={`translate(0, ${crocTranslateY}) rotate(${headPitch}, 540, 1020)`}>
            {/* 1. Submerged Body & Tail Silhouette (visible in cutaway below waterline) */}
            <g opacity={0.9}>
              {/* Powerful submerged torso */}
              <path
                d="M 160 1240 Q 310 1050 560 1045 Q 760 1045 870 1120 Q 905 1190 790 1245 Q 540 1295 250 1275 Z"
                fill="url(#crocSkinDark)"
              />
              {/* Subtle lighter underbelly */}
              <path
                d="M 270 1235 Q 490 1265 770 1210 Q 740 1255 510 1272 Q 340 1270 270 1235 Z"
                fill="url(#crocBelly)"
                opacity={0.42}
              />
              {/* Submerged trailing tail curves */}
              <path
                d={`M 185 1220 Q 95 ${1235 + 14 * waveCycle(frame, 60)} 20 1195 Q 85 ${1270 + 14 * waveCycle(frame, 60)} 210 1268 Z`}
                fill="#112217"
              />
              {/* Forelimb submerged */}
              <path
                d="M 520 1195 Q 485 1275 445 1315 Q 475 1320 510 1285 Q 540 1245 555 1205 Z"
                fill="#182e1f"
                stroke="#0a160e"
                strokeWidth={3}
              />
              {/* Dorsal Osteoderm Armor Plates */}
              {[250, 305, 360, 415, 470].map((px, i) => (
                <path
                  key={i}
                  d={`M ${px} 1072 L ${px + 18} 1042 L ${px + 42} 1070 Z`}
                  fill="#2c4a33"
                  stroke="#132417"
                  strokeWidth={2}
                />
              ))}
            </g>

            {/* 2. Articulated Lower Jaw + Interlocking Teeth */}
            <g>
              <path
                d="M 525 1070 Q 705 1075 882 1046 Q 908 1046 900 1068 Q 745 1106 540 1102 Z"
                fill="#203827"
                stroke="#0f1d13"
                strokeWidth={3}
              />
              {/* Teeth along lower jaw */}
              {[625, 668, 712, 755, 798, 840, 875].map((tx, idx) => (
                <polygon
                  key={idx}
                  points={`${tx},1055 ${tx + 7},1034 ${tx + 14},1056`}
                  fill="#f1f5f9"
                  stroke="#94a3b8"
                  strokeWidth={1}
                />
              ))}
            </g>

            {/* 3. Armored Upper Skull, Elevated Orbits & Snout */}
            <g>
              {/* Cranial table & upper snout */}
              <path
                d="M 450 1055 Q 475 985 520 970 Q 555 928 592 945 Q 635 965 690 982 Q 815 998 892 992 Q 922 992 925 1018 Q 926 1044 892 1048 Q 725 1068 530 1065 Z"
                fill="url(#crocSkinTop)"
                stroke="#112217"
                strokeWidth={3.5}
              />

              {/* Textured Keratin Scute Ridges along Snout */}
              <path
                d="M 605 975 Q 725 995 865 1002"
                fill="none"
                stroke="#4d7553"
                strokeWidth={4}
                strokeLinecap="round"
                opacity={0.75}
              />
              <path
                d="M 625 996 Q 745 1014 875 1018"
                fill="none"
                stroke="#182e1f"
                strokeWidth={3}
                strokeLinecap="round"
                opacity={0.8}
              />

              {/* Upper teeth tips */}
              {[648, 690, 734, 777, 818, 860].map((tx, idx) => (
                <polygon
                  key={idx}
                  points={`${tx},1054 ${tx + 6},1072 ${tx + 12},1052`}
                  fill="#e2e8f0"
                />
              ))}

              {/* Integumentary Sense Organs (ISOs / Dome Pressure Receptors) along jawline */}
              {[620, 655, 692, 730, 768, 804, 838, 870, 898].map((rx, idx) => (
                <circle
                  key={idx}
                  cx={rx}
                  cy={1038 + (idx % 2) * 5}
                  r={3.3}
                  fill="#0b160f"
                  stroke="#86efac"
                  strokeOpacity={0.45}
                  strokeWidth={1.2}
                />
              ))}

              {/* Raised Dorsal Nostril Boss */}
              <g transform={`translate(888, 995) scale(${nostrilFlare})`}>
                <ellipse
                  cx={0}
                  cy={0}
                  rx={19}
                  ry={11}
                  fill="#2e4d34"
                  stroke="#132619"
                  strokeWidth={2.5}
                />
                <ellipse cx={3} cy={-1} rx={7} ry={4} fill="#07110a" />
              </g>

              {/* Far Eye Ridge (Depth Cue) */}
              <g>
                <ellipse
                  cx={588}
                  cy={944}
                  rx={24}
                  ry={18}
                  fill="#233b28"
                  stroke="#0f1e13"
                  strokeWidth={2.5}
                />
                <ellipse cx={591} cy={945} rx={12} ry={11 * blinkSquish} fill="url(#eyeIris)" />
                <ellipse cx={592} cy={945} rx={2.5} ry={9 * blinkSquish} fill="#050806" />
              </g>

              {/* Near Elevated Supraorbital Ridge & Golden Vertical-Slit Eye */}
              <g>
                <path
                  d="M 505 972 Q 535 918 578 935 Q 594 958 575 982 Q 535 992 505 972 Z"
                  fill="#36573b"
                  stroke="#102115"
                  strokeWidth={3}
                />
                {/* Eye socket */}
                <ellipse
                  cx={546}
                  cy={957}
                  rx={21}
                  ry={16 * blinkSquish}
                  fill="#0b150e"
                />
                {/* Glowing golden iris */}
                <ellipse
                  cx={547}
                  cy={957}
                  rx={17}
                  ry={14 * blinkSquish}
                  fill="url(#eyeIris)"
                />
                {/* Vertical slit pupil */}
                <ellipse
                  cx={548}
                  cy={957}
                  rx={3.2}
                  ry={12 * blinkSquish}
                  fill="#040806"
                />
                {/* Specular catchlight */}
                <circle cx={542} cy={951} r={3.5} fill="#ffffff" opacity={0.9 * blinkSquish} />
              </g>
            </g>
          </g>

          {/* 4. Translucent Water Cutaway Sheet (refines underwater visibility) */}
          <g clipPath="url(#belowWaterClip)">
            <path
              d={`M -60 ${WATERLINE_Y + 4} Q 240 ${WATERLINE_Y - 10 + waveShiftA * 0.25} 540 ${WATERLINE_Y + 4} T 1140 ${WATERLINE_Y - 4} L 1140 1920 L -60 1920 Z`}
              fill="url(#waterSurfaceOverlay)"
            />
          </g>

          {/* 5. Animated Waterline Meniscus & Foreground Ripples */}
          <path
            d={`M -60 ${WATERLINE_Y + 2} Q ${220 + waveShiftA} ${WATERLINE_Y - 12} 540 ${WATERLINE_Y + 3} T 1140 ${WATERLINE_Y - 2}`}
            fill="none"
            stroke="#5eead4"
            strokeWidth={4}
            strokeOpacity={0.78}
          />
          <path
            d={`M -60 ${WATERLINE_Y + 14} Q ${300 + waveShiftB} ${WATERLINE_Y + 24} 610 ${WATERLINE_Y + 12} T 1140 ${WATERLINE_Y + 18}`}
            fill="none"
            stroke="#2dd4bf"
            strokeWidth={2.5}
            strokeOpacity={0.45}
          />

          {/* Ripple rings directly intersecting emerging snout & eye ridge */}
          <ellipse
            cx={550}
            cy={WATERLINE_Y + 12}
            rx={65 + rippleProgressA * 180}
            ry={8 + rippleProgressA * 14}
            fill="none"
            stroke="#99f6e4"
            strokeWidth={2.2}
            strokeOpacity={0.75 * (1 - rippleProgressA)}
          />
          <ellipse
            cx={885}
            cy={WATERLINE_Y + 10}
            rx={42 + rippleProgressB * 140}
            ry={6 + rippleProgressB * 12}
            fill="none"
            stroke="#5eead4"
            strokeWidth={2}
            strokeOpacity={0.7 * (1 - rippleProgressB)}
          />
        </svg>

        {/* Animated Scientific Anatomical Callouts (spaced cleanly inside safe zone) */}
        <AnatomicalCallout
          anchorX={548}
          anchorY={945 + crocTranslateY}
          cardX={80}
          cardY={480}
          cardWidth={340}
          title="High Orbits"
          subtitle="Periscope eyes scan above the surface"
          startFrame={16}
          endFrame={94}
          accentColor="#facc15"
        />
        <AnatomicalCallout
          anchorX={888}
          anchorY={995 + crocTranslateY}
          cardX={490}
          cardY={640}
          cardWidth={350}
          title="Dorsal Nostrils"
          subtitle="Breathe while 95% submerged"
          startFrame={42}
          endFrame={146}
          accentColor="#38bdf8"
        />
        <AnatomicalCallout
          anchorX={730}
          anchorY={1040 + crocTranslateY}
          cardX={140}
          cardY={1255}
          cardWidth={360}
          title="Dome Receptors"
          subtitle="Detect faint prey ripples underwater"
          startFrame={78}
          endFrame={150}
          accentColor="#a3e635"
        />
      </AbsoluteFill>

      {/* Top Topic Pill (Visible from Frame 0 inside Safe Zone) */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          display: "flex",
          alignItems: "center",
          gap: 12,
          backgroundColor: "rgba(5, 16, 26, 0.84)",
          border: "2px solid rgba(94, 234, 212, 0.45)",
          borderRadius: 999,
          padding: "12px 24px",
          scale: 0.92 + 0.08 * badgePop,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 999,
            backgroundColor: "#facc15",
          }}
        />
        <span
          style={{
            fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: "#f8fafc",
            textTransform: "uppercase",
          }}
        >
          Stealth Anatomy · Crocodile
        </span>
      </div>

      {/* Word-Synchronised Captions */}
      <KineticCaptions captions={SMOKE_CAPTIONS} bottom={350} />
    </AbsoluteFill>
  );
};
