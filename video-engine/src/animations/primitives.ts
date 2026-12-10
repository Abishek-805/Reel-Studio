import { Easing, interpolate, spring } from "remotion";

export const clamp = (v: number, min = 0, max = 1): number =>
  Math.min(max, Math.max(min, v));

export const easeOutExpo = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOutCubic = Easing.bezier(0.65, 0, 0.35, 1);

/**
 * Deterministic spring progress from 0 to 1 starting at startFrame.
 */
export const springProgress = (
  frame: number,
  fps: number,
  startFrame = 0,
  damping = 18,
  stiffness = 140
): number => {
  return spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping, stiffness, mass: 0.9 },
  });
};

/**
 * Smooth fade-in and optional fade-out opacity multiplier.
 */
export const fadeWindow = (
  frame: number,
  startFrame: number,
  endFrame: number,
  fadeInFrames = 10,
  fadeOutFrames = 10
): number => {
  const fadeIn = interpolate(
    frame,
    [startFrame, startFrame + fadeInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutExpo }
  );
  const fadeOut = interpolate(
    frame,
    [endFrame - fadeOutFrames, endFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic }
  );
  return clamp(Math.min(fadeIn, fadeOut));
};

/**
 * Animated SVG stroke-dashoffset for path drawing reveals.
 */
export const drawPathOffset = (
  frame: number,
  startFrame: number,
  durationFrames: number,
  pathLength: number
): number => {
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutExpo }
  );
  return pathLength * (1 - progress);
};

/**
 * Animated numeric counter value between two numbers.
 */
export const animatedCounter = (
  frame: number,
  startFrame: number,
  durationFrames: number,
  fromValue: number,
  toValue: number
): number => {
  return interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [fromValue, toValue],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOutExpo }
  );
};

/**
 * Deterministic parallax displacement across layered planes.
 */
export const parallaxShift = (
  progress: number,
  depthFactor: number,
  maxPixels = 60
): number => {
  return (progress - 0.5) * maxPixels * depthFactor;
};

/**
 * Deterministic sine wave oscillator in frames.
 */
export const waveCycle = (
  frame: number,
  periodFrames: number,
  phaseOffset = 0
): number => {
  return Math.sin(((frame + phaseOffset) / periodFrames) * Math.PI * 2);
};
