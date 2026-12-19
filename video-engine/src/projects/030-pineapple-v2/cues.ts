/**
 * Deterministic timing, seeded PRNG, and monotone Hermite camera choreography
 * for 030-pineapple v2 (Full narration-aligned film + Gate 2 proof/ending compatibility).
 */
export type V3 = [number, number, number];

export const FPS = 30;
export const PROOF_FRAMES = 144;
export const PROOF_DURATION = PROOF_FRAMES / FPS;

// Locked story-v2 narration finishes "puddle!" at 24.18s (f725);
// hold until 24.80s (744 frames) for clean caption tail + settling wobble before 78f Engagement.
export const STORY_FRAMES = 744;
export const ENGAGEMENT_FRAMES = 78;
export const TOTAL_FRAMES = STORY_FRAMES + ENGAGEMENT_FRAMES; // 822 frames = 27.40s
export const STORY_DURATION = STORY_FRAMES / FPS;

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

export const WORLD = {
  tableY: 0,
  plateRadius: 0.43,
  plateRimHeight: 0.056,
  plateSurfaceY: 0.030,
  freshPlatePos: [-0.36, 0, 0.28] as V3,
  cannedPlatePos: [0.37, 0, -0.22] as V3,
  freshPineapplePropPos: [-0.50, 0, -0.88] as V3,
  domeBottomR: 0.295,
  domeTopR: 0.205,
  domeHeight: 0.42,
};

export interface CamKey {
  t: number;
  p: V3;
  l: V3;
  fov: number;
  ap: number;
}

/**
 * Gate 2 proof choreography (preserved cleanly with tighter prominent framing + earlier cutaway pivot).
 */
export const PROOF_CAM_KEYS: CamKey[] = [
  { t: 0.0, p: [0.04, 1.22, 4.56], l: [0.0, 0.21, 0.02], fov: 39, ap: 0.007 },
  { t: 1.25, p: [0.03, 1.18, 4.46], l: [0.0, 0.19, 0.02], fov: 39, ap: 0.008 },
  { t: 2.55, p: [0.03, 1.16, 4.44], l: [0.0, 0.19, 0.02], fov: 39, ap: 0.008 },
  { t: 3.15, p: [0.02, 1.14, 4.38], l: [-0.02, 0.19, -0.02], fov: 39, ap: 0.009 },
  { t: 4.80, p: [-0.24, 0.94, 2.28], l: [-0.46, 0.26, -0.86], fov: 36, ap: 0.012 },
];

export const ENDING_CAM_KEYS: CamKey[] = [
  { t: 0.0, p: [0.04, 1.22, 4.54], l: [0.0, 0.20, 0.02], fov: 39, ap: 0.008 },
  { t: 2.1, p: [0.05, 1.17, 4.46], l: [0.02, 0.21, 0.0], fov: 39, ap: 0.008 },
  { t: 3.25, p: [-0.01, 1.16, 4.46], l: [-0.02, 0.19, 0.03], fov: 39, ap: 0.008 },
  { t: 4.40, p: [0.03, 1.20, 4.52], l: [0.0, 0.19, 0.02], fov: 39, ap: 0.008 },
  { t: 7.00, p: [0.05, 1.24, 4.62], l: [0.01, 0.18, 0.02], fov: 39, ap: 0.008 },
];

export const FILM_CAM_KEYS: CamKey[] = [
  // Shot 01 — Opening Contradiction (closer 3/4 view maximizing twin dessert legibility)
  { t: 0.0, p: [0.04, 1.22, 4.56], l: [0.0, 0.21, 0.02], fov: 39, ap: 0.007 },
  { t: 1.4, p: [0.03, 1.18, 4.46], l: [0.0, 0.19, 0.02], fov: 39, ap: 0.008 },
  { t: 2.75, p: [0.03, 1.16, 4.44], l: [0.01, 0.19, 0.01], fov: 39, ap: 0.008 },
  { t: 3.45, p: [-0.01, 1.12, 4.10], l: [-0.12, 0.20, -0.22], fov: 38.5, ap: 0.010 },
  { t: 4.23, p: [-0.26, 0.88, 1.98], l: [-0.42, 0.22, -0.76], fov: 36, ap: 0.014 },

  // Shot 02 — Inside Fresh Pineapple & Bromelain (local coords around [0, 0.3, 0] in micro stage)
  { t: 4.24, p: [0.18, 0.42, 3.85], l: [0.0, 0.14, 0.0], fov: 37, ap: 0.012 },
  { t: 5.35, p: [0.08, 0.22, 2.95], l: [0.0, 0.12, 0.0], fov: 35, ap: 0.015 },
  { t: 6.80, p: [-0.05, 0.18, 2.48], l: [0.0, 0.12, 0.0], fov: 34, ap: 0.016 },
  { t: 7.50, p: [-0.08, 0.20, 2.60], l: [0.0, 0.12, 0.0], fov: 35, ap: 0.015 },

  // Shot 03 — Normal Gelatin Protein Network Trapping Water
  { t: 7.51, p: [0.14, 0.36, 4.05], l: [0.0, 0.08, 0.0], fov: 38, ap: 0.010 },
  { t: 9.80, p: [0.05, 0.24, 3.58], l: [0.0, 0.06, 0.0], fov: 37, ap: 0.012 },
  { t: 12.10, p: [-0.06, 0.18, 3.25], l: [0.0, 0.05, 0.0], fov: 36, ap: 0.013 },
  { t: 12.80, p: [-0.04, 0.20, 3.30], l: [0.0, 0.05, 0.0], fov: 36, ap: 0.013 },

  // Shot 04 — Bromelain Cleavage on "cuts" & Unraveling Mixture
  { t: 14.05, p: [-0.02, 0.18, 3.12], l: [0.0, 0.04, 0.0], fov: 36, ap: 0.014 },
  { t: 15.65, p: [0.08, 0.28, 3.92], l: [0.0, -0.02, 0.0], fov: 38, ap: 0.011 },
  { t: 17.20, p: [0.12, 0.32, 4.22], l: [0.0, -0.06, 0.0], fov: 39, ap: 0.010 },

  // Shot 05 — Canning Heat Steams & Disables Bromelain cleanly above vessel rim
  { t: 17.21, p: [-0.12, 0.44, 3.92], l: [0.0, -0.22, -0.10], fov: 38, ap: 0.011 },
  { t: 18.25, p: [0.02, 0.34, 2.95], l: [0.0, 0.24, 0.16], fov: 35, ap: 0.014 },
  { t: 20.12, p: [0.06, 0.32, 2.85], l: [0.0, 0.24, 0.16], fov: 35, ap: 0.014 },

  // Shot 06 — Return to Prominent Twin Kitchen Desserts + Engagement
  { t: 20.13, p: [0.04, 1.22, 4.54], l: [0.0, 0.20, 0.02], fov: 39, ap: 0.008 },
  { t: 22.35, p: [0.05, 1.17, 4.46], l: [0.02, 0.21, 0.0], fov: 39, ap: 0.008 }, // "wobbly dessert"
  { t: 23.60, p: [-0.01, 1.16, 4.46], l: [-0.02, 0.19, 0.03], fov: 39, ap: 0.008 }, // "instead of a puddle!"
  { t: 24.45, p: [0.03, 1.19, 4.50], l: [0.0, 0.19, 0.02], fov: 39, ap: 0.008 }, // clean thumbnail-ready settle f734..743
  { t: 27.40, p: [0.05, 1.23, 4.58], l: [0.01, 0.18, 0.02], fov: 39, ap: 0.008 },
];

const monotoneSlopes = (ts: number[], vs: number[]): number[] => {
  const n = ts.length;
  const d: number[] = new Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    d[i] = (vs[i + 1] - vs[i]) / Math.max(1e-6, ts[i + 1] - ts[i]);
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      const h0 = ts[i] - ts[i - 1];
      const h1 = ts[i + 1] - ts[i];
      const w1 = 2 * h1 + h0;
      const w2 = h1 + 2 * h0;
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(d[i]) < 1e-8) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const sq = a * a + b * b;
      if (sq > 9) {
        const k = 3 / Math.sqrt(sq);
        m[i] = k * a * d[i];
        m[i + 1] = k * b * d[i];
      }
    }
  }
  return m;
};

const evalSplineSegment = (ts: number[], vs: number[], t: number): number => {
  if (t <= ts[0]) return vs[0];
  if (t >= ts[ts.length - 1]) return vs[ts.length - 1];
  const m = monotoneSlopes(ts, vs);
  let k = 0;
  for (let i = 0; i < ts.length - 1; i++) {
    if (t >= ts[i] && t <= ts[i + 1]) {
      k = i;
      break;
    }
  }
  const h = Math.max(1e-6, ts[k + 1] - ts[k]);
  const s = (t - ts[k]) / h;
  const s2 = s * s;
  const s3 = s2 * s;
  return (
    (2 * s3 - 3 * s2 + 1) * vs[k] +
    (s3 - 2 * s2 + s) * h * m[k] +
    (-2 * s3 + 3 * s2) * vs[k + 1] +
    (s3 - s2) * h * m[k + 1]
  );
};

export interface CamPose {
  p: V3;
  l: V3;
  fov: number;
  fd: number;
  ap: number;
}

/**
 * Evaluates monotone Hermite camera pose. For FILM_CAM_KEYS, segments separated by
 * a deliberate scene coordinate transition (`t = 4.23->4.24`, `7.50->7.51`, `17.20->17.21`,
 * `20.12->20.13`) evaluate cleanly inside their contiguous scene segment so Hermite
 * tangents never bleed across scene boundaries.
 */
export const camAt = (t: number, keys: CamKey[] = PROOF_CAM_KEYS): CamPose => {
  let segmentKeys = keys;
  if (keys === FILM_CAM_KEYS) {
    if (t < 4.235) segmentKeys = keys.slice(0, 5);
    else if (t < 7.505) segmentKeys = keys.slice(5, 9);
    else if (t < 17.205) segmentKeys = keys.slice(9, 16);
    else if (t < 20.125) segmentKeys = keys.slice(16, 19);
    else segmentKeys = keys.slice(19);
  }
  const ts = segmentKeys.map((k) => k.t);
  const p: V3 = [
    evalSplineSegment(ts, segmentKeys.map((k) => k.p[0]), t),
    evalSplineSegment(ts, segmentKeys.map((k) => k.p[1]), t),
    evalSplineSegment(ts, segmentKeys.map((k) => k.p[2]), t),
  ];
  const l: V3 = [
    evalSplineSegment(ts, segmentKeys.map((k) => k.l[0]), t),
    evalSplineSegment(ts, segmentKeys.map((k) => k.l[1]), t),
    evalSplineSegment(ts, segmentKeys.map((k) => k.l[2]), t),
  ];
  const fov = evalSplineSegment(ts, segmentKeys.map((k) => k.fov), t);
  const ap = evalSplineSegment(ts, segmentKeys.map((k) => k.ap), t);
  const fd = Math.hypot(p[0] - l[0], p[1] - l[1], p[2] - l[2]);
  return { p, l, fov, fd, ap };
};
