/**
 * Deterministic timing, seeded PRNG, balloon profile math, and per-shot monotone
 * Hermite camera choreography for 031-orange-balloon (`v1` Proof + Full 840f Short).
 */
export type V3 = [number, number, number];

export const FPS = 30;
export const PROOF_FRAMES = 144;
export const PROOF_DURATION = PROOF_FRAMES / FPS; // 4.80s

// Locked dry Aiden take duration = 25.04s, captions tail = 25.18s (+6f settle -> 762f)
export const STORY_FRAMES = 762; // 25.40s
export const ENGAGEMENT_FRAMES = 78; // 2.60s untouched studio Engagement ending (f762..839)
export const TOTAL_FRAMES = STORY_FRAMES + ENGAGEMENT_FRAMES; // 840 (28.00s exact)

export const SHOTS = {
  s1End: 4.9, // f147
  s2End: 9.0, // f270
  s3End: 15.0, // f450
  s4End: 20.6, // f618
  storyEnd: STORY_FRAMES / FPS, // 25.40s (f762)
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

export const WORLD = {
  tableY: 0,
  peelPos: [-0.47, 0.0, 0.24] as V3,
  orangeHalfPos: [-0.74, 0.0, -0.58] as V3,
  balloonBasePos: [0.43, 0.0, -0.06] as V3,
  balloonKnotY: 0.14, // Bottom knot suspended nicely on taut cotton tether above walnut puck weight
  balloonHeight: 1.16, // Apex at y=1.16 -> fills mobile vertical frame gracefully without excessive top void
  balloonWaistY: 0.74,
  balloonMaxR: 0.41,
  impactY: 0.74,
  impactAngleRad: Math.PI - 0.18, // Facing peel (-X, slight front +Z)
  popTimeS: 1.83, // Frame 55 — synced directly to Aiden word "pop" (1.82..2.18s)
  handoffS: 1.98, // Frame 59 — crisp 4-frame rupture handoff to flying limp latex ribbons (zero diamond peak hang)
  macroDropHitS: 9.73, // Frame 292 — Shot 03 golden limonene droplet lands softly on curved rubber wall
  macroRipTimeS: 19.96, // Frame 599 — Shot 04 slow-mo tear snaps open on Aiden word "burst."
};

/** Single source of truth for balloon outer radius at world height `y` (tabletop coords). */
export const evalBalloonRadius = (y: number): number => {
  const yLocal = y - WORLD.balloonKnotY;
  const spanH = WORLD.balloonHeight - WORLD.balloonKnotY;
  const v = clamp(yLocal / spanH, 0, 1);
  if (v <= 0.03) return 0.048 * Math.sin((v / 0.03) * Math.PI * 0.5);
  if (v <= 0.09) return 0.025 + smoothstep(0.03, 0.09, v) * 0.040;
  if (y >= WORLD.balloonWaistY) {
    const crownSpan = Math.max(0.05, WORLD.balloonHeight - WORLD.balloonWaistY);
    const tCap = clamp((y - WORLD.balloonWaistY) / crownSpan, 0, 1);
    return WORLD.balloonMaxR * Math.sqrt(Math.max(0, 1 - tCap * tCap));
  }
  const lowBase = WORLD.balloonKnotY + 0.09 * spanH;
  const tLow = clamp((y - lowBase) / Math.max(0.05, WORLD.balloonWaistY - lowBase), 0, 1);
  return 0.065 + (WORLD.balloonMaxR - 0.065) * smootherstep(0, 1, tLow);
};

const impactR = evalBalloonRadius(WORLD.impactY);
export const IMPACT_LOCAL: V3 = [
  Math.cos(WORLD.impactAngleRad) * impactR,
  WORLD.impactY,
  Math.sin(WORLD.impactAngleRad) * impactR,
];
export const IMPACT_WORLD: V3 = [
  WORLD.balloonBasePos[0] + IMPACT_LOCAL[0],
  WORLD.balloonBasePos[1] + IMPACT_LOCAL[1],
  WORLD.balloonBasePos[2] + IMPACT_LOCAL[2],
];

export interface CamKey {
  t: number;
  p: V3;
  l: V3;
  fov: number;
  ap: number;
}

/**
 * Shot 01 camera: closer, slightly raised 3/4 kitchen view keeping whole peel, halved orange,
 * tethered cobalt balloon, and spray gap comfortably inside `y ~ 480..1120px` above captions.
 */
export const PROOF_CAM_KEYS: CamKey[] = [
  { t: 0.0, p: [-0.02, 1.22, 4.78], l: [0.00, 0.48, 0.02], fov: 40.0, ap: 0.008 },
  { t: 1.05, p: [0.01, 1.18, 4.64], l: [0.02, 0.50, 0.02], fov: 39.5, ap: 0.009 },
  { t: 1.95, p: [0.04, 1.16, 4.58], l: [0.03, 0.48, 0.02], fov: 39.5, ap: 0.009 },
  { t: 3.15, p: [-0.04, 1.18, 4.70], l: [-0.01, 0.40, 0.04], fov: 40.0, ap: 0.008 },
  { t: 4.80, p: [-0.10, 1.16, 4.58], l: [-0.06, 0.36, 0.06], fov: 39.5, ap: 0.008 },
];

export const FILM_SHOT1_KEYS: CamKey[] = [
  { t: 0.0, p: [-0.02, 1.22, 4.78], l: [0.00, 0.48, 0.02], fov: 40.0, ap: 0.008 },
  { t: 1.05, p: [0.01, 1.18, 4.64], l: [0.02, 0.50, 0.02], fov: 39.5, ap: 0.009 },
  { t: 1.95, p: [0.04, 1.16, 4.58], l: [0.03, 0.48, 0.02], fov: 39.5, ap: 0.009 },
  { t: 3.15, p: [-0.04, 1.18, 4.70], l: [-0.01, 0.40, 0.04], fov: 40.0, ap: 0.008 },
  { t: 4.45, p: [-0.07, 1.14, 4.52], l: [-0.05, 0.36, 0.06], fov: 39.5, ap: 0.008 },
  { t: 4.90, p: [-0.11, 1.04, 4.20], l: [-0.12, 0.34, 0.10], fov: 38.8, ap: 0.010 },
];

// Shot 02 (4.90..9.00s): Side-three-quarter angle puts halved orange cleanly top-right away from top-left UNKNOWNENERGY wordmark
export const FILM_SHOT2_KEYS: CamKey[] = [
  { t: 4.90, p: [0.48, 0.42, 0.98], l: [-0.21, 0.19, 0.29], fov: 31.5, ap: 0.017 },
  { t: 6.20, p: [0.42, 0.44, 0.96], l: [-0.18, 0.20, 0.28], fov: 31.0, ap: 0.018 },
  { t: 7.75, p: [0.12, 0.62, 1.44], l: [-0.04, 0.44, 0.12], fov: 32.5, ap: 0.017 },
  { t: 9.00, p: [-0.12, 0.72, 1.36], l: [-0.02, 0.66, -0.04], fov: 33.0, ap: 0.016 },
];

// Shots 03 & 04 (9.00..20.60s): Matches f270 approaching oil bead -> solvent weakening -> tear recoil
export const FILM_SHOT34_KEYS: CamKey[] = [
  { t: 9.00, p: [-0.38, 0.82, 1.18], l: [-0.02, 0.68, -0.02], fov: 32.0, ap: 0.016 },
  { t: 10.60, p: [-0.36, 0.82, 1.02], l: [0.04, 0.66, -0.01], fov: 31.0, ap: 0.018 },
  { t: 13.80, p: [-0.34, 0.80, 0.98], l: [0.04, 0.66, -0.01], fov: 31.0, ap: 0.018 },
  { t: 15.10, p: [-0.44, 0.86, 1.34], l: [0.08, 0.66, -0.02], fov: 33.5, ap: 0.014 },
  { t: 18.20, p: [-0.42, 0.86, 1.48], l: [0.10, 0.64, -0.02], fov: 34.0, ap: 0.013 },
  { t: 19.95, p: [-0.40, 0.84, 1.56], l: [0.12, 0.60, -0.02], fov: 34.5, ap: 0.012 },
  { t: 20.60, p: [-0.38, 0.78, 1.72], l: [0.12, 0.46, -0.02], fov: 35.5, ap: 0.011 },
];

// Shot 05 & Engagement background (20.60..28.00s): Look slightly lower so peel & scraps sit cleanly ABOVE y=1210 Engagement card
export const FILM_SHOT5_KEYS: CamKey[] = [
  { t: 20.60, p: [-0.02, 1.28, 4.78], l: [0.00, 0.21, 0.04], fov: 40.0, ap: 0.008 },
  { t: 22.80, p: [-0.04, 1.27, 4.70], l: [-0.02, 0.20, 0.04], fov: 39.6, ap: 0.009 },
  { t: 24.40, p: [-0.06, 1.25, 4.62], l: [-0.04, 0.19, 0.05], fov: 39.4, ap: 0.009 },
  { t: 25.40, p: [-0.04, 1.27, 4.68], l: [-0.03, 0.19, 0.04], fov: 39.6, ap: 0.008 },
  { t: 28.00, p: [-0.03, 1.27, 4.72], l: [-0.02, 0.20, 0.04], fov: 39.8, ap: 0.008 },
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

const evalSpline = (ts: number[], vs: number[], t: number): number => {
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

export const camAt = (t: number, keys: CamKey[] = PROOF_CAM_KEYS): CamPose => {
  const ts = keys.map((k) => k.t);
  const p: V3 = [
    evalSpline(ts, keys.map((k) => k.p[0]), t),
    evalSpline(ts, keys.map((k) => k.p[1]), t),
    evalSpline(ts, keys.map((k) => k.p[2]), t),
  ];
  const l: V3 = [
    evalSpline(ts, keys.map((k) => k.l[0]), t),
    evalSpline(ts, keys.map((k) => k.l[1]), t),
    evalSpline(ts, keys.map((k) => k.l[2]), t),
  ];
  const fov = evalSpline(ts, keys.map((k) => k.fov), t);
  const ap = evalSpline(ts, keys.map((k) => k.ap), t);
  const fd = Math.hypot(p[0] - l[0], p[1] - l[1], p[2] - l[2]);
  return { p, l, fov, fd, ap };
};

export const shotAt = (t: number): 1 | 2 | 3 | 4 | 5 => {
  if (t < SHOTS.s1End) return 1;
  if (t < SHOTS.s2End) return 2;
  if (t < SHOTS.s3End) return 3;
  if (t < SHOTS.s4End) return 4;
  return 5;
};

/** Evaluates per-shot Hermite camera without unwanted cross-cut interpolation drift. */
export const camAtFilm = (t: number): CamPose => {
  const s = shotAt(t);
  if (s === 1) return camAt(t, FILM_SHOT1_KEYS);
  if (s === 2) return camAt(t, FILM_SHOT2_KEYS);
  if (s === 3 || s === 4) return camAt(t, FILM_SHOT34_KEYS);
  return camAt(t, FILM_SHOT5_KEYS);
};
