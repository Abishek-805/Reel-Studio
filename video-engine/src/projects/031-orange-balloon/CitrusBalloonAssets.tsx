import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import {
  clamp,
  createRng,
  evalBalloonRadius,
  IMPACT_LOCAL,
  IMPACT_WORLD,
  smootherstep,
  smoothstep,
  V3,
  WORLD,
} from './cues';
import {
  buildHalvedOrangeFaceMaterial,
  buildOrangePithMaterial,
  buildOrangeSkinMaterial,
  createLatexRubberShader,
  createLimoneneDropletShader,
} from './materials';

/**
 * Computes deterministic peel flex over time:
 * - Shot 01 (`0..4.9s`): starts relaxed at f0 (`0.08`), flexes firmly (`1.0` at `t=0.45..1.18s`), then relaxes (`0.42`)
 * - Shot 02 (`4.9..9.0s`): re-flexes gently during macro pore inspection (`0.42 -> 0.94` at `5.2..7.2s`)
 * - Shot 05 (`>=20.6s`): settled post-squeeze rest pose (`0.42`)
 */
export const computePeelFlexAt = (t: number): number => {
  if (t < 4.9) {
    if (t < 1.30) return 0.08 + 0.92 * smootherstep(0.0, 0.95, t);
    return 1.0 - 0.58 * smootherstep(1.30, 2.50, t);
  }
  if (t < 9.0) {
    if (t < 7.2) return 0.42 + 0.52 * smootherstep(5.05, 6.75, t);
    return 0.94 - 0.14 * smootherstep(7.2, 8.8, t);
  }
  // Shot 05 settled peel shows gentle organic relaxation & micro sunlit recovery instead of static freeze
  return 0.50 - 0.08 * smootherstep(20.6, 23.6, t) + Math.sin(t * 2.1) * 0.008;
};

const PEEL_CFG = {
  thickness: 0.030,
};

/**
 * Evaluates raw outer flavedo coordinates of an elongated U-folded orange peel strip
 * before floor-clamping:
 * - Rounded organic torn contour (`shoulder(u)` + gentle leaf waves -> ZERO sharp box corners!)
 * - Left wing opens curved concave white pith belly toward 3/4 camera
 * - Broad right belly rests along continuous table contact spine and flexes convex outer rind toward balloon
 */
const evalRawOuterPeel = (u: number, v: number, flex: number): THREE.Vector3 => {
  const az = -1.96 + u * 2.74;
  // Rounded almond taper on all edges
  const uSmooth = 0.25 + 0.75 * Math.pow(Math.sin(u * Math.PI), 0.65);
  const waveRim = 1 + 0.06 * Math.sin(u * Math.PI * 5 + 0.4) * Math.sin(v * Math.PI);
  const vBand = 0.5 + (v - 0.5) * uSmooth * waveRim;

  // Height sweep: keeps bottom edge (v < 0.22) anchored broadly flat around a resting belly, curving gracefully upward
  const lat = -0.34 + vBand * 1.12;
  const rBase = 0.34 + 0.016 * Math.sin(u * Math.PI);

  // Convex squeeze bow pushing outer orange rind glands outward (+X/+Z) as peel bends!
  const bowRight =
    u > 0.38
      ? flex * 0.062 * Math.sin(Math.pow((u - 0.38) / 0.62, 0.9) * Math.PI) * (0.35 + 0.65 * Math.sin(v * Math.PI))
      : 0;
  // Subtle wing curl inward on left edge so squeezing reads mechanically from Frame 0 -> Frame 32
  const foldLeft = u < 0.38 ? flex * 0.045 * (1 - u / 0.38) : 0;

  const r = rBase + bowRight - foldLeft * 0.5;
  const flatBottom = smoothstep(0.0, 0.28, v);
  const syRaw = Math.sin(lat) * r * 0.86 + u * 0.035;
  const sy = Math.max(-0.125, syRaw) * (0.35 + 0.65 * flatBottom);

  const sx = Math.cos(az) * Math.cos(lat) * r * 1.04 - 0.08 + bowRight * 0.45 + foldLeft * 0.75;
  const sz = Math.sin(az) * Math.cos(lat) * r * 0.96 + 0.06;

  const p = new THREE.Vector3(sx, sy, sz);
  // Subtle pitch revealing creamy white concave pith + textured outer rind without balancing on one sharp tip
  p.applyEuler(new THREE.Euler(0.14, -0.14, -0.05));
  return p;
};

const evalPeelOutwardNormal = (u: number, v: number, flex: number): THREE.Vector3 => {
  const du = 0.012;
  const dv = 0.012;
  const u0 = Math.max(0, u - du);
  const u1 = Math.min(1, u + du);
  const v0 = Math.max(0, v - dv);
  const v1 = Math.min(1, v + dv);
  const dU = evalRawOuterPeel(u1, v, flex).sub(evalRawOuterPeel(u0, v, flex));
  const dV = evalRawOuterPeel(u, v1, flex).sub(evalRawOuterPeel(u, v0, flex));
  return new THREE.Vector3().crossVectors(dV, dU).normalize();
};

export const getPeelFloorShiftY = (flex: number): number => {
  let minY = Infinity;
  for (let iv = 0; iv <= 8; iv++) {
    const v = iv / 8;
    for (let iu = 0; iu <= 14; iu++) {
      const u = iu / 14;
      const po = evalRawOuterPeel(u, v, flex);
      const n = evalPeelOutwardNormal(u, v, flex);
      const edgeTaper = 0.35 + 0.65 * Math.sin(u * Math.PI) * Math.sin(clamp(v, 0.05, 0.95) * Math.PI * 0.85);
      const pi = po.clone().addScaledVector(n, -PEEL_CFG.thickness * edgeTaper);
      if (po.y < minY) minY = po.y;
      if (pi.y < minY) minY = pi.y;
    }
  }
  return -minY + 0.002;
};

export const evalPeelSurf = (
  u: number,
  v: number,
  offFactor: number,
  flex: number,
  shiftY: number
): THREE.Vector3 => {
  const p = evalRawOuterPeel(u, v, flex);
  if (offFactor !== 0) {
    const n = evalPeelOutwardNormal(u, v, flex);
    const edgeTaper = 0.35 + 0.65 * Math.sin(u * Math.PI) * Math.sin(clamp(v, 0.05, 0.95) * Math.PI * 0.85);
    p.addScaledVector(n, offFactor * PEEL_CFG.thickness * edgeTaper);
  }
  p.y += shiftY;
  return p;
};

/** Returns world point + unit outward normal on flexed outer orange peel rind (shared with Shot 02 pore beads). */
export const evalPeelWorldPoint = (u: number, v: number, flex: number) => {
  const shiftY = getPeelFloorShiftY(flex);
  const localPt = evalPeelSurf(u, v, 0, flex, shiftY);
  const n = evalPeelOutwardNormal(u, v, flex);
  return {
    pos: [
      WORLD.peelPos[0] + localPt.x,
      WORLD.peelPos[1] + localPt.y,
      WORLD.peelPos[2] + localPt.z,
    ] as V3,
    normal: [n.x, n.y, n.z] as V3,
  };
};

const buildPeelShellGeometries = (flex: number) => {
  const segU = 36;
  const segV = 22;
  const shiftY = getPeelFloorShiftY(flex);

  const makeSheet = (offFactor: number, outwardFront: boolean) => {
    const pos: number[] = [];
    const col: number[] = [];
    const uvs: number[] = [];
    const idx: number[] = [];
    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      for (let iu = 0; iu <= segU; iu++) {
        const u = iu / segU;
        const p = evalPeelSurf(u, v, offFactor, flex, shiftY);
        pos.push(p.x, p.y, p.z);
        uvs.push(u, v);
        // Subtle concavity AO shading inside creamy pith belly (`offFactor < 0`) so folds look softly dimensional
        const shade =
          offFactor < 0
            ? 0.72 + 0.28 * smoothstep(0.1, 0.9, v) * (0.75 + 0.25 * Math.sin(u * Math.PI))
            : 1.0;
        col.push(shade, shade * 0.99, shade * 0.96);
      }
    }
    const row = segU + 1;
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * row + iu;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        if (outwardFront) {
          idx.push(a, b, c, b, d, c);
        } else {
          idx.push(a, c, b, b, c, d);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  };

  const rimPos: number[] = [];
  const rimCol: number[] = [];
  const rimUvs: number[] = [];
  const rimIdx: number[] = [];
  const perimeter: [number, number][] = [];
  for (let iu = 0; iu < segU; iu++) perimeter.push([iu / segU, 0]);
  for (let iv = 0; iv < segV; iv++) perimeter.push([1, iv / segV]);
  for (let iu = segU; iu > 0; iu--) perimeter.push([iu / segU, 1]);
  for (let iv = segV; iv > 0; iv--) perimeter.push([0, iv / segV]);

  for (let k = 0; k < perimeter.length; k++) {
    const [u, v] = perimeter[k];
    const po = evalPeelSurf(u, v, 0, flex, shiftY);
    const pi = evalPeelSurf(u, v, -1, flex, shiftY);
    rimPos.push(po.x, po.y, po.z, pi.x, pi.y, pi.z);
    rimCol.push(0.95, 0.93, 0.88, 0.86, 0.84, 0.80);
    rimUvs.push(k / perimeter.length, 0, k / perimeter.length, 1);
  }
  const nRim = perimeter.length;
  for (let k = 0; k < nRim; k++) {
    const n = (k + 1) % nRim;
    const o0 = k * 2;
    const i0 = k * 2 + 1;
    const o1 = n * 2;
    const i1 = n * 2 + 1;
    rimIdx.push(o0, o1, i0, o1, i1, i0);
  }
  const rimGeo = new THREE.BufferGeometry();
  rimGeo.setAttribute('position', new THREE.Float32BufferAttribute(rimPos, 3));
  rimGeo.setAttribute('color', new THREE.Float32BufferAttribute(rimCol, 3));
  rimGeo.setAttribute('uv', new THREE.Float32BufferAttribute(rimUvs, 2));
  rimGeo.setIndex(rimIdx);
  rimGeo.computeVertexNormals();

  return {
    outerGeo: makeSheet(0, false),
    innerGeo: makeSheet(-1, true),
    rimGeo,
  };
};

export const OrangePeelActor: React.FC<{ t: number }> = ({ t }) => {
  const skinMat = useMemo(() => buildOrangeSkinMaterial(), []);
  const pithMat = useMemo(() => buildOrangePithMaterial(), []);
  const flex = computePeelFlexAt(t);
  const { outerGeo, innerGeo, rimGeo } = useMemo(() => buildPeelShellGeometries(flex), [flex]);

  useEffect(() => {
    return () => {
      outerGeo.dispose();
      innerGeo.dispose();
      rimGeo.dispose();
    };
  }, [outerGeo, innerGeo, rimGeo]);

  return (
    <group position={[WORLD.peelPos[0], 0, WORLD.peelPos[2]]}>
      <mesh geometry={outerGeo} material={skinMat} castShadow receiveShadow />
      <mesh geometry={innerGeo} material={pithMat} castShadow receiveShadow />
      <mesh geometry={rimGeo} material={pithMat} castShadow />
    </group>
  );
};

/**
 * Grounded freshly cut halved navel orange placed behind-left of peel in Shots 01 & 05 so any
 * phone viewer recognizes "fresh orange + peel" immediately even on mute (<0.4s).
 */
export const HalvedOrangeActor: React.FC = () => {
  const skinMat = useMemo(() => buildOrangeSkinMaterial(), []);
  const faceMat = useMemo(() => buildHalvedOrangeFaceMaterial(), []);

  const { rindGeo, capGeo, restY } = useMemo(() => {
    const r = 0.24;
    const gRind = new THREE.SphereGeometry(r, 32, 18, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
    const gCap = new THREE.CircleGeometry(r, 32);
    gCap.rotateX(-Math.PI / 2);

    // Tilt cut face forward ~32 deg toward camera & compute exact lowest spherical radius point so rind sits flush at y=0.002!
    const tiltX = 0.52;
    const rotY = 0.28;
    const euler = new THREE.Euler(tiltX, rotY, -0.10);
    let minY = Infinity;
    const posAttr = gRind.getAttribute('position') as THREE.BufferAttribute;
    const vTmp = new THREE.Vector3();
    for (let i = 0; i < posAttr.count; i++) {
      vTmp.set(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i)).applyEuler(euler);
      if (vTmp.y < minY) minY = vTmp.y;
    }
    return { rindGeo: gRind, capGeo: gCap, restY: -minY + 0.002 };
  }, []);

  useEffect(() => {
    return () => {
      rindGeo.dispose();
      capGeo.dispose();
    };
  }, [rindGeo, capGeo]);

  return (
    <group position={[WORLD.orangeHalfPos[0], restY, WORLD.orangeHalfPos[2]]} rotation={[0.52, 0.28, -0.10]}>
      <mesh geometry={rindGeo} material={skinMat} castShadow receiveShadow />
      <mesh geometry={capGeo} material={faceMat} castShadow receiveShadow />
    </group>
  );
};

/** Intersects ray `C + s * dir` against convex upper balloon profile `evalBalloonRadius(y)`. */
const intersectBalloonProfile = (dir: THREE.Vector3, centerY: number): THREE.Vector3 => {
  let lo = 0.08;
  let hi = 0.72;
  const rxzDir = Math.hypot(dir.x, dir.z);
  for (let it = 0; it < 7; it++) {
    const mid = (lo + hi) * 0.5;
    const y = clamp(centerY + mid * dir.y, WORLD.balloonKnotY + 0.05, WORLD.balloonHeight);
    const profR = evalBalloonRadius(y);
    if (mid * rxzDir < profR) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  const s = (lo + hi) * 0.5;
  const py = clamp(centerY + s * dir.y, WORLD.balloonKnotY + 0.04, WORLD.balloonHeight);
  return new THREE.Vector3(dir.x * s, py, dir.z * s);
};

/**
 * Generates EITHER:
 * 1) Airtight intact inflated pear-shaped balloon (`ripOpen === 0`) anchored continuously at knot (`WORLD.balloonKnotY`), OR
 * 2) ONE continuous periodic polar-axis elastic shell (`phi` 0..2pi, shared periodic vertex normals -> ZERO cyan streaks!),
 *    projected verbatim onto `evalBalloonRadius(y)` so `f54 -> f55` has ZERO shape pop, rolling an outward curled lip
 *    as the pinhole unzips and the elastic membrane contracts cleanly into `handoffS`!
 */
const buildLatexBalloonGeometry = (weaken: number, wetRadius: number, ripOpen: number) => {
  const H = WORLD.balloonHeight;
  const knotY = WORLD.balloonKnotY;
  const spanH = H - knotY;

  if (ripOpen > 0.002) {
    const phiSteps = 64;
    const radSteps = 24;
    const centerY = 0.74;
    const D = new THREE.Vector3(
      IMPACT_LOCAL[0],
      IMPACT_LOCAL[1] - centerY,
      IMPACT_LOCAL[2]
    ).normalize();
    const refUp = new THREE.Vector3(0, 1, 0);
    const Uax = new THREE.Vector3().crossVectors(refUp, D).normalize();
    const Vax = new THREE.Vector3().crossVectors(D, Uax).normalize();

    const pos: number[] = [];
    const idx: number[] = [];
    const row = phiSteps + 1;

    const aBase = 0.04 + smootherstep(0, 1, ripOpen) * 1.92;
    const relaxScale = 1.0 - 0.16 * ripOpen;

    for (let ir = 0; ir <= radSteps; ir++) {
      const uR = ir / radSteps; // 0 = tearing lip -> 1 = intact back opposite side
      const lipProximity = Math.pow(clamp(1 - uR / 0.28, 0, 1), 1.55);

      for (let ip = 0; ip <= phiSteps; ip++) {
        // Explicit exact closure `ip === phiSteps` uses identical `phi = 0` angle so seam vertices match 1:1!
        const phi = ip === phiSteps ? 0 : (ip / phiSteps) * Math.PI * 2;
        const wobble = 1 + 0.08 * Math.sin(phi * 3 + 0.6) + 0.04 * Math.cos(phi * 5 - 0.2);
        const aLip = Math.min(Math.PI * 0.90, aBase * wobble);
        const alpha = aLip + uR * (Math.PI - aLip);

        const dir = new THREE.Vector3()
          .addScaledVector(D, Math.cos(alpha))
          .addScaledVector(Uax, Math.sin(alpha) * Math.cos(phi))
          .addScaledVector(Vax, Math.sin(alpha) * Math.sin(phi))
          .normalize();

        const pSurf = intersectBalloonProfile(dir, centerY);
        // Gentle elastic recoil contraction after rupture starts (sphere crown preserved via sqrt(1 - tCap^2))
        const crownSlack = smoothstep(0.74, H, pSurf.y) * ripOpen * 0.032;
        pSurf.x *= relaxScale;
        pSurf.z *= relaxScale;
        pSurf.y = centerY + (pSurf.y - centerY) * relaxScale - crownSlack;

        // Smooth rolled toroidal lip curling sideways/outward around the tearing hole without lifting upper apex
        const outDir = new THREE.Vector3(pSurf.x, (pSurf.y - centerY) * 0.22, pSurf.z).normalize();
        const rollOut = lipProximity * (0.016 + ripOpen * 0.068);
        const rollBack = Math.sin(lipProximity * Math.PI) * (0.012 + ripOpen * 0.028);
        pSurf.addScaledVector(outDir, rollOut);
        pSurf.addScaledVector(D, -rollBack);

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

    // Average normals strictly across `ip === 0` and `ip === phiSteps` periodic seam!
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

  // Intact airtight balloon anchored cleanly at `WORLD.balloonKnotY` with uniform cosine crown rings
  const radSegs = 72;
  const stemRings = 6;
  const lowerRings = 24;
  const crownRings = 28;
  const hSegs = stemRings + lowerRings + crownRings;
  const waistY = WORLD.balloonWaistY;
  const positions: number[] = [];
  const indices: number[] = [];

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

    for (let ix = 0; ix <= radSegs; ix++) {
      const theta = ix === radSegs ? 0 : (ix / radSegs) * Math.PI * 2;
      let px = Math.cos(theta) * baseR;
      const py = y;
      let pz = Math.sin(theta) * baseR;

      const dRaw = Math.hypot(px - IMPACT_LOCAL[0], py - IMPACT_LOCAL[1], pz - IMPACT_LOCAL[2]);
      if (dRaw < 0.24 && weaken > 0.01) {
        const sigma = Math.max(0.04, wetRadius * 1.1);
        const dimp = Math.exp(-Math.pow(dRaw / sigma, 2)) * weaken * 0.032;
        px -= px * dimp;
        pz -= pz * dimp;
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
 * Generates compact, high-segment undulating flexible torn latex ribbon + computes its exact
 * settled floor shift (`landY = -minY + 0.002`) after applying final Euler rotation and limb flatten.
 */
const buildLimpRibbonAsset = (seed: number, w: number, h: number, rotEnd: V3) => {
  const rng = createRng(seed);
  const segX = 12;
  const segY = 22;
  const phase = rng() * Math.PI * 2;
  const freq = 2.6 + rng() * 1.8;
  const twist = (rng() - 0.5) * 0.9;

  const evalVert = (u: number, v: number, flatFactor: number): THREE.Vector3 => {
    const taper = Math.sin(v * Math.PI * 0.92 + 0.08) * (1 + 0.14 * Math.cos(v * 9 + seed));
    const waveEdge = 1 + 0.10 * Math.sin(v * 15 + u * 4 + seed);
    const x = u * w * taper * waveEdge;
    const y = (v - 0.5) * h;
    // As `flatFactor` rises (`0 -> 1` on settle), vertical arch softens so flexible rubber drapes limp on wood!
    const zAmp = 1.0 - 0.62 * flatFactor;
    const z =
      (Math.sin(v * freq + phase) * 0.036 +
        u * Math.sin(v * 5.2 + phase) * 0.028 * twist +
        Math.cos(u * Math.PI * 1.8 + seed) * 0.010) *
      zAmp;
    return new THREE.Vector3(x, y, z);
  };

  const makeGeo = (flatFactor: number) => {
    const pos: number[] = [];
    const idx: number[] = [];
    for (let iy = 0; iy <= segY; iy++) {
      const v = iy / segY;
      for (let ix = 0; ix <= segX; ix++) {
        const u = ix / segX - 0.5;
        const p = evalVert(u, v, flatFactor);
        pos.push(p.x, p.y, p.z);
      }
    }
    const row = segX + 1;
    for (let iy = 0; iy < segY; iy++) {
      for (let ix = 0; ix < segX; ix++) {
        const a = iy * row + ix;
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
    return g;
  };

  // Compute exact settled tabletop clearance height at final rotated resting pose (`minY === 0.002`)
  const endEuler = new THREE.Euler(rotEnd[0], rotEnd[1], rotEnd[2]);
  let minY = Infinity;
  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY;
    for (let ix = 0; ix <= segX; ix++) {
      const p = evalVert(ix / segX - 0.5, v, 1.0).applyEuler(endEuler);
      if (p.y < minY) minY = p.y;
    }
  }
  return { makeGeo, landY: -minY + 0.002 };
};

export const LatexBalloonActor: React.FC<{ t: number }> = ({ t }) => {
  const rubberMat = useMemo(() => createLatexRubberShader(), []);
  const walnutMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#3b2214', roughness: 0.44, metalness: 0.05 }),
    []
  );
  const brassMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#c89b44', roughness: 0.34, metalness: 0.65 }),
    []
  );
  const cottonMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#ebe0cc', roughness: 0.85, metalness: 0.0 }),
    []
  );

  const popS = WORLD.popTimeS;
  const handoffS = WORLD.handoffS;

  const weaken = t < handoffS + 0.1 ? smootherstep(1.22, popS - 0.04, t) : 0;
  const wetRadius = 0.025 + smootherstep(1.25, popS - 0.02, t) * 0.095;
  const ripOpen = t < popS ? 0 : clamp((t - popS) / (handoffS - popS), 0, 1);
  const wholeVisible = t < handoffS;

  const dtScrap = Math.max(0, t - handoffS);
  const showScraps = t >= handoffS;
  const burstEase = smootherstep(0, 0.72, dtScrap);
  const deflatedBlend = t < popS ? 0 : smoothstep(popS, handoffS + 0.35, t);

  rubberMat.uniforms.uWeaken.value = weaken;
  rubberMat.uniforms.uWetRadius.value = wetRadius;
  rubberMat.uniforms.uDeflated.value = deflatedBlend;

  const balloonGeo = useMemo(
    () => (wholeVisible ? buildLatexBalloonGeometry(weaken, wetRadius, ripOpen) : null),
    [wholeVisible, weaken, wetRadius, ripOpen]
  );

  useEffect(() => {
    return () => {
      balloonGeo?.dispose();
    };
  }, [balloonGeo]);

  // Tether puck (`r=0.092, h=0.024`) + knot collar (`r=0.048..0.022`) + crumpled attached rubber pouch for post-pop collapse
  const { puckGeo, brassRingGeo, neckPouchGeo, pouchLandY } = useMemo(() => {
    const puck = new THREE.CylinderGeometry(0.092, 0.098, 0.024, 28);
    const brass = new THREE.CylinderGeometry(0.022, 0.026, 0.012, 20);
    // Crumpled pouch attached directly to neck (`lathe + organic wave`), used after pop so neck never stands alone as a cone
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.056, 0.005),
      new THREE.Vector2(0.060, 0.018),
      new THREE.Vector2(0.024, 0.042),
      new THREE.Vector2(0.018, 0.068),
      new THREE.Vector2(0.0, 0.070),
    ];
    const np = new THREE.LatheGeometry(pts, 24);
    np.computeVertexNormals();
    return { puckGeo: puck, brassRingGeo: brass, neckPouchGeo: np, pouchLandY: 0.026 };
  }, []);

  const ribbons = useMemo(
    () => [
      { id: 1, land: [-0.20, 0.0, 0.14] as V3, dir: [-0.24, 0.42, 0.20] as V3, rotEnd: [1.54, 0.35, 0.48] as V3, asset: buildLimpRibbonAsset(811, 0.13, 0.26, [1.54, 0.35, 0.48]) },
      { id: 2, land: [0.16, 0.0, 0.16] as V3, dir: [0.22, 0.48, 0.18] as V3, rotEnd: [1.56, -0.45, -0.38] as V3, asset: buildLimpRibbonAsset(812, 0.14, 0.28, [1.56, -0.45, -0.38]) },
      { id: 3, land: [0.18, 0.0, -0.14] as V3, dir: [0.20, 0.38, -0.20] as V3, rotEnd: [-1.54, 0.28, 0.72] as V3, asset: buildLimpRibbonAsset(813, 0.12, 0.24, [-1.54, 0.28, 0.72]) },
      { id: 4, land: [-0.12, 0.0, -0.16] as V3, dir: [-0.16, 0.46, -0.18] as V3, rotEnd: [-1.56, -0.22, -0.64] as V3, asset: buildLimpRibbonAsset(814, 0.13, 0.25, [-1.56, -0.22, -0.64]) },
      { id: 5, land: [0.04, 0.0, 0.08] as V3, dir: [0.06, 0.56, 0.06] as V3, rotEnd: [1.55, 0.65, 0.90] as V3, asset: buildLimpRibbonAsset(815, 0.14, 0.27, [1.55, 0.65, 0.90]) },
    ],
    []
  );

  // Build smoothed flatFactor geometries keyed smoothly via burstEase (drape softens smoothly to 1.0 on settle!)
  const drapeLevel = clamp(burstEase * 1.15, 0, 1);
  const ribbonGeos = useMemo(
    () => (showScraps ? ribbons.map((rb) => rb.asset.makeGeo(drapeLevel)) : []),
    [showScraps, ribbons, drapeLevel]
  );

  useEffect(() => {
    return () => {
      ribbonGeos.forEach((g) => g.dispose());
    };
  }, [ribbonGeos]);

  const swayFade = t < handoffS ? 1 : 0;
  const idleSwayX = Math.sin(t * 2.3) * 0.006 * swayFade;
  const preTremble = t >= 1.54 && t < popS ? Math.sin(t * 48) * 0.007 : 0;
  const totalSwayX = idleSwayX + preTremble;

  // Neck+pouch topples gracefully onto tabletop right after handoffS instead of standing upright as an isolated cone
  const knotDrop = showScraps ? smoothstep(0, 0.42, dtScrap) : 0;
  const neckY = WORLD.balloonKnotY * (1 - knotDrop) + pouchLandY * knotDrop;
  const neckRotZ = knotDrop * 1.48;
  const neckRotX = knotDrop * 0.35;

  // Continuous tethered cotton string linking brass collar [0, 0.024, 0] to moving knot through f55..f59 rupture,
  // before slacking softly into a coiled thread on top of the walnut puck after pouch drops!
  const knotPt = new THREE.Vector3(totalSwayX + knotDrop * 0.05, neckY, knotDrop * 0.02);
  const collarPt = new THREE.Vector3(0, 0.024, 0);
  const stringVec = new THREE.Vector3().subVectors(knotPt, collarPt);
  const stringLen = Math.max(0.015, stringVec.length());
  const stringMid = new THREE.Vector3().addVectors(collarPt, knotPt).multiplyScalar(0.5);
  const stringQuat = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    stringVec.clone().normalize()
  );
  const stringAttached = t < handoffS + 0.14;

  return (
    <group position={[WORLD.balloonBasePos[0], WORLD.balloonBasePos[1], WORLD.balloonBasePos[2]]}>
      {/* Grounded walnut tether anchor weight + brushed brass collar */}
      <mesh geometry={puckGeo} material={walnutMat} position={[0, 0.012, 0]} castShadow receiveShadow />
      <mesh geometry={brassRingGeo} material={brassMat} position={[0, 0.028, 0]} castShadow />

      {/* Slender cotton string stays continuously anchored to knot across rupture (f55..f59), zero severed gap */}
      {stringAttached ? (
        <mesh
          position={[stringMid.x, stringMid.y, stringMid.z]}
          quaternion={stringQuat}
          material={cottonMat}
        >
          <cylinderGeometry args={[0.0038, 0.0038, stringLen, 8]} />
        </mesh>
      ) : (
        <mesh
          position={[0.04 * smoothstep(0, 0.35, t - (handoffS + 0.14)), 0.006, 0.03 * smoothstep(0, 0.35, t - (handoffS + 0.14))]}
          rotation={[Math.PI * 0.5, 0, 0.42]}
          material={cottonMat}
        >
          <torusGeometry args={[0.042, 0.0036, 6, 18, Math.PI * 1.35]} />
        </mesh>
      )}

      {/* Intact or polar-tearing balloon shell (`NO overlap with scraps`) */}
      {balloonGeo && (
        <group position={[totalSwayX, 0, 0]}>
          <mesh geometry={balloonGeo} material={rubberMat} castShadow receiveShadow />
        </group>
      )}

      {/* Balloon knot + rolled collar (`topples over naturally onto tabletop beside pouch/ribbons on burst`) */}
      <mesh
        geometry={neckPouchGeo}
        material={rubberMat}
        position={[totalSwayX + knotDrop * 0.05, neckY, knotDrop * 0.02]}
        rotation={[neckRotX, 0, neckRotZ]}
        castShadow
        receiveShadow
      />

      {/* Flexible curling rubber ribbons draping onto wood (`minY === 0.002`) */}
      {showScraps &&
        ribbons.map((rb, idx) => {
          const arcY = Math.sin(Math.min(1, burstEase) * Math.PI) * (0.20 + (idx % 3) * 0.08);
          const startPos: V3 = [rb.dir[0] * 0.78, 0.42 + rb.dir[1] * 0.45, rb.dir[2] * 0.78];
          const px = startPos[0] + (rb.land[0] - startPos[0]) * burstEase;
          const py = Math.max(rb.asset.landY, startPos[1] * (1 - burstEase) + rb.asset.landY * burstEase + arcY);
          const pz = startPos[2] + (rb.land[2] - startPos[2]) * burstEase;
          const spin = (1 - burstEase) * 2.1;
          // Gentle post-shot residual elastic settle & light table draft so Shot 05 stays subtly alive
          const shot5Drift = t > 4.0 ? Math.sin((t - 4.0) * 3.2 + idx * 1.3) * 0.028 : 0;
          return (
            <mesh
              key={`ribbon-${rb.id}`}
              geometry={ribbonGeos[idx]}
              material={rubberMat}
              position={[px, py, pz]}
              rotation={[
                rb.rotEnd[0] * burstEase + spin * 0.4 + shot5Drift * 0.35,
                rb.rotEnd[1] + spin,
                rb.rotEnd[2] * burstEase + shot5Drift,
              ]}
              castShadow
              receiveShadow
            />
          );
        })}
    </group>
  );
};

/**
 * Instanced 2-tier translucent limonene spray (`8` hero oil pearls + `28` fine airborne mist drops):
 * - ZERO mid-air dots at `t = 0` (`spray starts t = 0.34s after peel flex begins!`)
 * - Targets exact balloon outer surface `IMPACT_WORLD`
 * - Absorbs cleanly upon contact and deflects stray drops away from burst hole at `t >= popTimeS`
 */
export const OilDropletsActor: React.FC<{ t: number }> = ({ t }) => {
  const dropMat = useMemo(() => createLimoneneDropletShader(), []);
  const unitSphereGeo = useMemo(() => new THREE.SphereGeometry(1, 10, 8), []);

  useEffect(() => {
    return () => {
      unitSphereGeo.dispose();
    };
  }, [unitSphereGeo]);

  const drops = useMemo(() => {
    const rng = createRng(709);
    const list: {
      startT: number;
      flightDur: number;
      p0: V3;
      p1: V3;
      arcH: number;
      radius: number;
      hitPop: boolean;
    }[] = [];
    for (let i = 0; i < 32; i++) {
      const hitPop = i < 8;
      // Starts ONLY at t=0.34s (`f10`) so Frame 0 starts clean from flexed peel pores!
      const startT = hitPop
        ? 0.34 + i * 0.08 + rng() * 0.03
        : 0.42 + (i % 12) * 0.10 + rng() * 0.04;
      const flightDur = hitPop ? 0.78 + rng() * 0.16 : 0.96 + rng() * 0.34;
      const flexAtLaunch = computePeelFlexAt(startT);
      const { pos } = evalPeelWorldPoint(0.72 + (rng() - 0.5) * 0.14, 0.62 + (rng() - 0.5) * 0.22, flexAtLaunch);
      list.push({
        startT,
        flightDur,
        p0: pos,
        p1: hitPop
          ? [
              IMPACT_WORLD[0] + (rng() - 0.5) * 0.035,
              IMPACT_WORLD[1] + (rng() - 0.5) * 0.05,
              IMPACT_WORLD[2] + (rng() - 0.5) * 0.045,
            ]
          : [
              IMPACT_WORLD[0] + (rng() - 0.5) * 0.36,
              IMPACT_WORLD[1] - 0.10 + rng() * 0.30,
              IMPACT_WORLD[2] + (rng() - 0.5) * 0.26,
            ],
        arcH: 0.07 + rng() * 0.07,
        radius: hitPop ? 0.0082 + rng() * 0.0036 : 0.0038 + rng() * 0.0032,
        hitPop,
      });
    }
    return list;
  }, []);

  const upVec = useMemo(() => new THREE.Vector3(1, 0, 0), []);
  const popS = WORLD.popTimeS;

  return (
    <group>
      {drops.map((d, idx) => {
        const elapsed = t - d.startT;
        if (elapsed < 0 || elapsed > d.flightDur + (d.hitPop ? 0.06 : 1.0)) return null;
        const u = clamp(elapsed / d.flightDur, 0, 1);
        const dropFall = d.hitPop || u < 1 ? 0 : Math.pow(clamp((elapsed - d.flightDur) / 0.9, 0, 1), 1.5) * 0.55;
        let px = d.p0[0] + (d.p1[0] - d.p0[0]) * u;
        let py = Math.max(0.01, d.p0[1] + (d.p1[1] - d.p0[1]) * u + Math.sin(u * Math.PI) * d.arcH - dropFall);
        const pz = d.p0[2] + (d.p1[2] - d.p0[2]) * u;

        const absorbFade = u >= 1 ? clamp(1 - (elapsed - d.flightDur) / (d.hitPop ? 0.05 : 0.65), 0, 1) : 1;
        let popScatterFade = 1;
        if (t >= popS) {
          const dtP = t - popS;
          if (d.hitPop) {
            popScatterFade = clamp(1 - dtP / 0.05, 0, 1);
          } else {
            px -= dtP * 0.32;
            py += Math.sin(idx) * dtP * 0.14;
            popScatterFade = clamp(1 - dtP / 0.38, 0, 1);
          }
        }
        const sc = d.radius * absorbFade * popScatterFade;
        if (sc <= 0.0002) return null;

        const vx = d.p1[0] - d.p0[0];
        const vy = d.p1[1] - d.p0[1] + Math.cos(u * Math.PI) * Math.PI * d.arcH;
        const vz = d.p1[2] - d.p0[2];
        const quat = new THREE.Quaternion().setFromUnitVectors(upVec, new THREE.Vector3(vx, vy, vz).normalize());
        const stretch = u < 1 ? 1.65 : 1.0;

        return (
          <mesh
            key={`oil-${idx}`}
            geometry={unitSphereGeo}
            material={dropMat}
            position={[px, py, pz]}
            quaternion={quat}
            scale={[sc * stretch, sc, sc]}
            renderOrder={4}
          />
        );
      })}
    </group>
  );
};
