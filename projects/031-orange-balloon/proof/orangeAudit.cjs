"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/projects/031-orange-balloon/orangeAudit.ts
var THREE = __toESM(require("three"));

// src/projects/031-orange-balloon/cues.ts
var FPS = 30;
var PROOF_FRAMES = 144;
var PROOF_DURATION = PROOF_FRAMES / FPS;
var STORY_FRAMES = 762;
var ENGAGEMENT_FRAMES = 78;
var TOTAL_FRAMES = STORY_FRAMES + ENGAGEMENT_FRAMES;
var SHOTS = {
  s1End: 4.9,
  // f147
  s2End: 9,
  // f270
  s3End: 15,
  // f450
  s4End: 20.6,
  // f618
  storyEnd: STORY_FRAMES / FPS
  // 25.40s (f762)
};
var clamp = (v, lo = 0, hi = 1) => v < lo ? lo : v > hi ? hi : v;
var smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
var smootherstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * t * (t * (t * 6 - 15) + 10);
};
var WORLD = {
  tableY: 0,
  peelPos: [-0.47, 0, 0.24],
  orangeHalfPos: [-0.74, 0, -0.58],
  balloonBasePos: [0.43, 0, -0.06],
  balloonKnotY: 0.14,
  // Bottom knot suspended nicely on taut cotton tether above walnut puck weight
  balloonHeight: 1.16,
  // Apex at y=1.16 -> fills mobile vertical frame gracefully without excessive top void
  balloonWaistY: 0.74,
  balloonMaxR: 0.41,
  impactY: 0.74,
  impactAngleRad: Math.PI - 0.18,
  // Facing peel (-X, slight front +Z)
  popTimeS: 1.83,
  // Frame 55 — synced directly to Aiden word "pop" (1.82..2.18s)
  handoffS: 2.04,
  // Frame 61 — clean single-frame swap from tearing shell to crumpled scraps
  macroDropHitS: 9.73,
  // Frame 292 — Shot 03 golden limonene droplet lands softly on curved rubber wall
  macroRipTimeS: 19.96
  // Frame 599 — Shot 04 slow-mo tear snaps open on Aiden word "burst."
};
var evalBalloonRadius = (y) => {
  const yLocal = y - WORLD.balloonKnotY;
  const spanH = WORLD.balloonHeight - WORLD.balloonKnotY;
  const v = clamp(yLocal / spanH, 0, 1);
  if (v <= 0.03) return 0.048 * Math.sin(v / 0.03 * Math.PI * 0.5);
  if (v <= 0.09) return 0.025 + smoothstep(0.03, 0.09, v) * 0.04;
  if (y >= WORLD.balloonWaistY) {
    const crownSpan = Math.max(0.05, WORLD.balloonHeight - WORLD.balloonWaistY);
    const tCap = clamp((y - WORLD.balloonWaistY) / crownSpan, 0, 1);
    return WORLD.balloonMaxR * Math.cos(tCap * Math.PI * 0.5);
  }
  const lowBase = WORLD.balloonKnotY + 0.09 * spanH;
  const tLow = clamp((y - lowBase) / Math.max(0.05, WORLD.balloonWaistY - lowBase), 0, 1);
  return 0.065 + (WORLD.balloonMaxR - 0.065) * smootherstep(0, 1, tLow);
};
var impactR = evalBalloonRadius(WORLD.impactY);
var IMPACT_LOCAL = [
  Math.cos(WORLD.impactAngleRad) * impactR,
  WORLD.impactY,
  Math.sin(WORLD.impactAngleRad) * impactR
];
var IMPACT_WORLD = [
  WORLD.balloonBasePos[0] + IMPACT_LOCAL[0],
  WORLD.balloonBasePos[1] + IMPACT_LOCAL[1],
  WORLD.balloonBasePos[2] + IMPACT_LOCAL[2]
];
var PROOF_CAM_KEYS = [
  { t: 0, p: [-0.02, 1.22, 4.78], l: [0, 0.48, 0.02], fov: 40, ap: 8e-3 },
  { t: 1.05, p: [0.01, 1.18, 4.64], l: [0.02, 0.5, 0.02], fov: 39.5, ap: 9e-3 },
  { t: 1.95, p: [0.04, 1.16, 4.58], l: [0.03, 0.48, 0.02], fov: 39.5, ap: 9e-3 },
  { t: 3.15, p: [-0.04, 1.18, 4.7], l: [-0.01, 0.4, 0.04], fov: 40, ap: 8e-3 },
  { t: 4.8, p: [-0.1, 1.16, 4.58], l: [-0.06, 0.36, 0.06], fov: 39.5, ap: 8e-3 }
];
var FILM_SHOT1_KEYS = [
  { t: 0, p: [-0.02, 1.22, 4.78], l: [0, 0.48, 0.02], fov: 40, ap: 8e-3 },
  { t: 1.05, p: [0.01, 1.18, 4.64], l: [0.02, 0.5, 0.02], fov: 39.5, ap: 9e-3 },
  { t: 1.95, p: [0.04, 1.16, 4.58], l: [0.03, 0.48, 0.02], fov: 39.5, ap: 9e-3 },
  { t: 3.15, p: [-0.04, 1.18, 4.7], l: [-0.01, 0.4, 0.04], fov: 40, ap: 8e-3 },
  { t: 4.45, p: [-0.07, 1.14, 4.52], l: [-0.05, 0.36, 0.06], fov: 39.5, ap: 8e-3 },
  { t: 4.9, p: [-0.11, 1.04, 4.2], l: [-0.12, 0.34, 0.1], fov: 38.8, ap: 0.01 }
];
var FILM_SHOT2_KEYS = [
  { t: 4.9, p: [-0.62, 0.48, 1.38], l: [-0.39, 0.25, 0.28], fov: 32, ap: 0.017 },
  { t: 6.4, p: [-0.56, 0.46, 1.24], l: [-0.35, 0.27, 0.25], fov: 31.5, ap: 0.018 },
  { t: 7.75, p: [-0.46, 0.5, 1.3], l: [-0.22, 0.36, 0.18], fov: 32.5, ap: 0.017 },
  { t: 9, p: [-0.34, 0.62, 1.38], l: [-0.04, 0.56, 0.06], fov: 33, ap: 0.016 }
];
var FILM_SHOT34_KEYS = [
  { t: 9, p: [-0.4, 0.84, 1.12], l: [0.02, 0.64, -0.02], fov: 31.5, ap: 0.016 },
  { t: 10.6, p: [-0.36, 0.82, 1.02], l: [0.04, 0.66, -0.01], fov: 31, ap: 0.018 },
  { t: 13.8, p: [-0.34, 0.8, 0.98], l: [0.04, 0.66, -0.01], fov: 31, ap: 0.018 },
  { t: 15.1, p: [-0.44, 0.86, 1.34], l: [0.08, 0.66, -0.02], fov: 33.5, ap: 0.014 },
  { t: 18.2, p: [-0.42, 0.86, 1.48], l: [0.1, 0.64, -0.02], fov: 34, ap: 0.013 },
  { t: 19.95, p: [-0.4, 0.84, 1.56], l: [0.12, 0.6, -0.02], fov: 34.5, ap: 0.012 },
  { t: 20.6, p: [-0.38, 0.78, 1.72], l: [0.12, 0.46, -0.02], fov: 35.5, ap: 0.011 }
];
var FILM_SHOT5_KEYS = [
  { t: 20.6, p: [-0.02, 1.24, 4.72], l: [0, 0.3, 0.04], fov: 40, ap: 8e-3 },
  { t: 22.8, p: [-0.04, 1.22, 4.62], l: [-0.02, 0.29, 0.04], fov: 39.5, ap: 9e-3 },
  { t: 24.4, p: [-0.07, 1.2, 4.5], l: [-0.04, 0.28, 0.05], fov: 39.2, ap: 9e-3 },
  { t: 25.4, p: [-0.05, 1.22, 4.58], l: [-0.03, 0.29, 0.04], fov: 39.5, ap: 8e-3 },
  { t: 28, p: [-0.03, 1.22, 4.64], l: [-0.02, 0.3, 0.04], fov: 39.8, ap: 8e-3 }
];
var monotoneSlopes = (ts, vs) => {
  const n = ts.length;
  const d = new Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    d[i] = (vs[i + 1] - vs[i]) / Math.max(1e-6, ts[i + 1] - ts[i]);
  }
  const m = new Array(n).fill(0);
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
var evalSpline = (ts, vs, t) => {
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
  return (2 * s3 - 3 * s2 + 1) * vs[k] + (s3 - 2 * s2 + s) * h * m[k] + (-2 * s3 + 3 * s2) * vs[k + 1] + (s3 - s2) * h * m[k + 1];
};
var camAt = (t, keys = PROOF_CAM_KEYS) => {
  const ts = keys.map((k) => k.t);
  const p = [
    evalSpline(ts, keys.map((k) => k.p[0]), t),
    evalSpline(ts, keys.map((k) => k.p[1]), t),
    evalSpline(ts, keys.map((k) => k.p[2]), t)
  ];
  const l = [
    evalSpline(ts, keys.map((k) => k.l[0]), t),
    evalSpline(ts, keys.map((k) => k.l[1]), t),
    evalSpline(ts, keys.map((k) => k.l[2]), t)
  ];
  const fov = evalSpline(ts, keys.map((k) => k.fov), t);
  const ap = evalSpline(ts, keys.map((k) => k.ap), t);
  const fd = Math.hypot(p[0] - l[0], p[1] - l[1], p[2] - l[2]);
  return { p, l, fov, fd, ap };
};
var shotAt = (t) => {
  if (t < SHOTS.s1End) return 1;
  if (t < SHOTS.s2End) return 2;
  if (t < SHOTS.s3End) return 3;
  if (t < SHOTS.s4End) return 4;
  return 5;
};
var camAtFilm = (t) => {
  const s = shotAt(t);
  if (s === 1) return camAt(t, FILM_SHOT1_KEYS);
  if (s === 2) return camAt(t, FILM_SHOT2_KEYS);
  if (s === 3 || s === 4) return camAt(t, FILM_SHOT34_KEYS);
  return camAt(t, FILM_SHOT5_KEYS);
};

// src/projects/031-orange-balloon/orangeAudit.ts
var camViolations = 0;
var contactViolations = 0;
var marginViolations = 0;
var minMarginPx = Infinity;
var peelBalloonGap = Math.hypot(
  WORLD.peelPos[0] + 0.24 - (WORLD.balloonBasePos[0] - WORLD.balloonMaxR),
  WORLD.peelPos[2] - WORLD.balloonBasePos[2]
);
if (peelBalloonGap < 0.22) {
  contactViolations++;
}
var project = (pt, camPose) => {
  const cam = new THREE.PerspectiveCamera(camPose.fov, 1080 / 1920, 0.1, 45);
  cam.position.set(...camPose.p);
  cam.lookAt(...camPose.l);
  cam.updateMatrixWorld(true);
  const v = new THREE.Vector3(...pt).project(cam);
  return {
    x: (v.x * 0.5 + 0.5) * 1080,
    y: (-v.y * 0.5 + 0.5) * 1920,
    z: v.z
  };
};
for (let f = 0; f < PROOF_FRAMES; f++) {
  const t = f / FPS;
  const cam = camAt(t, PROOF_CAM_KEYS);
  if (cam.p[1] < 0.35 || cam.p[2] < 0.85) {
    camViolations++;
    console.error(`PROOF_CAM_VIOLATION frame=${f} p=${cam.p.join(",")}`);
  }
  const pts = [
    [WORLD.peelPos[0] - 0.22, 0.18, WORLD.peelPos[2]],
    [WORLD.balloonBasePos[0] + WORLD.balloonMaxR * 0.94, WORLD.balloonWaistY, WORLD.balloonBasePos[2]],
    [WORLD.balloonBasePos[0], WORLD.balloonHeight, WORLD.balloonBasePos[2]]
  ];
  for (const p of pts) {
    const sp = project(p, cam);
    const m = Math.min(sp.x, 1080 - sp.x, sp.y, 1920 - sp.y);
    if (m < minMarginPx) minMarginPx = m;
    if (sp.x < 36 || sp.x > 1044 || sp.y < 180 || sp.y > 1420) {
      marginViolations++;
      console.error(`PROOF_MARGIN_VIOLATION frame=${f} px=${sp.x.toFixed(1)} py=${sp.y.toFixed(1)}`);
    }
  }
}
var labelTargetScreen = null;
for (let f = 0; f < TOTAL_FRAMES; f++) {
  const t = f / FPS;
  const s = shotAt(t);
  const cam = camAtFilm(t);
  if (cam.p[1] < 0.35 || cam.p[2] < 0.82) {
    camViolations++;
    console.error(`FILM_CAM_VIOLATION frame=${f} shot=${s} p=${cam.p.join(",")}`);
  }
  if (f === 360) {
    const sp = project(IMPACT_WORLD, cam);
    labelTargetScreen = { x: Number(sp.x.toFixed(1)), y: Number(sp.y.toFixed(1)) };
  }
  if (s === 1 || s === 5) {
    const isIntactBalloon = s === 1 && t <= WORLD.handoffS;
    const pts = [
      [WORLD.peelPos[0] - 0.22, 0.18, WORLD.peelPos[2]],
      isIntactBalloon ? [WORLD.balloonBasePos[0] + WORLD.balloonMaxR * 0.94, WORLD.balloonWaistY, WORLD.balloonBasePos[2]] : [WORLD.balloonBasePos[0] + 0.18, 0.04, WORLD.balloonBasePos[2]],
      isIntactBalloon ? [WORLD.balloonBasePos[0], WORLD.balloonHeight, WORLD.balloonBasePos[2]] : [WORLD.balloonBasePos[0], 0.05, WORLD.balloonBasePos[2]]
    ];
    for (const p of pts) {
      const sp = project(p, cam);
      const m = Math.min(sp.x, 1080 - sp.x, sp.y, 1920 - sp.y);
      if (m < minMarginPx) minMarginPx = m;
      if (sp.x < 36 || sp.x > 1044 || sp.y < 180 || sp.y > 1420) {
        marginViolations++;
        console.error(`FILM_MARGIN_VIOLATION frame=${f} shot=${s} px=${sp.x.toFixed(1)} py=${sp.y.toFixed(1)}`);
      }
    }
  }
}
console.log(
  JSON.stringify(
    {
      proofFramesAudited: PROOF_FRAMES,
      filmFramesAudited: TOTAL_FRAMES,
      camViolations,
      contactViolations,
      marginViolations,
      peelToBalloonGapUnits: Number(peelBalloonGap.toFixed(3)),
      minSafeMarginPx: Number(minMarginPx.toFixed(1)),
      shot3LimoneneTargetScreenF360: labelTargetScreen
    },
    null,
    2
  )
);
if (camViolations || contactViolations || marginViolations) {
  process.exit(1);
}
