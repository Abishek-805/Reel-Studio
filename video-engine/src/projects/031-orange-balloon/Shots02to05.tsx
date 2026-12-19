import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { computePeelFlexAt, evalPeelWorldPoint } from './CitrusBalloonAssets';
import {
  clamp,
  createRng,
  evalBalloonRadius,
  IMPACT_LOCAL,
  IMPACT_WORLD,
  SHOTS,
  smootherstep,
  V3,
  WORLD,
} from './cues';
import { createLatexRubberShader, createLimoneneDropletShader } from './materials';

/**
 * Shot 02 (`4.90–9.00s` / `f147–270`) Macro Oil Gland Beads:
 * Synchronous pooled `<mesh>` beads anchored directly onto recessed peel pores along
 * the flexing outer rind crest (`"The secret is hidden inside those tiny droplets"`),
 * visibly swelling out of pores (`5.2..6.8s`) and launching across sunlit DOF air toward the
 * balloon flank as the blurred cobalt balloon enters frame-right (`8.3..9.0s`).
 */
export const Shot02MacroOilGlands: React.FC<{ t: number }> = ({ t }) => {
  const dropMat = useMemo(() => createLimoneneDropletShader(), []);
  const unitSphereGeo = useMemo(() => new THREE.SphereGeometry(1, 10, 8), []);
  const upVec = useMemo(() => new THREE.Vector3(1, 0, 0), []);
  const active = t >= SHOTS.s1End && t < SHOTS.s2End;

  useEffect(() => {
    return () => {
      unitSphereGeo.dispose();
    };
  }, [unitSphereGeo]);

  const beads = useMemo(() => {
    const rng = createRng(417);
    const arr: {
      u: number;
      v: number;
      swellStart: number;
      launchT: number;
      flightDur: number;
      speed: number;
      spreadY: number;
      spreadZ: number;
      radius: number;
      heroTrack: boolean;
    }[] = [];
    for (let i = 0; i < 28; i++) {
      const heroTrack = i === 0;
      const lateBridge = i >= 20;
      arr.push({
        u: heroTrack ? 0.68 : 0.60 + rng() * 0.28,
        v: heroTrack ? 0.66 : 0.46 + rng() * 0.34,
        swellStart: lateBridge ? 6.00 + (i - 20) * 0.14 : 5.02 + (i % 5) * 0.12,
        launchT: heroTrack
          ? 7.05
          : lateBridge
          ? 7.55 + (i - 20) * 0.14
          : 6.65 + (i % 7) * 0.17 + rng() * 0.08,
        flightDur: heroTrack ? 2.15 : lateBridge ? 1.85 : 1.45 + rng() * 0.45,
        speed: heroTrack ? 0.56 : lateBridge ? 0.48 : 0.48 + rng() * 0.26,
        spreadY: heroTrack ? 0.44 : lateBridge ? 0.38 : 0.24 + rng() * 0.32,
        spreadZ: heroTrack ? -0.22 : (rng() - 0.5) * 0.24,
        radius: heroTrack ? 0.017 : lateBridge ? 0.014 : 0.0095 + rng() * 0.007,
        heroTrack,
      });
    }
    return arr;
  }, []);

  if (!active) return null;
  const flex = computePeelFlexAt(t);

  return (
    <group>
      {beads.map((b, i) => {
        const swell = smootherstep(b.swellStart, b.launchT, t);
        if (swell <= 0.02) return null;
        const { pos, normal } = evalPeelWorldPoint(b.u, b.v, flex);
        if (t < b.launchT) {
          const r = b.radius * (0.25 + 0.85 * swell);
          return (
            <mesh
              key={`bead-${i}`}
              geometry={unitSphereGeo}
              material={dropMat}
              position={[
                pos[0] + normal[0] * r * 0.55,
                pos[1] + normal[1] * r * 0.55,
                pos[2] + normal[2] * r * 0.55,
              ]}
              scale={[r, r, r]}
              renderOrder={4}
            />
          );
        }
        const dt = t - b.launchT;
        const uF = clamp(dt / b.flightDur, 0, 1);
        let px: number;
        let py: number;
        let pz: number;
        let dirVec: THREE.Vector3;
        // Aim late-Shot-02 bridge droplets cleanly toward front of IMPACT_WORLD at t~9.0s (`f270`, zero overshoot behind balloon)
        if (i >= 20 || b.heroTrack) {
          const aimX = IMPACT_WORLD[0] - 0.065 - (i >= 20 ? (i - 20) * 0.016 : 0);
          const aimY = IMPACT_WORLD[1] + 0.025 + (i >= 20 ? ((i - 20) % 3 - 1) * 0.032 : 0.01);
          const aimZ = IMPACT_WORLD[2] + 0.035 + (i >= 20 ? ((i - 20) % 2 - 0.5) * 0.04 : 0);
          px = pos[0] + (aimX - pos[0]) * uF;
          py = pos[1] + (aimY - pos[1]) * uF + Math.sin(uF * Math.PI) * 0.09;
          pz = pos[2] + (aimZ - pos[2]) * uF;
          dirVec = new THREE.Vector3(
            aimX - pos[0],
            aimY - pos[1] + Math.cos(uF * Math.PI) * 0.25,
            aimZ - pos[2]
          ).normalize();
        } else {
          const vx = normal[0] * b.speed + 0.22;
          const vy = normal[1] * b.speed * 0.5 + b.spreadY * (1 - uF * 0.65);
          const vz = normal[2] * b.speed * 0.6 + b.spreadZ;
          px = pos[0] + vx * dt;
          py = pos[1] + vy * dt - 0.14 * dt * dt;
          pz = pos[2] + vz * dt;
          dirVec = new THREE.Vector3(vx, vy - 0.28 * dt, vz).normalize();
        }
        const r = b.radius * (1 - 0.15 * uF);
        const quat = new THREE.Quaternion().setFromUnitVectors(upVec, dirVec);
        return (
          <mesh
            key={`bead-${i}`}
            geometry={unitSphereGeo}
            material={dropMat}
            position={[px, py, pz]}
            quaternion={quat}
            scale={[r * 1.48, r, r]}
            renderOrder={4}
          />
        );
      })}
    </group>
  );
};

const buildMacroBalloonShell = (
  t: number,
  macroWeaken: number,
  macroWetRadius: number,
  macroRipOpen: number
) => {
  const H = WORLD.balloonHeight;
  const knotY = WORLD.balloonKnotY;
  const spanH = H - knotY;

  if (macroRipOpen > 0.002) {
    const phiSteps = 72;
    const radSteps = 32;
    const centerY = 0.74;
    const D = new THREE.Vector3(IMPACT_LOCAL[0], IMPACT_LOCAL[1] - centerY, IMPACT_LOCAL[2]).normalize();
    const refUp = new THREE.Vector3(0, 1, 0);
    const Uax = new THREE.Vector3().crossVectors(refUp, D).normalize();
    const Vax = new THREE.Vector3().crossVectors(D, Uax).normalize();

    const pos: number[] = [];
    const idx: number[] = [];
    const row = phiSteps + 1;

    const aBase = 0.025 + Math.pow(macroRipOpen, 1.28) * 2.75;
    const relaxScale = 1.0 - 0.42 * clamp(macroRipOpen * 1.15, 0, 1);

    for (let ir = 0; ir <= radSteps; ir++) {
      const uR = ir / radSteps;
      const lipProximity = Math.pow(clamp(1 - uR / 0.22, 0, 1), 1.6);

      for (let ip = 0; ip <= phiSteps; ip++) {
        const phi = ip === phiSteps ? 0 : (ip / phiSteps) * Math.PI * 2;
        const wobble = 1 + 0.09 * Math.sin(phi * 5 + 0.5) + 0.04 * Math.cos(phi * 7 - 0.2);
        const aLip = Math.min(Math.PI * 0.96, aBase * wobble);
        const alpha = aLip + uR * (Math.PI - aLip);

        const dir = new THREE.Vector3()
          .addScaledVector(D, Math.cos(alpha))
          .addScaledVector(Uax, Math.sin(alpha) * Math.cos(phi))
          .addScaledVector(Vax, Math.sin(alpha) * Math.sin(phi))
          .normalize();

        let lo = 0.08;
        let hi = 0.72;
        const rxz = Math.hypot(dir.x, dir.z);
        for (let k = 0; k < 12; k++) {
          const mid = (lo + hi) * 0.5;
          const yMid = clamp(centerY + mid * dir.y, WORLD.balloonKnotY + 0.05, H);
          if (mid * rxz < evalBalloonRadius(yMid)) lo = mid;
          else hi = mid;
        }
        const s = (lo + hi) * 0.5;
        const py = clamp(centerY + s * dir.y, WORLD.balloonKnotY + 0.04, H);
        const pSurf = new THREE.Vector3(dir.x * s, py, dir.z * s);

        pSurf.x *= relaxScale;
        pSurf.z *= relaxScale;
        pSurf.y = centerY + (pSurf.y - centerY) * relaxScale;

        const outDir = new THREE.Vector3(pSurf.x, pSurf.y - centerY, pSurf.z).normalize();
        const rollOut = lipProximity * (0.012 + macroRipOpen * 0.085);
        pSurf.addScaledVector(outDir, rollOut);
        pSurf.addScaledVector(D, -Math.sin(lipProximity * Math.PI) * (0.008 + macroRipOpen * 0.025));

        pos.push(pSurf.x, pSurf.y, pSurf.z);
      }
    }

    for (let ir = 0; ir < radSteps; ir++) {
      for (let ip = 0; ip < phiSteps; ip++) {
        const a = ir * row + ip;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();

    const normAttr = g.getAttribute('normal') as THREE.BufferAttribute;
    for (let ir = 0; ir <= radSteps; ir++) {
      const i0 = ir * row;
      const iLast = ir * row + phiSteps;
      const nx = normAttr.getX(i0) + normAttr.getX(iLast);
      const ny = normAttr.getY(i0) + normAttr.getY(iLast);
      const nz = normAttr.getZ(i0) + normAttr.getZ(iLast);
      const len = Math.max(1e-5, Math.hypot(nx, ny, nz));
      normAttr.setXYZ(i0, nx / len, ny / len, nz / len);
      normAttr.setXYZ(iLast, nx / len, ny / len, nz / len);
    }
    normAttr.needsUpdate = true;
    return g;
  }

  const radSegs = 72;
  const stemRings = 6;
  const lowerRings = 24;
  const crownRings = 28;
  const hSegs = stemRings + lowerRings + crownRings;
  const waistY = WORLD.balloonWaistY;
  const positions: number[] = [];
  const indices: number[] = [];

  const pressPulse = t >= SHOTS.s3End && t < 18.6 ? Math.sin((t - SHOTS.s3End) * 3.8) * 0.004 : 0;

  for (let iy = 0; iy <= hSegs; iy++) {
    let y: number;
    let baseR: number;
    if (iy <= stemRings) {
      y = knotY + (iy / stemRings) * 0.09 * spanH;
      baseR = evalBalloonRadius(y);
    } else if (iy <= stemRings + lowerRings) {
      const tLow = (iy - stemRings) / lowerRings;
      const yLowStart = knotY + 0.09 * spanH;
      y = yLowStart + tLow * (waistY - yLowStart);
      baseR = evalBalloonRadius(y);
    } else {
      const tCap = (iy - stemRings - lowerRings) / crownRings;
      const phi = tCap * Math.PI * 0.5;
      y = waistY + (H - waistY) * Math.sin(phi);
      baseR = iy === hSegs ? 0 : WORLD.balloonMaxR * Math.cos(phi);
    }

    const rExpanded = baseR * (1 + pressPulse);
    for (let ix = 0; ix <= radSegs; ix++) {
      const theta = ix === radSegs ? 0 : (ix / radSegs) * Math.PI * 2;
      let px = Math.cos(theta) * rExpanded;
      const py = y;
      let pz = Math.sin(theta) * rExpanded;

      const dRaw = Math.hypot(px - IMPACT_LOCAL[0], py - IMPACT_LOCAL[1], pz - IMPACT_LOCAL[2]);
      if (dRaw < 0.28 && macroWeaken > 0.01) {
        const sigma = Math.max(0.035, macroWetRadius);
        const bulgeRing = Math.exp(-Math.pow((dRaw - sigma * 0.9) / 0.04, 2)) * macroWeaken * 0.007;
        const dimple = Math.exp(-Math.pow(dRaw / (sigma * 0.72), 2)) * macroWeaken * 0.028;
        px += px * bulgeRing - px * dimple;
        pz += pz * bulgeRing - pz * dimple;
      }

      positions.push(px, py, pz);
    }
  }

  const row = radSegs + 1;
  for (let iy = 0; iy < hSegs; iy++) {
    for (let ix = 0; ix < radSegs; ix++) {
      const a = iy * row + ix;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const normAttr = g.getAttribute('normal') as THREE.BufferAttribute;
  const topStart = hSegs * row;
  for (let ix = 0; ix <= radSegs; ix++) {
    normAttr.setXYZ(topStart + ix, 0, 1, 0);
  }
  normAttr.needsUpdate = true;
  return g;
};

/**
 * Shots 03 & 04 (`9.00–20.60s` / `f270–618`):
 * - Hero golden limonene droplet approaches curved stretched blue wall (`9.00..9.73s`), lands cleanly ON outer skin
 *   along outward surface normal (`zero inside clipping`), spreads translucent golden film, and visibly softens/dimples wall.
 * - Pulls back slightly for Shot 04 (`15.0..18.5s`), opens pinhole tear (`18.64s`), and unzips rapidly off-frame at `"burst."` (`19.96s / f599`)
 *   paired with 4 recoiling foreground latex petals shooting outward across the lens (`19.96..20.60s`).
 */
export const Shot03and04MacroBalloon: React.FC<{ t: number }> = ({ t }) => {
  const active = t >= SHOTS.s2End && t < SHOTS.s4End;
  const rubberMat = useMemo(() => createLatexRubberShader(), []);
  const dropMat = useMemo(() => createLimoneneDropletShader(), []);
  const petalGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.068, 0.24, 12, 20);
    const pAttr = g.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < pAttr.count; i++) {
      const x = pAttr.getX(i);
      const y = pAttr.getY(i);
      const v = y / 0.24 + 0.5;
      const organicTaper = Math.pow(Math.sin(v * Math.PI), 0.72) * (1 + 0.16 * Math.sin(v * 14 + x * 24));
      pAttr.setX(i, x * (0.10 + 0.90 * organicTaper));
      pAttr.setZ(i, Math.sin(v * Math.PI * 2.1 + x * 14) * 0.045 + Math.cos(v * 8) * 0.014);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  useEffect(() => {
    return () => {
      petalGeo.dispose();
    };
  }, [petalGeo]);

  const hitS = WORLD.macroDropHitS; // 9.73s
  const ripStartS = 18.64; // "tiny tear"
  const burstS = WORLD.macroRipTimeS; // 19.96s "burst."

  // Continuous localized limonene softening & tighter wetting spot progressing smoothly up to f558
  const macroWeaken = active ? 0.68 * smootherstep(10.8, 14.8, t) + 0.32 * smootherstep(14.8, 18.55, t) : 0;
  const macroWetRadius = active
    ? 0.014 + smootherstep(hitS + 0.1, 14.6, t) * 0.068 + smootherstep(14.6, 18.6, t) * 0.016
    : 0.02;
  const macroTensionPulse = active && t >= SHOTS.s3End && t < ripStartS ? smootherstep(15.0, 18.4, t) : 0;

  // Sweep unzip continuously across f599..f612 (`burstS..burstS+0.42s`) so shell naturally retracts out-right (zero 1-frame vanish)
  const earlySlit = active && t >= ripStartS ? smootherstep(ripStartS, burstS - 0.02, t) * 0.22 : 0;
  const rapidSnap = active && t >= burstS ? smootherstep(burstS, burstS + 0.42, t) * 0.78 : 0;
  const macroRipOpen = clamp(earlySlit + rapidSnap, 0, 1);

  rubberMat.uniforms.uWeaken.value = macroWeaken;
  rubberMat.uniforms.uWetRadius.value = macroWetRadius;
  rubberMat.uniforms.uTensionPulse.value = macroTensionPulse;
  rubberMat.uniforms.uDeflated.value = clamp(rapidSnap * 1.15, 0, 1);

  const shellVisible = active && t < burstS + 0.40;
  const shellGeo = useMemo(
    () => (shellVisible ? buildMacroBalloonShell(t, macroWeaken, macroWetRadius, macroRipOpen) : null),
    [shellVisible, t, macroWeaken, macroWetRadius, macroRipOpen]
  );

  useEffect(() => {
    return () => {
      shellGeo?.dispose();
    };
  }, [shellGeo]);

  if (!active) return null;

  // Outward unit normal at IMPACT_WORLD so landing bead rests ON exterior latex wall (zero half-clipped hemisphere)
  const surfNorm: V3 = [
    Math.cos(WORLD.impactAngleRad) * 0.96,
    0.16,
    Math.sin(WORLD.impactAngleRad) * 0.96,
  ];
  const absorbT = t >= hitS ? smootherstep(hitS + 0.20, 11.75, t) : 0;
  const normalOffset = t < hitS ? 0.018 : 0.008 * (1 - absorbT * 0.85);
  const targetSurf: V3 = [
    IMPACT_WORLD[0] + surfNorm[0] * normalOffset,
    IMPACT_WORLD[1] + surfNorm[1] * normalOffset,
    IMPACT_WORLD[2] + surfNorm[2] * normalOffset,
  ];
  const uFlight = clamp((t - SHOTS.s2End) / (hitS - SHOTS.s2End), 0, 1);
  // Start inside Shot 03 lens at t=9.00s (`f270`) matching Shot 02 approaching droplets seamlessly
  const preLandStart: V3 = [targetSurf[0] - 0.12, targetSurf[1] + 0.035, targetSurf[2] + 0.035];
  const dropPos: V3 = [
    preLandStart[0] + (targetSurf[0] - preLandStart[0]) * uFlight,
    preLandStart[1] + (targetSurf[1] - preLandStart[1]) * uFlight + Math.sin(uFlight * Math.PI) * 0.022,
    preLandStart[2] + (targetSurf[2] - preLandStart[2]) * uFlight,
  ];
  const showHeroDrop = t < 11.82;
  const dropR = 0.018 * (1 - 0.88 * absorbT);
  const dropScale: V3 =
    t < hitS
      ? [0.022, 0.017, 0.017]
      : [dropR * 0.52, dropR * (1 + 0.28 * absorbT), dropR * (1 + 0.28 * absorbT)];

  const preTremble =
    t >= 17.80 && t < ripStartS ? Math.sin((t - 17.8) * 52) * 0.005 * smootherstep(17.8, 18.6, t) : 0;

  // Spawn curled ribbons ONLY outward into open cavity (`off.x < 0` / `vx <= 0`) after wall opens so ribbons NEVER clip through balloon shell
  const snapStart = burstS + 0.08;
  const snapFlyT = t >= snapStart ? clamp((t - snapStart) / 0.58, 0, 1) : 0;
  const pouchDropT = t >= burstS + 0.12 ? clamp((t - (burstS + 0.12)) / 0.52, 0, 1) : 0;
  const snapShreds = [
    { off: [-0.09, -0.02, 0.06] as V3, vx: -0.46, vy: -0.04, vz: 0.32, r: [1.1, 0.5, 0.8] as V3 },
    { off: [-0.07, -0.08, 0.12] as V3, vx: -0.34, vy: -0.28, vz: 0.36, r: [-0.9, 1.4, -0.5] as V3 },
    { off: [-0.11, -0.10, -0.06] as V3, vx: -0.38, vy: -0.32, vz: 0.26, r: [0.7, -1.2, 1.1] as V3 },
    { off: [-0.05, 0.02, -0.05] as V3, vx: -0.26, vy: -0.06, vz: 0.24, r: [-1.1, 0.8, -0.9] as V3 },
    { off: [-0.04, -0.14, 0.02] as V3, vx: -0.18, vy: -0.18, vz: 0.18, r: [0.5, 1.9, 0.4] as V3 },
  ];

  return (
    <group>
      {shellGeo && (
        <group
          position={[
            WORLD.balloonBasePos[0] + preTremble + rapidSnap * 0.14,
            WORLD.balloonBasePos[1] - pouchDropT * 0.09,
            WORLD.balloonBasePos[2],
          ]}
        >
          <mesh geometry={shellGeo} material={rubberMat} castShadow receiveShadow />
        </group>
      )}
      {showHeroDrop && (
        <mesh position={dropPos} rotation={[0, 0, t < hitS ? -0.18 : 0.16]} scale={dropScale} material={dropMat} renderOrder={4}>
          <sphereGeometry args={[1, 14, 10]} />
        </mesh>
      )}
      {snapFlyT > 0.01 &&
        snapShreds.map((sh, i) => {
          const sScale = 0.48 + 0.52 * clamp(snapFlyT * 3.0, 0, 1);
          const py = Math.max(
            0.032,
            IMPACT_WORLD[1] + sh.off[1] + sh.vy * snapFlyT * 1.05 - 0.64 * snapFlyT * snapFlyT
          );
          return (
            <mesh
              key={`macro-shred-${i}`}
              geometry={petalGeo}
              material={rubberMat}
              position={[
                IMPACT_WORLD[0] + sh.off[0] + sh.vx * snapFlyT * 1.05,
                py,
                IMPACT_WORLD[2] + sh.off[2] + sh.vz * snapFlyT * 1.05,
              ]}
              rotation={[sh.r[0] * (1 + snapFlyT * 2.1), sh.r[1] * (1 + snapFlyT * 2.1), sh.r[2]]}
              scale={[sScale, sScale, sScale]}
              castShadow
            />
          );
        })}
      {pouchDropT > 0.02 && (
        <mesh
          geometry={petalGeo}
          material={rubberMat}
          position={[
            WORLD.balloonBasePos[0] - 0.04,
            Math.max(0.035, 0.36 * (1 - pouchDropT * pouchDropT) + 0.035),
            WORLD.balloonBasePos[2] + 0.04,
          ]}
          rotation={[1.34 + pouchDropT * 0.4, 0.65, 0.85]}
          scale={[1.45, 1.15, 1.25]}
          castShadow
        />
      )}
    </group>
  );
};
