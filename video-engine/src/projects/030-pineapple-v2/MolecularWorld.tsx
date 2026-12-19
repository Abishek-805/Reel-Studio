import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { clamp, createRng, smootherstep, smoothstep, V3 } from './cues';
import {
  buildCanningRimMaterial,
  buildPineappleMaterial,
  buildProteinStrandMaterial,
  createBromelainEnzymeShader,
  createCanningSteamShader,
  createCanningSyrupShader,
  createWaterPocketShader,
  softWindowGlowTex,
} from './materials';

/**
 * Generates an organic rippled globular polypeptide subdomain (helical ridges + organic curvature)
 * so Bromelain reads unmistakably as a folded globular macromolecule rather than simple smooth beans.
 */
const createFoldedDomainGeometry = (radius: number, seed: number): THREE.BufferGeometry => {
  const geo = new THREE.SphereGeometry(radius, 26, 20);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ripple =
      1 +
      0.11 * Math.sin(x * 16 + seed) * Math.cos(y * 14 - seed * 0.6) +
      0.08 * Math.cos(z * 18 + y * 11 + seed * 1.3);
    pos.setXYZ(i, x * 1.12 * ripple, y * 0.86 * ripple, z * 0.94 * ripple);
  }
  geo.computeVertexNormals();
  return geo;
};

interface BromelainActorProps {
  position: V3;
  rotation?: V3;
  scale?: number;
  denature?: number; // 0 = compact globular active protease, 1 = relaxed flattened denatured coil
  pinch?: number;
  flash?: number;
}

export const BromelainActor: React.FC<BromelainActorProps> = ({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  denature = 0,
  pinch = 0,
  flash = 0,
}) => {
  const domainA = useMemo(() => createFoldedDomainGeometry(0.14, 17), []);
  const domainB = useMemo(() => createFoldedDomainGeometry(0.13, 39), []);
  const domainC = useMemo(() => createFoldedDomainGeometry(0.115, 61), []);
  const domainD = useMemo(() => createFoldedDomainGeometry(0.105, 83), []);
  const mat = useMemo(() => createBromelainEnzymeShader(), []);

  mat.uniforms.uDenature.value = denature;
  mat.uniforms.uFlash.value = flash;

  // Compact active cleft -> softly loosens horizontally & flattens under heat without poking vertically
  const spread = denature * 0.24 - pinch * 0.035;
  const rotTilt = denature * 0.34 - pinch * 0.16;

  // Subtle exterior alpha-coil loop hugging backbone
  const coilGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 14; i++) {
      const u = i / 14;
      const ang = -Math.PI * 0.65 + u * Math.PI * 1.3;
      const rx = -0.05 + Math.cos(ang) * (0.20 + denature * 0.16);
      const ry = Math.sin(ang) * (0.17 - denature * 0.06) + Math.sin(u * Math.PI * 3) * 0.03;
      const rz = 0.07 * Math.sin(ang * 2.2) + denature * 0.05 * Math.cos(u * 9);
      pts.push(new THREE.Vector3(rx, ry, rz));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 22, 0.026, 7, false);
  }, [denature]);

  useEffect(() => {
    return () => {
      coilGeo.dispose();
    };
  }, [coilGeo]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Asymmetric globular backbone cluster carving crisp active-site cleft on +X right */}
      <mesh position={[-0.14 - denature * 0.06, 0.02, -0.02]} material={mat} geometry={domainC} castShadow />
      <mesh
        position={[-0.08 - denature * 0.04, -0.06 - denature * 0.02, 0.06]}
        material={mat}
        geometry={domainD}
        castShadow
      />

      {/* Upper catalytic domain cluster */}
      <group position={[0.02 + denature * 0.08, 0.10 + spread * 0.35, 0.01]} rotation={[0, 0, -rotTilt]}>
        <mesh geometry={domainA} material={mat} castShadow />
        <mesh position={[0.09, -0.02, 0.03]} scale={0.74} geometry={domainD} material={mat} castShadow />
      </group>

      {/* Lower catalytic domain cluster cradling peptide substrate inside active pocket */}
      <group position={[0.03 + denature * 0.08, -0.10 - spread * 0.28, 0.01]} rotation={[0, 0, rotTilt * 0.8]}>
        <mesh geometry={domainB} material={mat} castShadow />
        <mesh position={[0.08, 0.02, -0.02]} scale={0.70} geometry={domainC} material={mat} castShadow />
      </group>

      {/* Wrapped helical polypeptide loop */}
      <mesh geometry={coilGeo} material={mat} />

      {/* Warm catalytic pulse strictly inside binding pocket at cleavage moment */}
      {flash > 0.02 && (
        <mesh position={[0.14, 0.0, 0.04]} scale={[0.10 * flash, 0.11 * flash, 0.10 * flash]}>
          <sphereGeometry args={[1, 12, 10]} />
          <meshBasicMaterial color="#ffe88a" transparent opacity={0.82 * flash} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

interface ProteinStrandConfig {
  id: string;
  p0: V3;
  p1: V3;
  arch: V3;
  cleaveTime?: number;
  highlight?: boolean;
}

const HELIX_RADIUS = 0.034;

const evalStrandPoint = (
  p0: THREE.Vector3,
  p1: THREE.Vector3,
  arch: THREE.Vector3,
  u: number,
  t: number,
  phase: number,
  isPrimary = false
): THREE.Vector3 => {
  const base = new THREE.Vector3().lerpVectors(p0, p1, u);
  const archPull = Math.sin(u * Math.PI);
  const wave = Math.sin(u * Math.PI * 3.2 + t * 2.2 + phase) * 0.052 * archPull;
  base.addScaledVector(arch, archPull);
  base.y += wave * (isPrimary ? 1.15 : 0.85);
  base.z += Math.cos(u * Math.PI * 2.5 - t * 1.9 + phase) * 0.04 * archPull;
  return base;
};

const buildProteinSegmentGeometry = (
  p0: THREE.Vector3,
  p1: THREE.Vector3,
  arch: THREE.Vector3,
  t: number,
  phase: number,
  isPrimary = false
): THREE.BufferGeometry => {
  const pts: THREE.Vector3[] = [];
  const segs = 14;
  for (let i = 0; i <= segs; i++) {
    pts.push(evalStrandPoint(p0, p1, arch, i / segs, t, phase, isPrimary));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 22, HELIX_RADIUS, 8, false);
};

export const MolecularWorld: React.FC<{
  t: number;
  stage: 'bromelain' | 'network' | 'canning';
  opacity: number;
}> = ({ t, stage, opacity }) => {
  const softGlowTex = useMemo(() => softWindowGlowTex(), []);
  const strandMat = useMemo(() => buildProteinStrandMaterial(false), []);
  const heroStrandMat = useMemo(() => buildProteinStrandMaterial(true), []);
  const knotMat = useMemo(() => buildProteinStrandMaterial(true), []);
  const waterMat = useMemo(() => createWaterPocketShader(), []);
  const fleshMat = useMemo(() => buildPineappleMaterial(false), []);
  const cannedRingMat = useMemo(() => buildPineappleMaterial(true), []);
  const rimMat = useMemo(() => buildCanningRimMaterial(), []);
  const syrupMat = useMemo(() => createCanningSyrupShader(), []);
  const steamMat = useMemo(() => createCanningSteamShader(), []);

  syrupMat.uniforms.uTime.value = t;
  steamMat.uniforms.uTime.value = t;
  steamMat.uniforms.uOpacity.value = 0.72;

  // Deterministic pineapple interior fibrous vascular bundles (Shot 02)
  const fiberTubes = useMemo(() => {
    const rng = createRng(409);
    const list: { geo: THREE.BufferGeometry }[] = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + (rng() - 0.5) * 0.25;
      const rad = 1.15 + rng() * 0.42;
      const x0 = Math.cos(ang) * rad;
      const y0 = Math.sin(ang) * rad + 0.14;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x0 * 1.18, y0 * 1.18, -3.4),
        new THREE.Vector3(x0 * 0.96, y0 * 0.96, -1.2),
        new THREE.Vector3(x0 * 1.04, y0 * 1.04, 0.9),
        new THREE.Vector3(x0 * 1.28, y0 * 1.28, 2.8),
      ]);
      list.push({ geo: new THREE.TubeGeometry(curve, 16, 0.08 + rng() * 0.055, 8, false) });
    }
    return list;
  }, []);

  // Continuous long gelatin protein helices extending comfortably outside macro viewport (+/-1.65)
  const strands: ProteinStrandConfig[] = useMemo(
    () => [
      { id: 'hero', p0: [-1.72, 0.20, 0.10], p1: [1.72, 0.12, 0.08], arch: [0, 0.14, 0.08], cleaveTime: 14.08, highlight: true },
      { id: 'top', p0: [-1.68, 0.64, -0.18], p1: [1.68, 0.56, -0.12], arch: [0, -0.10, 0.10], cleaveTime: 14.68 },
      { id: 'bot', p0: [-1.68, -0.26, 0.02], p1: [1.68, -0.32, -0.06], arch: [0, 0.10, -0.08], cleaveTime: 15.22 },
      { id: 'diag1', p0: [-0.48, 1.55, -0.14], p1: [-0.30, -1.45, 0.14], arch: [-0.14, 0, 0.06], cleaveTime: 14.95 },
      { id: 'diag2', p0: [0.38, 1.55, 0.04], p1: [0.46, -1.45, -0.12], arch: [0.14, 0, -0.06], cleaveTime: 15.48 },
      { id: 'back', p0: [-1.52, 0.36, -0.58], p1: [1.54, -0.12, -0.54], arch: [0, 0.16, 0], cleaveTime: 15.65 },
    ],
    []
  );

  const formMesh = smootherstep(7.7, 11.2, t);
  const overallBreak = smootherstep(14.08, 16.4, t);
  waterMat.uniforms.uFreedom.value = overallBreak;

  const { renderedStrandMeshes, junctionKnots, brokenTips } = useMemo(() => {
    if (stage !== 'network') {
      return { renderedStrandMeshes: [], junctionKnots: [] as V3[], brokenTips: [] as V3[] };
    }
    const meshes: { geo: THREE.BufferGeometry; highlight: boolean }[] = [];
    const tips: V3[] = [];
    const resolvedEndpoints: { s: THREE.Vector3; e: THREE.Vector3; arch: THREE.Vector3; idx: number; highlight?: boolean }[] = [];

    strands.forEach((st, idx) => {
      const relaxSpread = (1 - formMesh) * 0.22;
      const pStart = new THREE.Vector3(
        st.p0[0],
        st.p0[1] + (idx % 2 === 0 ? relaxSpread : -relaxSpread),
        st.p0[2]
      );
      const pEnd = new THREE.Vector3(
        st.p1[0],
        st.p1[1] - (idx % 2 === 0 ? relaxSpread * 0.5 : -relaxSpread * 0.5),
        st.p1[2]
      );
      const arch = new THREE.Vector3(...st.arch);
      resolvedEndpoints.push({ s: pStart, e: pEnd, arch, idx, highlight: st.highlight });

      if (!st.cleaveTime || t < st.cleaveTime) {
        meshes.push({
          geo: buildProteinSegmentGeometry(pStart, pEnd, arch, t, idx * 1.1, st.highlight),
          highlight: Boolean(st.highlight),
        });
      } else {
        const dt = t - st.cleaveTime;
        const recoil = smoothstep(0, 0.65, dt);
        const drop = clamp(dt * 0.24, 0, 0.55);
        const mid = new THREE.Vector3().lerpVectors(pStart, pEnd, 0.5).addScaledVector(arch, 0.5);
        const leftTip = mid.clone().lerp(pStart, 0.16 + recoil * 0.24);
        leftTip.y -= drop * 0.32;
        const rightTip = mid.clone().lerp(pEnd, 0.16 + recoil * 0.24);
        rightTip.y -= drop * 0.38;

        const pStartDroop = pStart.clone().add(new THREE.Vector3(0, -drop * 0.16, 0));
        const pEndDroop = pEnd.clone().add(new THREE.Vector3(0, -drop * 0.20, 0));
        meshes.push({
          geo: buildProteinSegmentGeometry(pStartDroop, leftTip, arch.clone().multiplyScalar(0.4), t, idx * 1.1, st.highlight),
          highlight: Boolean(st.highlight),
        });
        meshes.push({
          geo: buildProteinSegmentGeometry(rightTip, pEndDroop, arch.clone().multiplyScalar(0.4), t, idx * 1.7, st.highlight),
          highlight: Boolean(st.highlight),
        });
        tips.push([leftTip.x, leftTip.y, leftTip.z], [rightTip.x, rightTip.y, rightTip.z]);
      }
    });

    // Exact cross-link knots positioned directly ON horizontal+vertical strand crossings!
    const knots: V3[] = [];
    const pairs: [number, number][] = [
      [0, 0.376],
      [0, 0.630],
      [1, 0.372],
      [1, 0.628],
      [2, 0.382],
      [2, 0.634],
    ];
    for (const [sIdx, u] of pairs) {
      const cfg = resolvedEndpoints[sIdx];
      const pt = evalStrandPoint(cfg.s, cfg.e, cfg.arch, u, t, cfg.idx * 1.1, cfg.highlight);
      knots.push([pt.x, pt.y, pt.z]);
    }

    return { renderedStrandMeshes: meshes, junctionKnots: knots, brokenTips: tips };
  }, [stage, strands, formMesh, t]);

  const waterDrops = useMemo(() => {
    const specs: { p: V3; r: number; trapTime: number; freeTime: number }[] = [
      { p: [0.02, 0.38, 0.04], r: 0.112, trapTime: 9.2, freeTime: 14.35 },
      { p: [-0.62, 0.30, -0.02], r: 0.095, trapTime: 9.6, freeTime: 14.78 },
      { p: [0.64, 0.30, -0.04], r: 0.100, trapTime: 9.9, freeTime: 15.10 },
      { p: [-0.02, -0.04, 0.12], r: 0.108, trapTime: 10.2, freeTime: 14.28 },
      { p: [0.24, -0.06, 0.06], r: 0.090, trapTime: 10.5, freeTime: 15.05 },
      { p: [-0.64, -0.10, -0.12], r: 0.088, trapTime: 10.7, freeTime: 15.25 },
      { p: [0.66, -0.10, -0.16], r: 0.094, trapTime: 11.0, freeTime: 15.42 },
      { p: [0.02, 0.68, -0.20], r: 0.088, trapTime: 11.2, freeTime: 14.88 },
    ];
    return specs.map((sp, i) => {
      const enter = smoothstep(8.0, sp.trapTime, t);
      const escape = smootherstep(sp.freeTime, sp.freeTime + 1.45, t);
      const driftX = (1 - enter) * Math.sin(i * 2.1) * 0.24 + escape * (i % 2 === 0 ? -0.30 : 0.34);
      const driftY = Math.sin(t * 2.2 + i) * (0.020 * (1 - enter * 0.65)) - escape * (0.48 + (i % 3) * 0.16);
      const driftZ = Math.cos(t * 1.8 + i) * 0.02 + escape * 0.14;
      return {
        pos: [sp.p[0] + driftX, sp.p[1] + driftY, sp.p[2] + driftZ] as V3,
        scale: sp.r * (0.65 + 0.35 * enter),
      };
    });
  }, [t]);

  const cannedRingGeo = useMemo(() => {
    const ringShape = new THREE.Shape();
    ringShape.absarc(0, 0, 0.52, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, 0.16, 0, Math.PI * 2, true);
    ringShape.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(ringShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 2,
      curveSegments: 28,
    });
    g.rotateX(-Math.PI / 2);
    g.computeVertexNormals();
    return g;
  }, []);

  const safeCanningStrands = useMemo(() => {
    if (stage !== 'canning') return [];
    const dt = t - 17.2;
    const waveA = buildProteinSegmentGeometry(
      new THREE.Vector3(-1.45, 0.44 + Math.sin(dt * 1.6) * 0.04, 0.12),
      new THREE.Vector3(1.42, 0.18 + Math.cos(dt * 1.4) * 0.04, 0.10),
      new THREE.Vector3(0, 0.10, 0.08),
      t,
      0.5,
      true
    );
    const waveB = buildProteinSegmentGeometry(
      new THREE.Vector3(-1.35, 0.08, -0.14),
      new THREE.Vector3(1.38, 0.48, -0.10),
      new THREE.Vector3(0, -0.08, -0.08),
      t,
      2.1,
      false
    );
    return [waveA, waveB];
  }, [stage, t]);

  useEffect(() => {
    return () => {
      renderedStrandMeshes.forEach((item) => item.geo.dispose());
    };
  }, [renderedStrandMeshes]);

  useEffect(() => {
    return () => {
      safeCanningStrands.forEach((geo) => geo.dispose());
    };
  }, [safeCanningStrands]);

  // Hero Bromelain kinematics in Shot 04 cleanly elevated above KineticCaptions
  const heroApproach = smootherstep(12.85, 13.85, t);
  const cleaveWindow = t >= 13.85 && t <= 14.48 ? Math.sin(smoothstep(13.85, 14.48, t) * Math.PI) : 0;
  const heroFlash = t >= 13.98 && t <= 14.36 ? Math.sin(smoothstep(13.98, 14.36, t) * Math.PI) : 0;
  const heroDepart = smootherstep(14.55, 16.0, t);
  const bromelainHeroPos: V3 = [
    -1.08 + heroApproach * 0.94 - heroDepart * 0.22,
    0.44 - heroApproach * 0.20 + Math.sin(t * 2.2) * 0.025 + heroDepart * 0.14,
    0.34 - heroApproach * 0.16,
  ];

  // Denaturation progress for Shot 05; keep vessel low below y=-0.65 cleanly separated from macro enzyme
  const heatExposure = smootherstep(18.0, 19.3, t);
  const vesselSink = smootherstep(17.95, 18.75, t);
  const tremble = stage === 'canning' && t >= 17.75 && t <= 19.0 ? Math.sin(t * 26) * 0.014 * (1 - heatExposure) : 0;

  return (
    <group>
      <ambientLight color="#214d5e" intensity={0.95 * opacity} />
      <hemisphereLight color="#9ee3f0" groundColor="#4b2c18" intensity={1.12 * opacity} />
      <directionalLight position={[-4.5, 4.8, -3.0]} color="#ffd28a" intensity={2.9 * opacity} castShadow />
      <directionalLight position={[4.2, 2.4, 3.6]} color="#5ecbe6" intensity={1.4 * opacity} />
      <pointLight
        position={[0.0, 1.4, 1.6]}
        color={stage === 'network' ? '#ff7d8e' : '#ffd584'}
        intensity={1.55 * opacity}
        decay={0}
      />

      {/* Full-bleed coherent dark teal / ruby background + smooth radial window light halo (ZERO hard rectangle edge!) */}
      <mesh position={[0, 0.2, -6.5]}>
        <planeGeometry args={[28, 36]} />
        <meshBasicMaterial
          color={stage === 'network' ? '#240711' : stage === 'bromelain' ? '#1c1507' : '#0b222b'}
        />
      </mesh>
      <mesh position={[-2.2, 2.2, -5.6]}>
        <planeGeometry args={[9.2, 9.2]} />
        <meshBasicMaterial map={softGlowTex} transparent opacity={0.78 * opacity} depthWrite={false} />
      </mesh>

      {/* STAGE 1 MICRO (Shot 02, 4.23..7.50s) */}
      {stage === 'bromelain' && (
        <group>
          {fiberTubes.map((tb, idx) => (
            <mesh key={`fib-${idx}`} geometry={tb.geo} material={fleshMat} />
          ))}
          <BromelainActor
            position={[
              -0.02 + Math.sin(t * 1.4) * 0.04,
              0.14 + Math.cos(t * 1.9) * 0.03,
              0.14,
            ]}
            rotation={[0.16 * Math.sin(t * 0.8), -0.35 + (t - 4.3) * 0.22, 0.12]}
            scale={1.42}
          />
          <BromelainActor position={[-0.78, -0.38, -0.82]} rotation={[0.5, 0.9, -0.2]} scale={0.82} />
          <BromelainActor position={[0.74, 0.56, -1.05]} rotation={[-0.3, -1.1, 0.4]} scale={0.75} />
        </group>
      )}

      {/* STAGE 2 MICRO (Shots 03 & 04, 7.50..17.20s) */}
      {stage === 'network' && (
        <group>
          {renderedStrandMeshes.map((item, idx) => (
            <mesh
              key={`strand-${idx}`}
              geometry={item.geo}
              material={item.highlight ? heroStrandMat : strandMat}
              castShadow
            />
          ))}

          {/* Rounded caps on broken peptide tips so cleaved pieces never look hollow */}
          {brokenTips.map((tp, idx) => (
            <mesh key={`tip-${idx}`} position={tp} material={heroStrandMat}>
              <sphereGeometry args={[HELIX_RADIUS * 1.04, 10, 8]} />
            </mesh>
          ))}

          {/* Cross-link collars seated directly AT exact strand crossing junctions */}
          {formMesh > 0.15 && overallBreak < 0.85 && (
            <group>
              {junctionKnots.map((pt, i) => (
                <mesh
                  key={`knot-${i}`}
                  position={pt}
                  scale={clamp(formMesh * (1 - overallBreak), 0, 1)}
                  material={knotMat}
                >
                  <sphereGeometry args={[0.064, 12, 10]} />
                </mesh>
              ))}
            </group>
          )}

          {waterDrops.map((w, idx) => (
            <mesh key={`water-${idx}`} position={w.pos} scale={w.scale} material={waterMat} renderOrder={2}>
              <sphereGeometry args={[1, 18, 14]} />
            </mesh>
          ))}

          {/* All Bromelain enzymes positioned cleanly above lower-third caption box */}
          {t >= 12.75 && (
            <>
              <BromelainActor
                position={bromelainHeroPos}
                rotation={[0.12, -0.24, -0.10 + cleaveWindow * 0.15]}
                scale={1.15}
                pinch={cleaveWindow}
                flash={heroFlash}
              />
              <BromelainActor
                position={[
                  0.66 - smootherstep(13.6, 14.65, t) * 0.22,
                  0.58 - Math.sin(t * 1.8) * 0.04,
                  -0.06,
                ]}
                rotation={[-0.25, 0.85, 0.18]}
                scale={0.86}
                flash={t >= 14.60 && t <= 14.92 ? Math.sin(smoothstep(14.60, 14.92, t) * Math.PI) : 0}
              />
              <BromelainActor
                position={[
                  -0.54 + smootherstep(14.1, 15.18, t) * 0.20,
                  -0.04 + Math.cos(t * 2.1) * 0.03,
                  0.04,
                ]}
                rotation={[0.22, -0.55, -0.24]}
                scale={0.80}
                flash={t >= 15.14 && t <= 15.46 ? Math.sin(smoothstep(15.14, 15.46, t) * Math.PI) : 0}
              />
            </>
          )}
        </group>
      )}

      {/* STAGE 3 MICRO (Shot 05, 17.20..20.13s): Low steaming canning bath clearly beneath denatured enzyme */}
      {stage === 'canning' && (
        <group>
          <group position={[0, -0.62 - vesselSink * 0.52, -0.24]}>
            <mesh position={[0, -0.35, 0]} material={syrupMat} renderOrder={2}>
              <cylinderGeometry args={[1.02, 0.96, 1.05, 36, 1, true]} />
            </mesh>
            <mesh position={[0, 0.20, 0]} rotation={[Math.PI / 2, 0, 0]} material={rimMat}>
              <torusGeometry args={[1.03, 0.042, 14, 48]} />
            </mesh>
            <mesh position={[-0.20, -0.38, 0.16]} rotation={[0.42, 0.2, 0.18]} geometry={cannedRingGeo} material={cannedRingMat} />
            <mesh position={[0.22, -0.54, -0.14]} rotation={[-0.18, 0.8, -0.25]} geometry={cannedRingGeo} material={cannedRingMat} />

            {/* Soft billowing backlit translucent steam plumes rising across lower/mid scene */}
            {[-0.48, -0.14, 0.24, 0.56].map((sx, idx) => (
              <mesh
                key={`steam-${idx}`}
                position={[sx, 0.92 + ((t * 0.45 + idx * 0.25) % 0.48) * 0.38, idx % 2 === 0 ? 0.16 : -0.12]}
                rotation={[0, (idx - 1.5) * 0.35, 0]}
                material={steamMat}
                renderOrder={3}
              >
                <planeGeometry args={[0.44, 1.48]} />
              </mesh>
            ))}
          </group>

          {/* Elevated folded Bromelain cleanly above lower caption bar */}
          <BromelainActor
            position={[tremble, 0.38 - heatExposure * 0.03, 0.20]}
            rotation={[0.14 + heatExposure * 0.18, -0.28 + (t - 17.2) * 0.10, heatExposure * 0.12]}
            scale={1.24}
            denature={heatExposure}
          />
          {safeCanningStrands.map((geo, idx) => (
            <mesh
              key={`safe-strand-${idx}`}
              geometry={geo}
              material={idx === 0 ? heroStrandMat : strandMat}
              castShadow
            />
          ))}
        </group>
      )}
    </group>
  );
};
