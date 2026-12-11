import React, { useMemo } from "react";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { easeInOutCubic, easeOutExpo, springProgress } from "../../animations/primitives";
import { KineticCaptions } from "../../components/KineticCaptions";
import { findWordSec } from "../../components/captionTiming";
import { ExplorerHeadRig } from "./ExplorerHeadRig";
import captionsJson from "../../../public/studio-experiment-blink/narration.captions.json";

const CAPTIONS = captionsJson as Caption[];

/**
 * Experimental Studio Integration Preview (10-15s):
 * Demonstrates hookscore-vetted hook, mature Chatterbox narration, draw-better-svg multi-pass lighting,
 * SvgCharacterRig Idle×Morph damping, motion-design-craft cut-on-action pacing, and zero visual clutter.
 */
export const BlinkPreviewScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const tSight = useMemo(() => findWordSec(CAPTIONS, "ten", 0.88, 0.2), []);
  const tBlack = useMemo(() => findWordSec(CAPTIONS, "black", 4.06, 2.5), []);
  const tDrop = useMemo(() => findWordSec(CAPTIONS, "drop", 5.52, 4.0), []);
  const tMute = useMemo(() => findWordSec(CAPTIONS, "mute", 7.34, 6.0), []);
  const tStitch = useMemo(() => findWordSec(CAPTIONS, "stitches", 8.66, 7.5), []);

  // Intentional expressive blinks synced directly to "ten times" (~0.88s), "black?" (~4.06s), and prolonged cutaway blink
  const blink1 =
    t >= tSight - 0.1 && t <= tSight + 0.35
      ? interpolate(t, [tSight - 0.1, tSight + 0.05, tSight + 0.35], [0, 1, 0])
      : 0;
  const blinkBlack =
    t >= tBlack - 0.12 && t <= tBlack + 0.38
      ? interpolate(t, [tBlack - 0.12, tBlack + 0.06, tBlack + 0.38], [0, 1, 0])
      : 0;
  const blink2 =
    t >= tDrop - 0.1 && t <= tStitch + 0.45
      ? interpolate(t, [tDrop - 0.1, tDrop + 0.16, tStitch, tStitch + 0.45], [0, 1, 1, 0])
      : 0;
  const blinkAmount = Math.max(blink1, blinkBlack, blink2);

  // Subtle ambient dim strictly during opening blink questions
  const ambientDim = Math.max(blink1, blinkBlack) * 0.26;

  // Cut-on-action cutaway transition when "drop" begins
  const cutawayProgress = interpolate(t, [tDrop - 0.2, tDrop + 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  const activeMorph = t >= tDrop - 0.2 && t <= tDrop + 0.8 ? cutawayProgress : 1;

  const cameraScale = interpolate(
    t,
    [0, tDrop - 0.2, tMute, tStitch + 2],
    [1.02, 1.08, 1.15, 1.06],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic }
  );
  const cameraShiftX = interpolate(t, [tDrop - 0.2, tDrop + 0.9], [40, 105], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeInOutCubic,
  });

  const mutePulse = interpolate(t, [tMute - 0.15, tMute + 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });
  const bridgePulse = interpolate(t, [tStitch - 0.2, tStitch + 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutExpo,
  });

  const faceLookX = interpolate(t, [0, tDrop, tStitch], [-4, 5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const faceLookY = interpolate(t, [0, tDrop, tStitch], [2, -4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a1324", overflow: "hidden" }}>
      <Audio src={staticFile("studio-experiment-blink/master_audio.wav")} />

      {/* Warm-lit twilight studio study environment with cool deep indigo shadows (zero clutter) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 82% 28%, rgba(251, 191, 36, 0.25) 0%, rgba(15, 29, 52, 0.94) 55%, #070e1c 100%)",
        }}
      />

      {/* Warm directional light beam entering toward explorer's eye */}
      <div
        style={{
          position: "absolute",
          right: -120,
          top: 220,
          width: 720,
          height: 320,
          transform: "rotate(-12deg)",
          background:
            "linear-gradient(90deg, rgba(253, 224, 71, 0) 0%, rgba(253, 224, 71, 0.12) 100%)",
          opacity: Math.max(0.15, 1 - blinkAmount * 0.7),
        }}
      />

      {/* Rigged character + cutaway scene driven synchronously by narration timing */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 330,
          transform: `translateX(${cameraShiftX}px) scale(${cameraScale})`,
          transformOrigin: "45% 42%",
        }}
      >
        <ExplorerHeadRig
          frame={frame}
          fps={fps}
          blinkAmount={blinkAmount}
          cutawayOpacity={cutawayProgress}
          transitionProgress={activeMorph}
          faceOffsetX={faceLookX}
          faceOffsetY={faceLookY}
          mutePulse={mutePulse}
          bridgePulse={bridgePulse}
        />
      </div>

      {/* Right-side minimalist perceptual continuity card appearing ONLY during snapshot payoff */}
      {t >= tStitch - 0.15 ? (
        <div
          style={{
            position: "absolute",
            right: 120,
            top: 255,
            padding: "14px 24px",
            borderRadius: 22,
            background: "rgba(10, 22, 40, 0.86)",
            border: "2.5px solid #4ade80",
            boxShadow: "0 12px 32px rgba(0,0,0,0.5), 0 0 24px rgba(74, 222, 128, 0.28)",
            transform: `scale(${springProgress(frame, fps, Math.round(tStitch * fps), 20, 150)})`,
            fontFamily: "'Space Grotesk', 'Segoe UI', sans-serif",
            fontSize: 28,
            fontWeight: 800,
            color: "#dcfce7",
          }}
        >
          VISION STAYS SEAMLESS
        </div>
      ) : null}

      {/* Brief subtle eye-dim vignette on Beat 1 blink */}
      {ambientDim > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(2, 6, 15, ${ambientDim})`,
            pointerEvents: "none",
          }}
        />
      ) : null}

      <KineticCaptions captions={CAPTIONS} bottom={340} highlightColor="#facc15" />
    </AbsoluteFill>
  );
};
