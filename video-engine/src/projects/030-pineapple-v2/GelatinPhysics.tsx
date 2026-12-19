import React, { useMemo } from 'react';
import * as THREE from 'three';
import { clamp, createRng, smootherstep, smoothstep, V3, WORLD } from './cues';
import {
  buildCeramicPlateMaterial,
  buildPineappleMaterial,
  createGelatinDomeShader,
  createLiquidGelShader,
  createMoldGlassMaterial,
} from './materials';
import {
  createCeramicPlateGeometry,
  createFlutedMoldGeometry,
  createIrregularPineapplePieceGeometry,
  EdgeHandlingHand,
} from './PineappleAssets';

interface DeformState {
  basePos: V3;
  hScale: number;
  radialBelly: number;
  shearX: number;
  shearZ: number;
  dropTilt: number;
}

/**
 * Evaluates deterministic damped elastic physics for Canned gelatin dome.
 * - opening mode: drops out of hand-held mold at t=0..0.28, compresses/bulges on contact,
 *   then delivers a clear playful wobble synced around "only one jiggle?" (t=3.55s).
 * - ending mode: settled smoothly on plate with living shimmer, triggers a rich wobble right
 *   on "wobbly dessert" (t=2.20s), then maintains subtle residual tremble behind Engagement card.
 */
export const evalCannedDomeState = (
  t: number,
  mode: 'opening' | 'ending' = 'opening'
): DeformState => {
  const plateTop = WORLD.plateSurfaceY;
  const cx = WORLD.cannedPlatePos[0];
  const cz = WORLD.cannedPlatePos[2];

  if (mode === 'ending') {
    const dtWob = Math.max(0, t - 2.18);
    const activeWob = t >= 2.18 ? Math.exp(-1.55 * dtWob) : 0;
    const hScale = clamp(
      1.0 - 0.115 * activeWob * Math.cos(15.8 * dtWob) + 0.008 * Math.sin(7.5 * t),
      0.84,
      1.14
    );
    const shearX = 0.068 * activeWob * Math.sin(14.5 * dtWob) + 0.009 * Math.sin(6.4 * t);
    const shearZ = 0.032 * activeWob * Math.cos(13.2 * dtWob) + 0.005 * Math.cos(5.8 * t);
    return {
      basePos: [cx, plateTop, cz],
      hScale,
      radialBelly: 1 / Math.sqrt(hScale) - 1,
      shearX,
      shearZ,
      dropTilt: 0,
    };
  }

  const slideEnd = 0.28;
  if (t < slideEnd) {
    const u = smoothstep(0.0, slideEnd, t);
    return {
      basePos: [cx + (1 - u) * 0.05, plateTop + (1 - u * u) * 0.24, cz],
      hScale: 1.0 + 0.03 * (1 - u),
      radialBelly: 0,
      shearX: -0.02 * (1 - u),
      shearZ: 0.01 * (1 - u),
      dropTilt: (1 - u) * 0.14,
    };
  }

  const dt1 = t - slideEnd;
  // Secondary playful wobble peaks cleanly at t=2.82..3.65s before camera pivots smoothly to pineapple at t=3.55s
  const dt2 = Math.max(0, t - 2.82);

  const imp1 = Math.exp(-3.0 * dt1);
  const imp2 = t >= 2.82 ? Math.exp(-2.3 * dt2) * 0.84 : 0;

  const hOsc1 = -0.145 * imp1 * Math.cos(17.5 * dt1);
  const hOsc2 = -0.095 * imp2 * Math.cos(16.2 * dt2);
  const hScale = clamp(1.0 + hOsc1 + hOsc2, 0.80, 1.16);

  const w1 = imp1 * Math.sin(15.2 * dt1);
  const w2 = imp2 * Math.sin(15.6 * dt2);
  const shearX = 0.068 * w1 + 0.062 * w2;
  const shearZ = 0.034 * imp1 * Math.cos(13.8 * dt1 + 0.5) + 0.028 * imp2 * Math.cos(14.0 * dt2);

  return {
    basePos: [cx, plateTop, cz],
    hScale,
    radialBelly: 1 / Math.sqrt(hScale) - 1,
    shearX,
    shearZ,
    dropTilt: 0,
  };
};

const evaluateDomePoint = (
  lx: number,
  ly: number,
  lz: number,
  st: DeformState
): [number, number, number] => {
  const v = clamp(ly / WORLD.domeHeight, 0, 1);
  const bellyCurve = 0.22 + 1.15 * Math.sin(Math.PI * Math.pow(v, 0.72));
  const radScale = 1 + st.radialBelly * bellyCurve;

  const whip = Math.pow(v, 1.28);
  const phaseLagX = Math.sin(v * 2.15) * st.shearX * 0.35;
  const dx = (st.shearX * whip + phaseLagX) * WORLD.domeHeight;
  const dz = st.shearZ * whip * WORLD.domeHeight;

  return [lx * radScale + dx, ly * st.hScale, lz * radScale + dz];
};

const createTaperedStreamGeometry = (
  curve: THREE.Curve<THREE.Vector3>,
  rStart: number,
  rMid: number,
  rEnd: number
): THREE.BufferGeometry => {
  const segs = 22;
  const radSegs = 14;
  const frames = curve.computeFrenetFrames(segs, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const pt = curve.getPointAt(u);
    const n = frames.normals[i];
    const b = frames.binormals[i];
    const r =
      u < 0.45
        ? rStart + (rMid - rStart) * smoothstep(0, 0.45, u)
        : rMid + (rEnd - rMid) * smoothstep(0.65, 1.0, u);

    for (let j = 0; j <= radSegs; j++) {
      const v = j / radSegs;
      const theta = v * Math.PI * 2;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);
      positions.push(
        pt.x + r * (cos * n.x + sin * b.x),
        pt.y + r * (cos * n.y + sin * b.y),
        pt.z + r * (cos * n.z + sin * b.z)
      );
      uvs.push(v, u);
    }
  }

  const row = radSegs + 1;
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * row + j;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
};

const createDeformableDomeGeometry = () => {
  const radSegs = 64;
  const heightSegs = 22;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    let y: number;
    let rBase: number;
    let fluteScale: number;

    if (v <= 0.05) {
      const kb = v / 0.05;
      y = kb * 0.015;
      rBase = WORLD.domeBottomR * (1.035 - 0.035 * kb);
      fluteScale = 0.25 + 0.35 * kb;
    } else if (v <= 0.78) {
      const k = (v - 0.05) / 0.73;
      y = 0.015 + k * (WORLD.domeHeight * 0.80 - 0.015);
      rBase = WORLD.domeBottomR + (WORLD.domeTopR * 1.04 - WORLD.domeBottomR) * k;
      fluteScale = Math.sin(Math.min(1, k * 2.2) * Math.PI * 0.5) * (1 - 0.36 * k);
    } else {
      const kc = (v - 0.78) / 0.22;
      const angle = kc * (Math.PI * 0.49);
      y = WORLD.domeHeight * 0.80 + Math.sin(angle) * (WORLD.domeHeight * 0.20);
      rBase = Math.max(0.008, WORLD.domeTopR * 1.04 * Math.cos(angle));
      fluteScale = Math.pow(1 - kc, 1.4) * 0.60;
    }

    for (let ix = 0; ix <= radSegs; ix++) {
      const u = ix / radSegs;
      const theta = u * Math.PI * 2;
      const flute = Math.cos(theta * 10) * 0.018 * fluteScale;
      const r = rBase + flute;
      positions.push(Math.cos(theta) * r, y, Math.sin(theta) * r);
      uvs.push(u, v);
    }
  }

  const rowLen = radSegs + 1;
  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < radSegs; ix++) {
      const a = iy * rowLen + ix;
      const b = a + 1;
      const c = a + rowLen;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  const baseArr = new Float32Array(positions);
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geo, baseArr };
};

export interface PineappleChunkPlacement {
  pos: V3;
  rot: V3;
}

export const evalFreshPourState = (
  t: number,
  mode: 'opening' | 'ending' = 'opening'
) => {
  const plateTop = WORLD.plateSurfaceY;
  const cx = WORLD.freshPlatePos[0];
  const cz = WORLD.freshPlatePos[2];

  const tEff = mode === 'ending' ? 4.5 : t;

  // Hand grips left mold tilting rightward at Frame 0, then lifts upward/left out of viewport cleanly
  const tiltBack = smootherstep(1.55, 2.15, tEff);
  const liftAway = smootherstep(1.62, 2.28, tEff);
  const moldAngleZ = -(0.88 + smoothstep(0.0, 0.95, tEff) * 0.42) * (1 - tiltBack * 0.65);
  const moldPos: V3 = [
    cx - 0.30 - liftAway * 0.92,
    plateTop + 0.54 + liftAway * 2.15,
    cz + 0.03,
  ];

  const spoutX = moldPos[0] + Math.sin(-moldAngleZ) * 0.21;
  const spoutY = moldPos[1] - Math.cos(-moldAngleZ) * 0.11;
  const spoutZ = moldPos[2];

  const streamActive = mode === 'opening' && tEff < 1.68;
  const streamTapering = 1 - smootherstep(1.18, 1.68, tEff);
  const streamThick = streamActive ? 0.015 + 0.038 * streamTapering : 0;

  const pourFrac = mode === 'ending' ? 1.0 : clamp(0.20 + 0.80 * (1 - Math.exp(-2.1 * tEff)), 0.20, 1.0);
  const puddleR = 0.16 + 0.205 * pourFrac; // safely inside plate radius (0.45)
  const puddleHeight = 0.020 - 0.008 * pourFrac;

  const specs = [
    { start: -0.18, dur: 0.65, ang: 0.38, targetR: 0.23, rot0: [0.3, 0.8, 0.2] as V3 },
    { start: 0.08, dur: 0.72, ang: -1.62, targetR: 0.27, rot0: [-0.6, 0.2, 0.5] as V3 },
    { start: 0.36, dur: 0.74, ang: 2.08, targetR: 0.20, rot0: [0.5, -0.4, 0.8] as V3 },
    { start: 0.64, dur: 0.76, ang: -0.48, targetR: 0.29, rot0: [-0.2, 1.1, -0.4] as V3 },
  ];

  const freshChunks: PineappleChunkPlacement[] = specs.map((sp, i) => {
    const u = mode === 'ending' ? 1.0 : clamp((tEff - sp.start) / sp.dur, 0, 1);
    const impactY = plateTop + 0.024;
    if (u < 0.44) {
      const s = u / 0.44;
      return {
        pos: [
          spoutX + (cx + 0.03 - spoutX) * s,
          spoutY + (impactY + 0.025 - spoutY) * (s * s),
          spoutZ + (cz - spoutZ) * s,
        ],
        rot: [sp.rot0[0] + tEff * 2.1, sp.rot0[1] + tEff * 1.6, sp.rot0[2] + i * 0.7],
      };
    }
    const g = smootherstep(0.44, 1.0, u);
    const settleR = Math.min(puddleR * 0.78, sp.targetR * g + 0.05);
    const rollOut = (1 - g) * 1.1;
    // Gentle subtle puddle bobble behind Ending engagement card so food never looks dead
    const subtleDrift = mode === 'ending' ? Math.sin(t * 2.4 + i * 1.5) * 0.004 : 0;
    return {
      pos: [cx + Math.cos(sp.ang) * settleR + subtleDrift, plateTop + 0.026, cz + Math.sin(sp.ang) * settleR],
      rot: [
        Math.PI * 0.45 + Math.sin(i * 1.7) * 0.22 + rollOut * 0.5,
        sp.ang + rollOut,
        Math.cos(i * 2.3) * 0.18,
      ],
    };
  });

  // Right Hand steadily lifts Canned mold cleanly out upper-right screen edge once dome sits at t=0.28s
  const cannedLift = smootherstep(0.28, 1.12, tEff);
  const cannedMoldPos: V3 = [
    WORLD.cannedPlatePos[0] + 0.04 + cannedLift * 0.75,
    plateTop + 0.34 + cannedLift * 2.15,
    WORLD.cannedPlatePos[2],
  ];
  const cannedMoldRotZ = 0.14 * (1 - smootherstep(0.26, 0.85, tEff));

  return {
    moldPos,
    moldAngleZ,
    spoutPos: [spoutX, spoutY, spoutZ] as V3,
    streamActive,
    streamThick,
    puddlePos: [cx, plateTop + 0.003, cz] as V3,
    puddleR,
    puddleHeight,
    freshChunks,
    cannedMoldPos,
    cannedMoldRotZ,
    freshMoldVisible: mode === 'opening' && liftAway < 0.99,
    cannedMoldVisible: mode === 'opening' && cannedLift < 0.99,
  };
};

export const OpeningDessertComparison: React.FC<{
  t: number;
  mode?: 'opening' | 'ending';
}> = ({ t, mode = 'opening' }) => {
  const plateGeo = useMemo(() => createCeramicPlateGeometry(WORLD.plateRadius), []);
  const moldGeo = useMemo(() => createFlutedMoldGeometry(0.305, 0.21, 0.44, 10), []);
  const { geo: domeGeo, baseArr: domeBase } = useMemo(() => createDeformableDomeGeometry(), []);

  const plateMat = useMemo(() => buildCeramicPlateMaterial(), []);
  const domeMat = useMemo(() => createGelatinDomeShader(), []);
  const puddleMat = useMemo(() => createLiquidGelShader(false), []);
  const streamMat = useMemo(() => createLiquidGelShader(true), []);
  const moldMat = useMemo(() => createMoldGlassMaterial(), []);
  const freshFruitMat = useMemo(() => buildPineappleMaterial(false), []);
  const cannedFruitMat = useMemo(() => buildPineappleMaterial(true), []);

  const freshChunkGeos = useMemo(
    () => [
      createIrregularPineapplePieceGeometry(511, 0.084, 'fresh'),
      createIrregularPineapplePieceGeometry(512, 0.078, 'fresh'),
      createIrregularPineapplePieceGeometry(513, 0.090, 'fresh'),
      createIrregularPineapplePieceGeometry(514, 0.074, 'fresh'),
    ],
    []
  );
  const cannedChunkGeos = useMemo(
    () => [
      createIrregularPineapplePieceGeometry(611, 0.078, 'canned'),
      createIrregularPineapplePieceGeometry(612, 0.072, 'canned'),
      createIrregularPineapplePieceGeometry(613, 0.084, 'canned'),
      createIrregularPineapplePieceGeometry(614, 0.068, 'canned'),
    ],
    []
  );

  const domeState = useMemo(() => evalCannedDomeState(t, mode), [t, mode]);
  const pourState = useMemo(() => evalFreshPourState(t, mode), [t, mode]);

  useMemo(() => {
    const posAttr = domeGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < posAttr.count; i++) {
      const ix = i * 3;
      const [dx, dy, dz] = evaluateDomePoint(
        domeBase[ix],
        domeBase[ix + 1],
        domeBase[ix + 2],
        domeState
      );
      posAttr.setXYZ(i, dx, dy, dz);
    }
    posAttr.needsUpdate = true;
    domeGeo.computeVertexNormals();
  }, [domeGeo, domeBase, domeState]);

  const cannedChunkLocalOffsets = useMemo(
    () => [
      { p: [-0.10, 0.15, 0.08] as V3, r: [0.4, 0.9, 0.2] as V3 },
      { p: [0.11, 0.13, 0.07] as V3, r: [-0.3, 0.2, 0.8] as V3 },
      { p: [-0.03, 0.26, -0.06] as V3, r: [0.8, -0.5, 0.3] as V3 },
      { p: [0.07, 0.28, 0.04] as V3, r: [-0.6, 0.4, -0.4] as V3 },
    ],
    []
  );

  const embeddedChunks = useMemo(
    () =>
      cannedChunkLocalOffsets.map((c) => {
        const [x, y, z] = evaluateDomePoint(c.p[0], c.p[1], c.p[2], domeState);
        return {
          pos: [x, y, z] as V3,
          rot: [c.r[0] + domeState.shearZ * 1.4, c.r[1], c.r[2] - domeState.shearX * 1.6] as V3,
        };
      }),
    [cannedChunkLocalOffsets, domeState]
  );

  const puddleGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const rOuter = pourState.puddleR;
    const h = pourState.puddleHeight;
    pts.push(new THREE.Vector2(0.0, 0.0));
    pts.push(new THREE.Vector2(rOuter * 0.96, 0.0));
    pts.push(new THREE.Vector2(rOuter, h * 0.48));
    pts.push(new THREE.Vector2(rOuter * 0.92, h * 0.92));
    pts.push(new THREE.Vector2(rOuter * 0.55, h));
    const swell = pourState.streamActive ? 0.010 * (0.5 + 0.5 * Math.sin(t * 16)) : 0;
    pts.push(new THREE.Vector2(0.04, h * 1.04 + swell));
    pts.push(new THREE.Vector2(0.0, h * 1.06 + swell));
    const g = new THREE.LatheGeometry(pts, 48);
    const p = g.attributes.position as THREE.BufferAttribute;
    const rng = createRng(77);
    const phase = rng() * Math.PI * 2;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const z = p.getZ(i);
      const rad = Math.hypot(x, z);
      if (rad > rOuter * 0.65) {
        const a = Math.atan2(z, x);
        const mod = 1 + 0.045 * Math.sin(a * 3 + phase) + 0.03 * Math.cos(a * 5 - 1.2);
        p.setX(i, x * mod);
        p.setZ(i, z * mod);
      }
    }
    g.computeVertexNormals();
    return g;
  }, [pourState.puddleR, pourState.puddleHeight, pourState.streamActive, t]);

  const streamGeo = useMemo(() => {
    if (!pourState.streamActive || pourState.streamThick <= 0.002) return null;
    const [sx, sy, sz] = pourState.spoutPos;
    const [px, py, pz] = pourState.puddlePos;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx - 0.018, sy + 0.06, sz),
      new THREE.Vector3(sx + (px - sx) * 0.42, sy - 0.08, sz + (pz - sz) * 0.40),
      new THREE.Vector3(sx + (px - sx) * 0.80, py + (sy - py) * 0.28, sz + (pz - sz) * 0.82),
      new THREE.Vector3(px + 0.012, py + 0.004, pz),
    ]);
    return createTaperedStreamGeometry(
      curve,
      pourState.streamThick * 1.9,
      pourState.streamThick * 0.82,
      pourState.streamThick * 1.45
    );
  }, [pourState]);

  puddleMat.uniforms.uTime.value = t;
  streamMat.uniforms.uTime.value = t;

  return (
    <group>
      {/* Left Plate — FRESH Pineapple Gelatin puddle + fibrous irregular chunks */}
      <group position={WORLD.freshPlatePos}>
        <mesh geometry={plateGeo} material={plateMat} castShadow receiveShadow />
      </group>

      <mesh position={pourState.puddlePos} geometry={puddleGeo} material={puddleMat} renderOrder={3} receiveShadow />
      {streamGeo && <mesh geometry={streamGeo} material={streamMat} renderOrder={4} />}

      {pourState.freshChunks.map((ch, idx) => (
        <mesh
          key={`fresh-chunk-${idx}`}
          position={ch.pos}
          rotation={ch.rot}
          geometry={freshChunkGeos[idx]}
          material={freshFruitMat}
          renderOrder={4}
          castShadow
          receiveShadow
        />
      ))}

      {/* Clear Fresh Mold + Left Edge-of-Frame Hand tipping & lifting cleanly */}
      {pourState.freshMoldVisible && (
        <group position={pourState.moldPos} rotation={[0.08, 0.22, pourState.moldAngleZ]}>
          {pourState.streamActive && (
            <mesh
              position={[0.08, 0.06 + 0.07 * (1 - clamp(t / 1.68, 0, 1)), 0]}
              rotation={[0, 0, -pourState.moldAngleZ * 0.72]}
              scale={[
                0.76 * Math.sqrt(Math.max(0.08, 1 - clamp(t / 1.68, 0, 1))),
                0.34 * Math.max(0.12, 1 - clamp(t / 1.68, 0, 1)),
                0.76 * Math.sqrt(Math.max(0.08, 1 - clamp(t / 1.68, 0, 1))),
              ]}
              material={puddleMat}
              renderOrder={3}
            >
              <cylinderGeometry args={[0.26, 0.29, 0.24, 24]} />
            </mesh>
          )}
          <mesh geometry={moldGeo} material={moldMat} renderOrder={5} />
          <EdgeHandlingHand side="left" moldAngleZ={pourState.moldAngleZ} />
        </group>
      )}

      {/* Right Plate — CANNED Pineapple Gelatin dome */}
      <group position={WORLD.cannedPlatePos}>
        <mesh geometry={plateGeo} material={plateMat} castShadow receiveShadow />
      </group>

      <group position={domeState.basePos} rotation={[0, 0, domeState.dropTilt]}>
        {(mode === 'ending' || t >= 0.26) && (
          <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
            <ringGeometry
              args={[
                WORLD.domeBottomR * (1 + domeState.radialBelly * 0.25) * 0.92,
                WORLD.domeBottomR * (1 + domeState.radialBelly * 0.25) * 1.045,
                48,
              ]}
            />
            <meshBasicMaterial color="#9e0e25" transparent opacity={0.42} depthWrite={false} />
          </mesh>
        )}
        {embeddedChunks.map((ch, idx) => (
          <mesh
            key={`canned-chunk-${idx}`}
            position={ch.pos}
            rotation={ch.rot}
            geometry={cannedChunkGeos[idx]}
            material={cannedFruitMat}
            renderOrder={2}
          />
        ))}
        <mesh geometry={domeGeo} material={domeMat} renderOrder={4} />
      </group>

      {/* Clear Canned Mold + Right Edge-of-Frame Hand lifting smoothly away */}
      {pourState.cannedMoldVisible && (
        <group position={pourState.cannedMoldPos} rotation={[-0.04, 0.32, pourState.cannedMoldRotZ]}>
          <mesh geometry={moldGeo} material={moldMat} renderOrder={5} />
          <EdgeHandlingHand side="right" moldAngleZ={pourState.cannedMoldRotZ} />
        </group>
      )}
    </group>
  );
};
