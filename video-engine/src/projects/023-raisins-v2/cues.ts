/**
 * Deterministic timing, seeded PRNG, and monotone Hermite camera choreography
 * for 023-raisins v2 (adapted from Master Animated Shorts cues pattern).
 */
export type V3 = [number, number, number];

export const FPS = 30;
export const PROOF_FRAMES = 150;
export const PROOF_DURATION = PROOF_FRAMES / FPS; // 5.0s

// Locked take-a duration = 26.80s (804 frames) + 78-frame Engagement = 882 frames (29.40s)
export const STORY_FRAMES = 804;
export const ENGAGEMENT_FRAMES = 78;
export const TOTAL_FRAMES = STORY_FRAMES + ENGAGEMENT_FRAMES; // 882

export const WORLD = {
  tableY: 0,
  glassBaseY: 0,
  glassFloorY: 0.36,
  liquidTopY: 2.95,
  glassRimY: 3.38,
  glassInnerBottomR: 1.18,
  glassInnerTopR: 1.35,
  glassWallThickness: 0.095,
};

export const glassInnerRAtY = (y: number): number => {
  const t = clamp((y - WORLD.glassFloorY) / (WORLD.glassRimY - WORLD.glassFloorY), 0, 1);
  return WORLD.glassInnerBottomR + (WORLD.glassInnerTopR - WORLD.glassInnerBottomR) * t;
};

export const clamp = (v: number, lo = 0, hi = 1): number => (v < lo ? lo : v > hi ? hi : v);

export const smoothstep = (e0: number, e1: number, x: number): number => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

export const smootherstep = (e0: number, e1: number, x: number): number => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * t * (t * (t * 6 - 15) + 10);
};

/** Deterministic SplitMix-style PRNG returning [0, 1). */
export const createRng = (seed: number): (() => number) => {
  let s = seed | 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export interface CamKey {
  t: number;
  p: V3;
  l: V3;
  fov: number;
  ap: number;
}

/**
 * Motivated 3-act proof camera choreography framed for 9:16 mobile clarity.
 */
export const PROOF_CAM_KEYS: CamKey[] = [
  { t: 0.0, p: [0.46, 2.42, 8.25], l: [0.0, 1.48, 0.0], fov: 42, ap: 0.008 },
  { t: 0.85, p: [0.3, 2.02, 6.85], l: [-0.02, 1.32, 0.04], fov: 40, ap: 0.011 },
  { t: 1.55, p: [-0.14, 1.18, 3.25], l: [-0.02, 0.62, 0.08], fov: 36, ap: 0.018 },
  { t: 2.15, p: [-0.26, 0.94, 2.52], l: [-0.02, 0.56, 0.08], fov: 34, ap: 0.022 },
  { t: 3.15, p: [-0.22, 0.98, 2.58], l: [-0.02, 0.62, 0.08], fov: 34, ap: 0.022 },
  { t: 4.15, p: [0.22, 1.96, 5.75], l: [0.0, 1.56, 0.02], fov: 39, ap: 0.012 },
  { t: 5.0, p: [0.42, 2.38, 7.65], l: [0.0, 1.72, 0.0], fov: 41, ap: 0.009 },
];

/**
 * Complete narration-aligned 26.80s (804-frame) Hermite camera choreography
 * synced verbatim to take-a Whisper timestamps:
 * - Scene 1 (0.0-3.0s): Immediate action drop & companion motion inside close-medium glass
 * - Scene 2 (3.0-5.27s): Follow downward fluid drag to glass floor settle
 * - Scene 3 (5.27-8.13s): Smooth unobstructed macro push-in onto wrinkled crevices
 * - Scene 4 (8.13-15.27s): Hold macro nucleation -> wobble -> upward follow as raisin lifts
 * - Scene 5 (15.27-19.60s): Upper waterline surface framing -> individual bubble pop -> descent follow
 * - Scene 6 (19.60-26.80s): Full backlit tumbler wide circulation underwater elevator payoff
 */
export const FILM_CAM_KEYS: CamKey[] = [
  { t: 0.0, p: [0.42, 2.38, 7.75], l: [0.0, 1.56, 0.0], fov: 41, ap: 0.008 },
  { t: 1.6, p: [0.28, 2.12, 6.75], l: [0.0, 1.54, 0.02], fov: 40, ap: 0.01 },
  { t: 3.0, p: [0.16, 1.84, 5.75], l: [-0.01, 1.38, 0.04], fov: 39, ap: 0.012 },
  { t: 4.75, p: [0.02, 1.24, 3.85], l: [-0.02, 0.68, 0.08], fov: 37, ap: 0.016 },
  { t: 6.25, p: [-0.24, 0.94, 2.48], l: [-0.02, 0.56, 0.08], fov: 33, ap: 0.022 },
  { t: 9.8, p: [-0.22, 0.96, 2.52], l: [-0.02, 0.57, 0.08], fov: 33, ap: 0.022 },
  { t: 12.1, p: [-0.18, 1.02, 2.68], l: [-0.01, 0.68, 0.07], fov: 34, ap: 0.02 },
  { t: 14.9, p: [0.16, 2.36, 4.75], l: [0.0, 2.25, 0.02], fov: 38, ap: 0.014 },
  { t: 16.0, p: [0.24, 3.04, 4.05], l: [0.0, 2.74, 0.0], fov: 37, ap: 0.015 },
  { t: 17.6, p: [0.26, 2.98, 4.28], l: [0.0, 2.66, 0.0], fov: 38, ap: 0.014 },
  { t: 19.6, p: [0.34, 2.32, 6.35], l: [0.0, 1.72, 0.0], fov: 40, ap: 0.01 },
  { t: 21.4, p: [0.46, 2.42, 8.25], l: [0.0, 1.5, 0.0], fov: 42, ap: 0.008 },
  { t: 26.8, p: [0.46, 2.42, 8.25], l: [0.0, 1.5, 0.0], fov: 42, ap: 0.008 },
  { t: 29.4, p: [0.46, 2.42, 8.25], l: [0.0, 1.5, 0.0], fov: 42, ap: 0.008 },
];

/** Fritsch-Carlson monotone piecewise cubic Hermite interpolation (no overshoot). */
const monoSpline = (ts: number[], vs: number[], t: number): number => {
  const n = ts.length;
  if (t <= ts[0]) return vs[0];
  if (t >= ts[n - 1]) return vs[n - 1];

  const d: number[] = [];
  const h: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    h.push(ts[i + 1] - ts[i]);
    d.push((vs[i + 1] - vs[i]) / h[i]);
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      const w1 = 2 * h[i] + h[i - 1];
      const w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }

  let k = 0;
  for (let i = 0; i < n - 1; i++) {
    if (t >= ts[i] && t <= ts[i + 1]) {
      k = i;
      break;
    }
  }
  const s = (t - ts[k]) / h[k];
  const s2 = s * s;
  const s3 = s2 * s;
  return (
    (2 * s3 - 3 * s2 + 1) * vs[k] +
    (s3 - 2 * s2 + s) * h[k] * m[k] +
    (-2 * s3 + 3 * s2) * vs[k + 1] +
    (s3 - s2) * h[k] * m[k + 1]
  );
};

export interface CamSample {
  p: V3;
  l: V3;
  fov: number;
  fd: number;
  ap: number;
}

export const camAt = (t: number, keys: CamKey[] = PROOF_CAM_KEYS): CamSample => {
  const ts = keys.map((k) => k.t);
  const px = monoSpline(ts, keys.map((k) => k.p[0]), t);
  const py = monoSpline(ts, keys.map((k) => k.p[1]), t);
  const pz = monoSpline(ts, keys.map((k) => k.p[2]), t);
  const lx = monoSpline(ts, keys.map((k) => k.l[0]), t);
  const ly = monoSpline(ts, keys.map((k) => k.l[1]), t);
  const lz = monoSpline(ts, keys.map((k) => k.l[2]), t);
  const fov = monoSpline(ts, keys.map((k) => k.fov), t);
  const ap = monoSpline(ts, keys.map((k) => k.ap), t);
  const fd = Math.hypot(px - lx, py - ly, pz - lz);
  return { p: [px, py, pz], l: [lx, ly, lz], fov, fd, ap };
};
