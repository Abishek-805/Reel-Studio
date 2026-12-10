import React from "react";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import smokeCaptionsJson from "../../public/smoke/narration.captions.json";
import {
  easeInOutCubic,
  easeOutExpo,
  parallaxShift,
  springProgress,
  waveCycle,
} from "../animations/primitives";
import { AnatomicalCallout } from "../components/AnatomicalCallout";
import { KineticCaptions } from "../components/KineticCaptions";

const SMOKE_CAPTIONS = smokeCaptionsJson as Caption[];
const WATERLINE_Y = 1055;

export const HybridCrocodileScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: easeInOutCubic,
  });

  // 2.5D Parallax motion across BG, MG, and FG planes
  const bgScale = interpolate(progress, [0, 1], [1.05, 1.15]);
  const bgShiftX = parallaxShift(progress, 0.35, 50);
  const mgShiftX = parallaxShift(progress, 1.2, 85);

  // Crocodile emergence + buoyancy + subtle pitch
  const emergeProgress = interpolate(frame, [0, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const buoyancyY = 5 * waveCycle(frame, 64);
  const crocTranslateY = interpolate(emergeProgress, [0, 1], [72, -14]) + buoyancyY;
  const crocScale = interpolate(progress, [0, 1], [0.95, 1.06]);
  const crocRotate = interpolate(emergeProgress, [0, 1], [-1.8, 0.6]);

  const rippleA = (frame % 48) / 48;
  const rippleB = ((frame + 24) % 48) / 48;
  const waveShiftA = 26 * waveCycle(frame, 65);
  const badgePop = springProgress(frame, fps, 0, 20, 160);

  return (
    <AbsoluteFill style={{ backgroundColor: "#040b14", overflow: "hidden" }}>
      <Audio src={staticFile("smoke/narration.wav")} />

      {/* Layer 1: ComfyUI SD1.5 + RealESRGAN Background */}
      <AbsoluteFill
        style={{
          scale: bgScale,
          translate: `${bgShiftX}px 0px`,
        }}
      >
        <Img
          src={staticFile("hybrid-crocodile/bg_layer.png")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(4,11,20,0.45) 0%, rgba(7,26,34,0.18) 45%, rgba(4,16,24,0.65) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Layer 2: ComfyUI Midground Transparent Foliage (feathered into swamp mist) */}
      <div
        style={{
          position: "absolute",
          left: -120,
          bottom: 470,
          width: 1050,
          height: 880,
          translate: `${mgShiftX}px 0px`,
          opacity: 0.62,
          maskImage:
            "radial-gradient(ellipse 78% 72% at 45% 52%, black 42%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 72% at 45% 52%, black 42%, transparent 92%)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("hybrid-crocodile/mg_layer.png")}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>

      {/* Layer 3: ComfyUI Transparent Crocodile Sprite (Animated in 2.5D) */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 660,
          width: 980,
          height: 784,
          translate: `0px ${crocTranslateY}px`,
          scale: crocScale,
          rotate: `${crocRotate}deg`,
          transformOrigin: "50% 55%",
          maskImage:
            "radial-gradient(ellipse 84% 80% at 50% 48%, black 60%, transparent 96%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 80% at 50% 48%, black 60%, transparent 96%)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("hybrid-crocodile/fg_subject.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            filter: "drop-shadow(0 24px 32px rgba(0, 0, 0, 0.55))",
          }}
        />
      </div>

      {/* Layer 4: Remotion Animated Water Cutaway & Concentric Ripples */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="hybridWaterTint" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.24" />
            <stop offset="35%" stopColor="#083842" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#020b10" stopOpacity="0.86" />
          </linearGradient>
        </defs>

        <path
          d={`M -40 ${WATERLINE_Y} Q ${260 + waveShiftA * 0.4} ${WATERLINE_Y - 12} 540 ${WATERLINE_Y + 4} T 1120 ${WATERLINE_Y - 4} L 1120 1920 L -40 1920 Z`}
          fill="url(#hybridWaterTint)"
        />
        <path
          d={`M -40 ${WATERLINE_Y} Q ${260 + waveShiftA} ${WATERLINE_Y - 14} 540 ${WATERLINE_Y + 4} T 1120 ${WATERLINE_Y - 4}`}
          fill="none"
          stroke="#5eead4"
          strokeWidth={4}
          strokeOpacity={0.78}
        />

        {/* Ripples around snout & eye */}
        <ellipse
          cx={315}
          cy={WATERLINE_Y + 28}
          rx={95 + rippleA * 220}
          ry={14 + rippleA * 24}
          fill="none"
          stroke="#99f6e4"
          strokeWidth={2.5}
          strokeOpacity={0.75 * (1 - rippleA)}
        />
        <ellipse
          cx={510}
          cy={WATERLINE_Y + 12}
          rx={120 + rippleB * 260}
          ry={16 + rippleB * 26}
          fill="none"
          stroke="#5eead4"
          strokeWidth={2}
          strokeOpacity={0.65 * (1 - rippleB)}
        />
      </svg>

      {/* Layer 5: Animated Anatomical Callouts */}
      <AnatomicalCallout
        anchorX={402}
        anchorY={1185 + crocTranslateY}
        cardX={80}
        cardY={480}
        cardWidth={340}
        title="Elevated Orbits"
        subtitle="Scan above water while submerged"
        startFrame={16}
        endFrame={94}
        accentColor="#facc15"
      />
      <AnatomicalCallout
        anchorX={625}
        anchorY={915 + crocTranslateY}
        cardX={500}
        cardY={640}
        cardWidth={345}
        title="Dorsal Osteoderms"
        subtitle="Bony armor plates regulate heat"
        startFrame={42}
        endFrame={146}
        accentColor="#38bdf8"
      />
      <AnatomicalCallout
        anchorX={318}
        anchorY={1265 + crocTranslateY}
        cardX={460}
        cardY={1320}
        cardWidth={360}
        title="Jaw Receptors"
        subtitle="Detect faint surface vibrations"
        startFrame={78}
        endFrame={150}
        accentColor="#a3e635"
      />

      {/* Top Topic Pill */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 72,
          display: "flex",
          alignItems: "center",
          gap: 12,
          backgroundColor: "rgba(5, 16, 26, 0.86)",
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
          Hybrid Art · Crocodile
        </span>
      </div>

      <KineticCaptions captions={SMOKE_CAPTIONS} bottom={350} />
    </AbsoluteFill>
  );
};
