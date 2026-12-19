import React, { useMemo } from 'react';
import * as THREE from 'three';
import { createBubbleFresnelMaterial } from './bubbleShader';
import { createRng, V3 } from './cues';
import { raisinMicroBumpTex } from './materials';

export interface CreviceSite {
  pos: V3;
  normal: V3;
  depth: number;
  phase: number;
  mergeGroup: number;
  mergeOffset: V3;
}

export interface RaisinRigData {
  geometry: THREE.BufferGeometry;
  sites: CreviceSite[];
}

/** Smooth 3D gradient-like value noise for undulating raisin compression folds. */
const hash3 = (ix: number, iy: number, iz: number, seed: number): number => {
  let n = (ix * 374761393 + iy * 668265263 + iz * 1274126177 + seed * 1442695041) | 0;
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
};

const noise3 = (x: number, y: number, z: number, seed: number): number => {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fy = y - iy;
  const fz = z - iz;
  const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const uz = fz * fz * fz * (fz * (fz * 6 - 15) + 10);

  const c000 = hash3(ix, iy, iz, seed);
  const c100 = hash3(ix + 1, iy, iz, seed);
  const c010 = hash3(ix, iy + 1, iz, seed);
  const c110 = hash3(ix + 1, iy + 1, iz, seed);
  const c001 = hash3(ix, iy, iz + 1, seed);
  const c101 = hash3(ix + 1, iy, iz + 1, seed);
  const c011 = hash3(ix, iy + 1, iz + 1, seed);
  const c111 = hash3(ix + 1, iy + 1, iz + 1, seed);

  const nx00 = c000 + (c100 - c000) * ux;
  const nx10 = c010 + (c110 - c010) * ux;
  const nx01 = c001 + (c101 - c001) * ux;
  const nx11 = c011 + (c111 - c011) * ux;
  const nxy0 = nx00 + (nx10 - nx00) * uy;
  const nxy1 = nx01 + (nx11 - nx01) * uy;
  return (nxy0 + (nxy1 - nxy0) * uz) * 2 - 1;
};

/**
 * Evaluate smooth plump dried-grape surface & crease depth (`depth > 0` = inward valley):
 * Built from an isotropic cube-sphere + pole-damped longitudinal/diagonal ridges so
 * silhouettes have ZERO jagged spikes and ZERO polar star-pinching at the tips.
 */
const evalRaisinPoint = (
  ux: number,
  uy: number,
  uz: number,
  seed: number,
  scale = 1
): { pt: THREE.Vector3; depth: number } => {
  const sx = seed * 0.37;
  // Base seedless raisin silhouette: compact dried grape proportions
  let x = ux * 0.32 * scale;
  let y = uy * 0.195 * scale;
  let z = uz * 0.182 * scale;

  // Natural gentle curve & slight stem-scar taper (ux < -0.5)
  const arch = (1 - ux * ux) * 0.042 * scale;
  y += arch;
  const taper = 1 - 0.13 * Math.max(0, -ux) + 0.05 * Math.sin(ux * 2.2 + sx);
  y *= taper;
  z *= 1 - 0.09 * Math.max(0, -ux);

  // Smooth stem dimple at dried end
  if (ux < -0.76) {
    const stemDimple = Math.pow((-0.76 - ux) / 0.24, 2.0);
    x += stemDimple * 0.028 * scale;
  }

  // Smoothly damp azimuthal ridge frequency toward both ends so ZERO star pinch occurs at tips
  const barrelEnvelope = Math.pow(Math.max(0, 1 - ux * ux * 0.96), 0.9);
  const lowWarp = noise3(ux * 1.9, uy * 1.9, uz * 1.9, seed);
  const medWarp = noise3(ux * 3.0, uy * 3.0, uz * 3.0, seed + 29);
  const ang = Math.atan2(uz, uy) + 0.62 * ux + 0.72 * lowWarp;

  const dome1 = (Math.pow(0.5 + 0.5 * Math.cos(ang * 5.0 + 1.3 * Math.sin(ux * 2.6 + sx)), 0.58) * 2 - 1) * barrelEnvelope;
  const dome2 = (Math.pow(0.5 + 0.5 * Math.cos(ang * 8.0 - 1.5 * lowWarp + 1.8 * ux), 0.65) * 2 - 1) * barrelEnvelope;
  const squash = noise3(ux * 2.4, uy * 2.4, uz * 2.4, seed + 61);

  const displacement = (0.026 * dome1 + 0.013 * dome2 + 0.022 * squash + 0.008 * medWarp) * scale;

  const dir = new THREE.Vector3(ux * 0.62, uy, uz).normalize();
  const pt = new THREE.Vector3(x, y, z).addScaledVector(dir, displacement);
  const depth = THREE.MathUtils.clamp(-displacement / (0.044 * scale), -1, 1);
  return { pt, depth };
};

/** Build seamless isotropic unit-sphere geometry from subdivided cube (zero UV seam / zero poles). */
const buildIsotropicUnitSphere = (segs = 26): THREE.BufferGeometry => {
  const geo = new THREE.BoxGeometry(1, 1, 1, segs, segs, segs);
  const p = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.set(p.getX(i), p.getY(i), p.getZ(i)).normalize();
    p.setXYZ(i, v.x, v.y, v.z);
  }
  return geo;
};

export const createRaisinRig = (seed: number, sizeScale = 1, siteCount = 50): RaisinRigData => {
  const baseGeo = buildIsotropicUnitSphere(26);
  const posAttr = baseGeo.attributes.position as THREE.BufferAttribute;
  const count = posAttr.count;
  const colors = new Float32Array(count * 3);
  const depths = new Float32Array(count);

  const ridgeColor = new THREE.Color('#6f381c'); // matte-satin warm chestnut-amber crest
  const midColor = new THREE.Color('#441d0f'); // authentic sun-dried raisin brown-plum body
  const valleyColor = new THREE.Color('#190806'); // deep dried-grape mahogany crevice
  const sugarSheen = new THREE.Color('#8a4b26'); // restrained dried fruit sugar matte highlights
  const tmpColor = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const ux = posAttr.getX(i);
    const uy = posAttr.getY(i);
    const uz = posAttr.getZ(i);
    const { pt, depth } = evalRaisinPoint(ux, uy, uz, seed, sizeScale);
    posAttr.setXYZ(i, pt.x, pt.y, pt.z);
    depths[i] = depth;

    const sugarNoise = noise3(ux * 7.2, uy * 7.2, uz * 7.2, seed + 211);
    if (depth > 0.06) {
      tmpColor.copy(midColor).lerp(valleyColor, THREE.MathUtils.clamp((depth - 0.06) / 0.72, 0, 1));
    } else {
      const crestT = THREE.MathUtils.clamp((-depth + 0.04) / 0.76, 0, 1);
      tmpColor.copy(midColor).lerp(ridgeColor, crestT);
      if (sugarNoise > 0.28 && crestT > 0.4) {
        tmpColor.lerp(sugarSheen, (sugarNoise - 0.28) * 0.55);
      }
    }
    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  baseGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  baseGeo.computeVertexNormals();

  // Select stratified concave fold sites with exact outward normal
  const nrmAttr = baseGeo.attributes.normal as THREE.BufferAttribute;
  const rng = createRng(seed + 701);
  const candidates: { idx: number; depth: number; pt: THREE.Vector3; nrm: THREE.Vector3 }[] = [];

  for (let i = 0; i < count; i++) {
    const d = depths[i];
    if (d > 0.03) {
      candidates.push({
        idx: i,
        depth: d,
        pt: new THREE.Vector3(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i)),
        nrm: new THREE.Vector3(nrmAttr.getX(i), nrmAttr.getY(i), nrmAttr.getZ(i)).normalize(),
      });
    }
  }
  candidates.sort((a, b) => b.depth - a.depth);

  const chosen: CreviceSite[] = [];
  const minSpacing = 0.056 * sizeScale;
  for (let c = 0; c < candidates.length && chosen.length < siteCount; c++) {
    const cand = candidates[Math.floor((c * 7 + Math.floor(rng() * 5)) % candidates.length)];
    let tooClose = false;
    for (const ex of chosen) {
      const dx = cand.pt.x - ex.pos[0];
      const dy = cand.pt.y - ex.pos[1];
      const dz = cand.pt.z - ex.pos[2];
      if (dx * dx + dy * dy + dz * dz < minSpacing * minSpacing) {
        tooClose = true;
        break;
      }
    }
    if (!tooClose) {
      const rawDir = new THREE.Vector3(
        (rng() - 0.5) * 2,
        0.5 + rng() * 0.8,
        (rng() - 0.5) * 2
      );
      rawDir.addScaledVector(cand.nrm, -rawDir.dot(cand.nrm));
      if (rawDir.lengthSq() > 1e-6) rawDir.normalize();
      const slideDist = (0.016 + rng() * 0.014) * sizeScale;
      chosen.push({
        pos: [cand.pt.x, cand.pt.y, cand.pt.z],
        normal: [cand.nrm.x, cand.nrm.y, cand.nrm.z],
        depth: cand.depth,
        phase: rng(),
        mergeGroup: chosen.length % 9 === 0 ? Math.floor(chosen.length / 9) : -1,
        mergeOffset: [rawDir.x * slideDist, rawDir.y * slideDist, rawDir.z * slideDist],
      });
    }
  }

  return { geometry: baseGeo, sites: chosen };
};

export interface AttachedBubbleState {
  siteIdx: number;
  radius: number;
  attached: boolean;
  detachRise: number;
  lateralDrift: [number, number];
}

interface RaisinActorProps {
  rig: RaisinRigData;
  position: V3;
  rotation: V3;
  bubbles: AttachedBubbleState[];
}

const sharedBubbleGeo = new THREE.SphereGeometry(1, 20, 16);

export const RaisinActor: React.FC<RaisinActorProps> = ({
  rig,
  position,
  rotation,
  bubbles,
}) => {
  const skinMat = useMemo(() => {
    const bump = raisinMicroBumpTex();
    bump.repeat.set(4.0, 3.0);
    // Dried fruit appearance in liquid: damp satin skin (rough 0.56, zero metallic glare, subdued clearcoat)
    return new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      emissive: new THREE.Color('#1e0904'),
      emissiveIntensity: 0.12,
      roughness: 0.56,
      metalness: 0.0,
      bumpMap: bump,
      bumpScale: 0.011,
      clearcoat: 0.14,
      clearcoatRoughness: 0.58,
      sheen: 0.28,
      sheenRoughness: 0.62,
      sheenColor: new THREE.Color('#9a522a'),
    });
  }, []);

  const bubbleMat = useMemo(() => createBubbleFresnelMaterial(1.0), []);

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={rig.geometry} material={skinMat} castShadow receiveShadow />

      {bubbles.map((b, i) => {
        if (b.radius <= 0.0025) return null;
        const site = rig.sites[b.siteIdx];
        if (!site) return null;

        const offsetOut = b.radius * 0.9;
        const bx = site.pos[0] + site.normal[0] * offsetOut + b.lateralDrift[0];
        const by = site.pos[1] + site.normal[1] * offsetOut + b.detachRise;
        const bz = site.pos[2] + site.normal[2] * offsetOut + b.lateralDrift[1];

        return (
          <mesh
            key={i}
            geometry={sharedBubbleGeo}
            material={bubbleMat}
            position={[bx, by, bz]}
            scale={[b.radius, b.radius * 0.94, b.radius]}
            renderOrder={5}
          />
        );
      })}
    </group>
  );
};
