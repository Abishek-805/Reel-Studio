import React from "react";
import { Easing, interpolate } from "remotion";

/**
 * Compute smooth idle amplitude attenuation during active character transitions/morphs.
 * Adapted from molauu/svg-character-animator (MIT, commit 5ee1e7845cae):
 * ramps idle amplitude down to `0.1` over 40% of transition with sine easing, then smoothly back to 1.0,
 * preventing breathing/swaying idles from fighting pose transitions ("calm pause then resume").
 */
export function morphIdleAttenuation(transitionProgress: number): number {
  if (transitionProgress <= 0 || transitionProgress >= 1) {
    return 1;
  }
  const rampWindow = 0.4;
  if (transitionProgress < rampWindow) {
    return interpolate(transitionProgress, [0, rampWindow], [1, 0.1], {
      easing: Easing.inOut(Easing.sin),
    });
  }
  if (transitionProgress > 1 - rampWindow) {
    return interpolate(transitionProgress, [1 - rampWindow, 1], [0.1, 1], {
      easing: Easing.inOut(Easing.sin),
    });
  }
  return 0.1;
}

/**
 * Deterministic synchronized blink multiplier (`1` open -> `0.08` shut) for eyes.
 */
export function eyeBlinkScaleY(
  frame: number,
  periodFrames = 108,
  blinkFrames = 6,
  phaseOffset = 18
): number {
  const local = (frame + phaseOffset) % periodFrames;
  if (local >= blinkFrames) return 1;
  const half = blinkFrames / 2;
  return local <= half
    ? interpolate(local, [0, half], [1, 0.08])
    : interpolate(local, [half, blinkFrames], [0.08, 1]);
}

export interface SvgCharacterRigProps {
  frame: number;
  fps: number;
  /** Transition activity progress (0 or >=1 = resting idle, 0..1 = active morph/pose transition) */
  transitionProgress?: number;
  /** Ground-anchor pivot X%, Y% (defaults to bottom-center 50% 100% per grounded character rule) */
  pivotOrigin?: string;
  /** Sway rotation degrees at idle amplitude 1.0 */
  swayDeg?: number;
  /** Vertical breath amplitude px at idle amplitude 1.0 */
  breathePx?: number;
  /** Optional extra scale/translate wrapper style */
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Ground-pivoted deterministic character animation rig wrapper with attenuated breathing + sway.
 */
export const SvgCharacterRig: React.FC<SvgCharacterRigProps> = ({
  frame,
  fps,
  transitionProgress = 1,
  pivotOrigin = "50% 100%",
  swayDeg = 1.6,
  breathePx = 4,
  style,
  children,
}) => {
  const sec = frame / fps;
  const idleFactor = morphIdleAttenuation(transitionProgress);

  const breatheY = Math.sin(sec * 2.4) * breathePx * idleFactor;
  const scaleY = 1 + Math.sin(sec * 2.4) * 0.014 * idleFactor;
  const scaleX = 1 - Math.sin(sec * 2.4) * 0.008 * idleFactor;
  const tiltDeg = Math.sin(sec * 1.55 + 0.6) * swayDeg * idleFactor;

  return (
    <div
      style={{
        transformOrigin: pivotOrigin,
        transform: `translateY(${breatheY}px) rotate(${tiltDeg}deg) scale(${scaleX}, ${scaleY})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
