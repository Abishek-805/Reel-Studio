import { clamp, createRng, glassInnerRAtY, smootherstep, smoothstep, V3, WORLD } from './cues';
import { AttachedBubbleState, CreviceSite } from './RaisinMesh';

export type RaisinPhase =
  | 'air_drop'
  | 'sinking'
  | 'settling'
  | 'nucleating'
  | 'wobbling'
  | 'rising'
  | 'surface_release'
  | 'tipping';

export interface RaisinBodyState {
  id: string;
  position: V3;
  rotation: V3;
  phase: RaisinPhase;
  bubbles: AttachedBubbleState[];
  buoyancyRatio: number;
}

export interface FreeBubble {
  pos: V3;
  r: number;
  alpha: number;
}

export interface SplashDrop {
  pos: V3;
  r: number;
  alpha: number;
}

export interface PopBurst {
  x: number;
  z: number;
  ringScale: number;
  alpha: number;
  dropletDx: number;
  dropletDz: number;
  dropletY: number;
  dropletR: number;
}

export interface ProofWorldState {
  hero: RaisinBodyState;
  companions: RaisinBodyState[];
  freeBubbles: FreeBubble[];
  wallBubbles: FreeBubble[];
  splashDrops: SplashDrop[];
  popBursts: PopBurst[];
  splashIntensity: number;
  splashCenter: [number, number];
}

/** Compute deterministic bubble array from normalized charge level [0..1] and release mask [0..1]. */
const computeSiteBubbles = (
  sites: CreviceSite[],
  charge: number,
  releaseProgress: number,
  seed: number
): AttachedBubbleState[] => {
  const rng = createRng(seed + 419);
  return sites.map((site, idx) => {
    const startDelay = site.phase * 0.42;
    const growthT = clamp((charge - startDelay) / (1 - startDelay * 0.75), 0, 1);
    const maxR = 0.022 + 0.03 * (0.4 + 0.6 * site.depth) * (0.75 + 0.5 * rng());
    let radius = maxR * Math.pow(growthT, 0.58);

    const mergeT = site.mergeGroup >= 0 ? smoothstep(0.62, 0.96, charge) : 0;
    const lateralDrift: [number, number] = [
      site.mergeOffset[0] * mergeT,
      site.mergeOffset[2] * mergeT,
    ];
    const tangentialY = site.mergeGroup >= 0 ? site.mergeOffset[1] * mergeT : 0;

    let attached = true;
    let detachRise = 0;
    if (releaseProgress > 0) {
      const popThreshold = 0.05 + ((site.normal[1] * 0.5 + 0.5) * 0.42 + (1 - site.phase) * 0.38);
      const individualPop = clamp((releaseProgress - popThreshold * 0.78) / 0.22, 0, 1);
      if (individualPop > 0) {
        attached = false;
        radius *= Math.max(0, 1 - individualPop * 0.92);
        detachRise = individualPop * 0.16;
      }
    }

    return {
      siteIdx: idx,
      radius,
      attached,
      detachRise: detachRise + tangentialY,
      lateralDrift,
    };
  });
};

/** Continuous staggered cycle evaluator for companion raisins. */
const evalCompanionCycle = (
  id: string,
  sites: CreviceSite[],
  t: number,
  cycleOffset: number,
  period: number,
  anchorXZ: [number, number],
  seed: number
): RaisinBodyState => {
  const phaseTime = ((t + cycleOffset) % period) / period;
  const yBot = WORLD.glassFloorY + 0.195;
  const yTop = WORLD.liquidTopY - 0.18;

  let y = yBot;
  let charge = 0;
  let release = 0;
  let phase: RaisinPhase = 'nucleating';
  let tiltZ = 0.08;
  let pitchX = 0.05;
  let yawY = seed * 0.9;

  if (phaseTime < 0.26) {
    const u = phaseTime / 0.26;
    charge = smoothstep(0.05, 0.98, u);
    const wob = smoothstep(0.68, 1.0, u) * Math.sin(u * 26) * 0.09;
    y = yBot + 0.015 * smoothstep(0.75, 1.0, u);
    tiltZ = 0.1 + wob;
    phase = u > 0.7 ? 'wobbling' : 'nucleating';
  } else if (phaseTime < 0.58) {
    const u = smootherstep(0.26, 0.58, phaseTime);
    y = yBot + (yTop - yBot) * u;
    charge = 0.96 + 0.04 * u;
    tiltZ = 0.1 - 0.28 * u + Math.sin(u * 7 + seed) * 0.05;
    yawY += u * 0.42;
    phase = 'rising';
  } else if (phaseTime < 0.74) {
    const u = (phaseTime - 0.58) / 0.16;
    y = yTop - 0.05 * smootherstep(0.55, 1.0, u);
    charge = 1.0;
    release = smoothstep(0.0, 0.95, u);
    tiltZ = -0.18 + 0.52 * smootherstep(0.2, 1.0, u);
    pitchX = 0.05 + 0.24 * Math.sin(u * Math.PI);
    yawY += 0.42 + 0.35 * u;
    phase = u > 0.65 ? 'tipping' : 'surface_release';
  } else {
    const u = (phaseTime - 0.74) / 0.26;
    const dragEase = 1 - Math.pow(1 - u, 1.85);
    y = yTop - 0.05 - (yTop - 0.05 - yBot) * (0.12 * u + 0.88 * dragEase);
    charge = Math.max(0, 0.12 * (1 - u * 2.8));
    release = 0;
    tiltZ = 0.34 * (1 - smoothstep(0.5, 1.0, u)) + 0.1;
    pitchX = 0.15 * (1 - u);
    yawY += 0.77 + 0.22 * u;
    phase = 'sinking';
  }

  const maxR = Math.max(0.2, glassInnerRAtY(y) - 0.38);
  const radialLen = Math.hypot(anchorXZ[0], anchorXZ[1]);
  const scaleR = radialLen > maxR ? maxR / radialLen : 1;
  const swirl = Math.sin(t * 1.1 + seed) * 0.025;

  return {
    id,
    position: [anchorXZ[0] * scaleR + swirl, y, anchorXZ[1] * scaleR],
    rotation: [pitchX, yawY, tiltZ],
    phase,
    bubbles: computeSiteBubbles(sites, charge, release, seed),
    buoyancyRatio: clamp(charge * (1 - release), 0, 1),
  };
};

/** Proof simulation (5.0s Early Visual Gate preserved). */
const evalHeroProofState = (sites: CreviceSite[], t: number): RaisinBodyState => {
  const yFloor = WORLD.glassFloorY + 0.195;
  let x = -0.02;
  let z = 0.08;
  let y = yFloor;
  let rx = 0.06;
  let ry = 0.15;
  let rz = 0.08;
  let charge = 0;
  let phase: RaisinPhase = 'settling';

  if (t < 0.333) {
    const u = t / 0.333;
    y = 3.68 - (3.68 - WORLD.liquidTopY) * (u * u);
    x = -0.06 + 0.04 * u;
    z = 0.06 + 0.02 * u;
    rx = 0.25 - 0.12 * u;
    rz = -0.34 - 0.08 * u;
    phase = 'air_drop';
  } else if (t < 1.42) {
    const u = (t - 0.333) / (1.42 - 0.333);
    const dragDepth = 1 - Math.pow(1 - u, 2.35);
    const cushion = Math.sin(clamp((u - 0.85) / 0.15, 0, 1) * Math.PI) * -0.012;
    y = WORLD.liquidTopY - (WORLD.liquidTopY - yFloor) * dragDepth + cushion;
    x = -0.02 + Math.sin(u * Math.PI * 1.1) * 0.045;
    z = 0.08 + Math.sin(u * Math.PI) * 0.02;
    const settleRot = smoothstep(0.62, 1.0, u);
    rx = 0.13 + (1 - settleRot) * 0.28 * Math.sin(u * 3.8);
    ry = 0.15 + 0.16 * u;
    rz = -0.42 * (1 - settleRot) + 0.09 * settleRot;
    charge = smoothstep(0.82, 1.0, u) * 0.06;
    phase = u > 0.86 ? 'settling' : 'sinking';
  } else if (t < 2.86) {
    const u = (t - 1.42) / (2.86 - 1.42);
    y = yFloor;
    rx = 0.13;
    ry = 0.31;
    rz = 0.09;
    charge = 0.06 + 0.68 * smoothstep(0.02, 1.0, u);
    phase = 'nucleating';
  } else if (t < 3.46) {
    const u = (t - 2.86) / (3.46 - 2.86);
    const wobAngle = Math.sin(u * Math.PI * 3.2) * (0.04 + 0.09 * u);
    const hoverLift = smootherstep(0.58, 1.0, u) * 0.055;
    y = yFloor + hoverLift + Math.abs(wobAngle) * 0.06;
    x = -0.02 + Math.sin(u * 8) * 0.014 * u;
    rx = 0.13 + Math.cos(u * 9) * 0.03;
    ry = 0.31 + u * 0.06;
    rz = 0.09 + wobAngle;
    charge = 0.74 + 0.2 * smoothstep(0, 1, u);
    phase = 'wobbling';
  } else {
    const u = (t - 3.46) / (5.0 - 3.46);
    const climb = smootherstep(0.0, 1.0, u);
    const accelTail = Math.pow(u, 1.15);
    y = yFloor + 0.055 + (2.34 - (yFloor + 0.055)) * (0.45 * climb + 0.55 * accelTail);
    x = -0.02 + Math.sin(u * 4.2) * 0.05;
    z = 0.08 - Math.sin(u * 2.5) * 0.04;
    rx = 0.13 - 0.19 * smoothstep(0, 0.8, u);
    ry = 0.37 + u * 0.34;
    rz = 0.09 + Math.sin(u * 6.5) * 0.07;
    charge = 0.94 + 0.06 * smoothstep(0, 0.5, u);
    phase = 'rising';
  }

  return {
    id: 'hero',
    position: [x, y, z],
    rotation: [rx, ry, rz],
    phase,
    bubbles: computeSiteBubbles(sites, charge, 0, 101),
    buoyancyRatio: charge,
  };
};

/**
 * Full 26.80s (804-frame) Hero physical simulation aligned 1:1 with take-a timestamps:
 * 0.00-0.27s (f0..8): Drop entry into liquid
 * 0.27-4.67s (f8..140): Viscous underwater sink -> settle cleanly on glass floor ("At first, they sink.")
 * 4.67-6.40s (f140..192): Settled quiet rest as camera pushes into macro ("But watch what happens next.")
 * 6.40-11.60s (f192..348): Macro crevice nucleation & tangential bubble growth ("Tiny carbon dioxide bubbles collect along their wrinkled surfaces...")
 * 11.60-12.40s (f348..372): Buoyant torque wobble fighting gravity right on floor
 * 12.40-15.40s (f372..462): Buoyant ascent ("...lifting them like microscopic life jackets.")
 * 15.40-17.73s (f462..532): Surface meniscus cresting, individual bubble popping & body roll ("At the surface, the bubbles escape...")
 * 17.73-20.67s (f532..620): Loss of buoyancy, pitch nose-down & drag sink back to floor ("...and the raisins sink again. Then the cycle repeats!")
 * 20.67-26.80s (f620..804): Rapid second cycle charge -> wobble -> continuous ascent ("You've accidentally turned a glass of soda into a tiny underwater elevator.")
 */
const evalHeroFilmState = (sites: CreviceSite[], t: number): { hero: RaisinBodyState; heroRelease: number } => {
  const yFloor = WORLD.glassFloorY + 0.195;
  const yTop = WORLD.liquidTopY - 0.13;
  let x = -0.02;
  let z = 0.08;
  let y = yFloor;
  let rx = 0.12;
  let ry = 0.28;
  let rz = 0.08;
  let charge = 0;
  let release = 0;
  let phase: RaisinPhase = 'settling';

  if (t < 0.267) {
    // Immediate drop entering right from top on Frame 0 (hits meniscus f8 = 0.267s)
    const u = t / 0.267;
    y = 3.55 - (3.55 - WORLD.liquidTopY) * (u * u);
    x = -0.05 + 0.03 * u;
    z = 0.06 + 0.02 * u;
    rx = 0.28 - 0.12 * u;
    rz = -0.36 - 0.08 * u;
    phase = 'air_drop';
  } else if (t < 4.667) {
    // Scene 1/2: Viscous underwater drag sink & gentle turn down onto floor at f140 (4.667s)
    const u = (t - 0.267) / (4.667 - 0.267);
    const dragCurve = 1 - Math.pow(1 - u, 2.15);
    const cushion = Math.sin(clamp((u - 0.88) / 0.12, 0, 1) * Math.PI) * -0.014;
    y = WORLD.liquidTopY - (WORLD.liquidTopY - yFloor) * dragCurve + cushion;
    x = -0.02 + Math.sin(u * Math.PI * 1.4) * 0.05;
    z = 0.08 + Math.sin(u * Math.PI) * 0.025;
    const settleT = smoothstep(0.66, 1.0, u);
    rx = 0.16 + (1 - settleT) * 0.26 * Math.sin(u * 4.2);
    ry = 0.12 + 0.18 * u;
    rz = -0.44 * (1 - settleT) + 0.09 * settleT;
    charge = smoothstep(0.92, 1.0, u) * 0.02;
    phase = u > 0.88 ? 'settling' : 'sinking';
  } else if (t < 6.4) {
    // Settled still on bottom floor as macro camera pushes smoothly onto wrinkles
    y = yFloor;
    rx = 0.14;
    ry = 0.3;
    rz = 0.09;
    charge = 0.02 + 0.04 * smoothstep(5.4, 6.4, t);
    phase = 'settling';
  } else if (t < 11.6) {
    // Scene 3/4a: Pinpoint fold bubble nucleation (t=6.4s) expanding smoothly into buoyant life-jacket cluster
    const u = (t - 6.4) / (11.6 - 6.4);
    y = yFloor;
    rx = 0.14;
    ry = 0.3;
    rz = 0.09;
    charge = 0.06 + 0.72 * smootherstep(0.0, 1.0, u);
    phase = 'nucleating';
  } else if (t < 12.4) {
    // Distinct buoyant torque wobble right before "lifting them..." at t=12.40s (f372)
    const u = (t - 11.6) / (12.4 - 11.6);
    const wob = Math.sin(u * Math.PI * 3.4) * (0.045 + 0.095 * u);
    const hover = smootherstep(0.62, 1.0, u) * 0.05;
    y = yFloor + hover + Math.abs(wob) * 0.055;
    x = -0.02 + Math.sin(u * 9) * 0.016 * u;
    rx = 0.14 + Math.cos(u * 8) * 0.03;
    ry = 0.3 + u * 0.05;
    rz = 0.09 + wob;
    charge = 0.78 + 0.16 * u;
    phase = 'wobbling';
  } else if (t < 15.4) {
    // Smooth sustained ascent carrying full attached bubble coat right to top surface ("lifting them like microscopic life jackets")
    const u = (t - 12.4) / (15.4 - 12.4);
    const climb = smootherstep(0.0, 1.0, u);
    y = yFloor + 0.05 + (yTop - (yFloor + 0.05)) * climb;
    x = -0.02 + Math.sin(u * 4.0) * 0.04;
    z = 0.08 - Math.sin(u * 2.4) * 0.035;
    rx = 0.14 - 0.18 * smoothstep(0, 0.7, u);
    ry = 0.35 + u * 0.32;
    rz = 0.09 + Math.sin(u * 5.2) * 0.065;
    charge = 0.94 + 0.06 * smoothstep(0, 0.4, u);
    phase = 'rising';
  } else if (t < 17.73) {
    // Scene 5a: Surface bubble escape! Staggered pops + rolling turn exposes underside bubbles before stalling
    const u = (t - 15.4) / (17.73 - 15.4);
    y = yTop - 0.045 * smootherstep(0.75, 1.0, u) + Math.sin(u * Math.PI * 2) * 0.015;
    x = -0.02 + 0.02 * Math.sin(u * 2.5);
    z = 0.045;
    charge = 1.0;
    release = smoothstep(0.04, 0.96, u);
    // Noticeable rotational roll & pitch as asymmetric top bubbles pop first
    rx = -0.04 + 0.42 * smootherstep(0.18, 0.92, u);
    ry = 0.67 + 0.45 * u;
    rz = 0.08 - 0.56 * smootherstep(0.22, 1.0, u);
    phase = u > 0.76 ? 'tipping' : 'surface_release';
  } else if (t < 20.67) {
    // Scene 5b / 6a: Buoyancy lost! Tipped raisin sinks smoothly through fluid drag to glass bottom ("and the raisins sink again")
    const u = (t - 17.73) / (20.67 - 17.73);
    const dragDrop = 1 - Math.pow(1 - u, 1.95);
    y = yTop - 0.045 - (yTop - 0.045 - yFloor) * (0.14 * u + 0.86 * dragDrop);
    x = -0.02 * (1 - u);
    z = 0.045 + 0.035 * u;
    const levelOut = smoothstep(0.65, 1.0, u);
    rx = 0.38 * (1 - levelOut) + 0.1 * levelOut;
    ry = 1.12 + 0.25 * u;
    rz = -0.48 * (1 - levelOut) + 0.07 * levelOut;
    charge = 0;
    release = 0;
    phase = u > 0.86 ? 'settling' : 'sinking';
  } else if (t < 24.4) {
    // Scene 6b: Rapid cycle repeat — charges second set of bubbles then wobbles cleanly on floor ("Then the cycle repeats!")
    const u = (t - 20.67) / (24.4 - 20.67);
    const wobT = smoothstep(0.8, 1.0, u);
    const wob = wobT * Math.sin(u * 28) * 0.085;
    y = yFloor + 0.035 * smoothstep(0.9, 1.0, u) + Math.abs(wob) * 0.04;
    rx = 0.1;
    ry = 1.37;
    rz = 0.07 + wob;
    charge = smoothstep(0.05, 0.92, u);
    phase = wobT > 0.1 ? 'wobbling' : 'nucleating';
  } else {
    // Scene 6c: Gliding smoothly skyward right across center column as "tiny underwater elevator" closes!
    const u = (t - 24.4) / (29.4 - 24.4);
    const climb = smootherstep(0.0, 0.72, u);
    y = yFloor + 0.035 + (yTop - 0.22 - (yFloor + 0.035)) * climb;
    x = Math.sin(u * 4.5) * 0.04;
    z = 0.08 - u * 0.04;
    rx = 0.1 - 0.14 * u;
    ry = 1.37 + u * 0.45;
    rz = 0.07 + Math.sin(u * 6) * 0.06;
    charge = 0.92 + 0.08 * smoothstep(0, 0.25, u);
    phase = 'rising';
  }

  return {
    hero: {
      id: 'hero',
      position: [x, y, z],
      rotation: [rx, ry, rz],
      phase,
      bubbles: computeSiteBubbles(sites, charge, release, 101),
      buoyancyRatio: clamp(charge * (1 - release), 0, 1),
    },
    heroRelease: release,
  };
};

/** Generate individual meniscus surface pop burst events whenever a raisin releases bubbles near liquidTopY. */
const collectSurfacePopBursts = (
  bodies: RaisinBodyState[],
  sitesById: Record<string, CreviceSite[]>,
  t: number,
  heroRelease: number
): PopBurst[] => {
  const pops: PopBurst[] = [];
  for (const b of bodies) {
    if (b.phase !== 'surface_release' && b.phase !== 'tipping') continue;
    const sites = sitesById[b.id];
    if (!sites) continue;
    const rng = createRng(b.id === 'hero' ? 771 : 991);
    const count = b.id === 'hero' ? 18 : 10;
    for (let i = 0; i < count; i++) {
      const site = sites[(i * 3) % sites.length];
      // Staggered burst window across surface phase (~0.24s visible ring per bubble)
      const prog = b.id === 'hero' ? heroRelease : clamp(1 - b.buoyancyRatio, 0, 1);
      const fireAt = 0.06 + (i / count) * 0.84;
      const age = prog - fireAt;
      if (age > 0 && age < 0.18) {
        const u = age / 0.18;
        pops.push({
          x: b.position[0] + site.pos[0] * 0.92 + (rng() - 0.5) * 0.04,
          z: b.position[2] + site.pos[2] * 0.92 + (rng() - 0.5) * 0.04,
          ringScale: 0.25 + u * 0.95,
          alpha: 1 - u,
          dropletDx: (rng() - 0.5) * 0.14 * u,
          dropletDz: (rng() - 0.5) * 0.14 * u,
          dropletY: Math.max(0, 0.24 * u - 0.9 * u * u),
          dropletR: 0.011 + rng() * 0.009,
        });
      }
    }
  }
  void t;
  return pops;
};

/** Sparse static micro-bubbles clinging to inner glass wall (authentic nucleation realism). */
const buildWallNucleationBubbles = (t: number): FreeBubble[] => {
  const rng = createRng(54321);
  const res: FreeBubble[] = [];
  for (let i = 0; i < 22; i++) {
    const y = WORLD.glassFloorY + 0.15 + rng() * (WORLD.liquidTopY - WORLD.glassFloorY - 0.3);
    const rWall = glassInnerRAtY(y) - 0.016;
    const ang = rng() * Math.PI * 2;
    const pulse = 0.85 + 0.15 * Math.sin(t * 2.2 + i);
    res.push({
      pos: [Math.cos(ang) * rWall, y, Math.sin(ang) * rWall],
      r: (0.008 + rng() * 0.011) * pulse,
      alpha: 0.78,
    });
  }
  return res;
};

const buildFreeFizzAndSplash = (t: number, impactTime: number) => {
  const rng = createRng(8801);
  const freeBubbles: FreeBubble[] = [];
  for (let i = 0; i < 66; i++) {
    const radial = 0.22 + 0.88 * Math.sqrt(rng());
    const ang = rng() * Math.PI * 2;
    const bx0 = Math.cos(ang) * radial;
    const bz0 = Math.sin(ang) * radial;
    const speed = 0.52 + rng() * 0.9;
    const phase = rng() * 5.5;
    const span = WORLD.liquidTopY - WORLD.glassFloorY - 0.06;
    const h = ((t * speed + phase) % span) / span;
    const y = WORLD.glassFloorY + 0.04 + h * span;
    const wobbleX = Math.sin(t * 5.2 + phase * 4) * 0.025;
    const wobbleZ = Math.cos(t * 4.6 + phase * 3) * 0.025;
    const maxR = glassInnerRAtY(y) - 0.05;
    const rx = bx0 + wobbleX;
    const rz = bz0 + wobbleZ;
    const len = Math.hypot(rx, rz);
    const scale = len > maxR ? maxR / len : 1;
    freeBubbles.push({
      pos: [rx * scale, y, rz * scale],
      r: 0.01 + rng() * 0.016 + h * 0.007,
      alpha: Math.min(1, h * 4) * (h > 0.92 ? (1 - h) / 0.08 : 1),
    });
  }

  const impactAge = t - impactTime;
  const splashIntensity =
    impactAge > 0 && impactAge < 0.85
      ? Math.sin((impactAge / 0.85) * Math.PI) * Math.exp(-impactAge * 2.8)
      : 0;

  const splashDrops: SplashDrop[] = [];
  const dropRng = createRng(9923);
  if (impactAge > 0 && impactAge < 0.65) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + dropRng() * 0.3;
      const spd = 0.32 + dropRng() * 0.38;
      const upV = 0.72 + dropRng() * 0.62;
      const dy = upV * impactAge - 2.6 * impactAge * impactAge;
      if (dy > -0.02) {
        splashDrops.push({
          pos: [
            -0.02 + Math.cos(a) * spd * impactAge,
            WORLD.liquidTopY + dy,
            0.08 + Math.sin(a) * spd * impactAge,
          ],
          r: 0.014 + dropRng() * 0.014,
          alpha: clamp(1 - impactAge / 0.65, 0, 1),
        });
      }
    }
  }

  return { freeBubbles, splashDrops, splashIntensity };
};

export const evaluateProofWorld = (
  t: number,
  heroSites: CreviceSite[],
  compASites: CreviceSite[],
  compBSites: CreviceSite[],
  compCSites: CreviceSite[]
): ProofWorldState => {
  const hero = evalHeroProofState(heroSites, t);
  const companions: RaisinBodyState[] = [
    evalCompanionCycle('comp-a', compASites, t, 1.45, 4.6, [-0.58, -0.36], 203),
    evalCompanionCycle('comp-b', compBSites, t, 3.45, 4.6, [0.58, -0.42], 307),
    evalCompanionCycle('comp-c', compCSites, t, 0.03, 4.6, [0.56, 0.36], 462),
  ];
  const { freeBubbles, splashDrops, splashIntensity } = buildFreeFizzAndSplash(t, 0.333);
  return {
    hero,
    companions,
    freeBubbles,
    wallBubbles: [],
    splashDrops,
    popBursts: [],
    splashIntensity,
    splashCenter: [-0.02, 0.08],
  };
};

/**
 * Full narration-synchronized simulation (`0..29.40s`) keeping companion raisins
 * completely clear of Scene 3/4a macro FOV cone (`t=5.2..11.6s`) while delivering rich
 * opening & closing 4-raisin asynchronous circulation!
 */
export const evaluateFilmWorld = (
  t: number,
  heroSites: CreviceSite[],
  compASites: CreviceSite[],
  compBSites: CreviceSite[],
  compCSites: CreviceSite[]
): ProofWorldState => {
  const { hero, heroRelease } = evalHeroFilmState(heroSites, t);

  // Periods & offsets keep all 3 companions high (`Y >= 1.5`) above the macro viewport during t=5.8..11.2s,
  // while staggering across distinct bottom / rising / releasing / sinking quadrants at opening & finale!
  const companions: RaisinBodyState[] = [
    // Charging left -> completely above macro view across f180..325 -> descending mid-left in finale
    evalCompanionCycle('comp-a', compASites, t, 0.8, 14.4, [-0.62, -0.38], 203),
    // Offset cleanly in X ([0.24, -0.58]) so wide finale never stacks two raisins vertically at x=0.63
    evalCompanionCycle('comp-b', compBSites, t, 0.4, 14.8, [0.24, -0.58], 307),
    // Actively climbing mid-glass at opening t=0 -> out of macro frustum -> meniscus release front-right
    evalCompanionCycle('comp-c', compCSites, t, 5.1, 11.4, [0.64, 0.34], 462),
  ];

  const { freeBubbles, splashDrops, splashIntensity } = buildFreeFizzAndSplash(t, 0.267);
  const wallBubbles = buildWallNucleationBubbles(t);
  const popBursts = collectSurfacePopBursts(
    [hero, ...companions],
    {
      hero: heroSites,
      'comp-a': compASites,
      'comp-b': compBSites,
      'comp-c': compCSites,
    },
    t,
    heroRelease
  );

  return {
    hero,
    companions,
    freeBubbles,
    wallBubbles,
    splashDrops,
    popBursts,
    splashIntensity,
    splashCenter: [-0.02, 0.08],
  };
};
