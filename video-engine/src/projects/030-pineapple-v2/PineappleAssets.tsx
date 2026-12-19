import React, { useMemo } from 'react';
import * as THREE from 'three';
import { createRng, V3 } from './cues';
import {
  buildHandSkinMaterial,
  buildPineappleLeafMaterial,
  buildPineappleMaterial,
  buildPineappleRindMaterial,
  buildSleeveMaterial,
} from './materials';

/**
 * Generates an organic irregular hand-cut pineapple piece (curved tidbit/fan chunk):
 * asymmetric radial arc, tapered inner fibrous core curve, scalloped outer fruitlet rim,
 * and oblique hand-sliced bevels so NO chunk reads like a yellow cube.
 */
export const createIrregularPineapplePieceGeometry = (
  seed: number,
  size = 0.088,
  variant: 'fresh' | 'canned' = 'fresh'
): THREE.BufferGeometry => {
  const rng = createRng(seed);
  const arcAngle = variant === 'canned' ? 0.88 + rng() * 0.36 : 0.66 + rng() * 0.44;
  const innerR = size * (variant === 'canned' ? 0.32 : 0.20 + rng() * 0.10);
  const outerR = size * (1.02 + rng() * 0.28);
  const thick = size * (variant === 'canned' ? 0.48 + rng() * 0.12 : 0.44 + rng() * 0.20);

  const shape = new THREE.Shape();
  const halfA = arcAngle * 0.5;
  const leftSkew = (rng() - 0.5) * 0.16;
  const rightSkew = (rng() - 0.5) * 0.16;

  // Inner fibrous concave curve -> outer scalloped eye rim
  const inSegs = 5;
  for (let i = 0; i <= inSegs; i++) {
    const a = -halfA + leftSkew + (i / inSegs) * (arcAngle + rightSkew - leftSkew);
    const rr = innerR * (1 + 0.08 * Math.sin(i * 1.9 + seed));
    const px = Math.cos(a) * rr;
    const py = Math.sin(a) * rr;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  }

  const outSegs = 12;
  for (let i = outSegs; i >= 0; i--) {
    const a = -halfA + leftSkew + (i / outSegs) * (arcAngle + rightSkew - leftSkew);
    // Scalloped pineapple fruitlet notches along outer perimeter
    const scallop = variant === 'fresh' ? 0.09 * Math.sin(a * 14 + seed) : 0.045 * Math.sin(a * 11 + seed);
    const rr = outerR * (1 + scallop + (rng() - 0.5) * 0.06);
    shape.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: size * 0.055,
    bevelSize: size * 0.04,
    bevelSegments: 2,
    curveSegments: 8,
  });

  geo.center();
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const slopeSkew = (rng() - 0.5) * 0.24;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    // Natural knife wedge taper toward core + organic organic surface irregularity
    const r = Math.hypot(vx, vy);
    const wedgeTaper = 0.80 + 0.36 * Math.min(1, r / Math.max(0.01, outerR));
    const chopTilt = vz * wedgeTaper + vx * slopeSkew;
    const bump = 1 + 0.045 * Math.sin(vx * 48 + seed) * Math.cos(vy * 42 + seed * 0.7);
    pos.setXYZ(i, vx * bump, vy * bump, chopTilt);
  }
  geo.computeVertexNormals();
  return geo;
};

/** Open-bottom fluted crystal glass dessert mold (zero coplanar base Z-fighting). */
export const createFlutedMoldGeometry = (
  bottomR = 0.31,
  topR = 0.21,
  height = 0.44,
  flutes = 10
): THREE.BufferGeometry => {
  const radSegs = 60;
  const heightSegs = 20;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    let y: number;
    let rBase: number;
    let fluteScale: number;

    if (v <= 0.84) {
      const k = v / 0.84;
      y = k * (height * 0.88);
      const lip = Math.exp(-Math.pow(k / 0.08, 2)) * 0.018;
      rBase = bottomR + (topR - bottomR) * k + lip;
      fluteScale = Math.sin(Math.min(1, k * 2.2) * Math.PI * 0.5) * (1 - 0.35 * k);
    } else {
      const kc = (v - 0.84) / 0.16;
      const angle = kc * (Math.PI * 0.48);
      y = height * 0.88 + Math.sin(angle) * (height * 0.12);
      rBase = Math.max(0.01, topR * Math.cos(angle));
      fluteScale = (1 - kc) * 0.65;
    }

    for (let ix = 0; ix <= radSegs; ix++) {
      const u = ix / radSegs;
      const theta = u * Math.PI * 2;
      const flute = Math.cos(theta * flutes) * 0.018 * fluteScale;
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
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
};

/** Stoneware ceramic plate lathe geometry sitting flat at Y=0. */
export const createCeramicPlateGeometry = (radius = 0.45): THREE.BufferGeometry => {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(radius * 0.56, 0.0),
    new THREE.Vector2(radius * 0.64, 0.010),
    new THREE.Vector2(radius * 0.94, 0.044),
    new THREE.Vector2(radius * 1.0, 0.056),
    new THREE.Vector2(radius * 0.985, 0.064),
    new THREE.Vector2(radius * 0.92, 0.052),
    new THREE.Vector2(radius * 0.67, 0.028),
    new THREE.Vector2(radius * 0.52, 0.026),
    new THREE.Vector2(0.0, 0.026),
  ];
  const geo = new THREE.LatheGeometry(pts, 64);
  geo.computeVertexNormals();
  return geo;
};

/**
 * Organic whole-barrel Fresh Pineapple with diamond hexagonal textured rind, green spiky crown leaves,
 * and an oblique golden-ring pineapple slice resting at its base so both iconic diamond skin and
 * fibrous interior flesh read unmistakably without any blocky straight walls.
 */
export const FreshPineappleSectionProp: React.FC<{
  position: V3;
  rotationY?: number;
}> = ({ position, rotationY = 0.72 }) => {
  const fleshMat = useMemo(() => buildPineappleMaterial(false), []);
  const rindMat = useMemo(() => buildPineappleRindMaterial(), []);
  const leafMat = useMemo(() => buildPineappleLeafMaterial(), []);

  const { barrelGeo, sliceGeo, leaves } = useMemo(() => {
    const h = 0.48;
    const rMax = 0.225;

    // Rounded organic oval barrel pineapple tapering smoothly top and bottom right into the crown leaves
    const bGeo = new THREE.CylinderGeometry(rMax * 0.56, rMax * 0.72, h, 32, 16, false);
    const bPos = bGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < bPos.count; i++) {
      const vx = bPos.getX(i);
      const vy = bPos.getY(i) + h * 0.5;
      const vz = bPos.getZ(i);
      const vNorm = Math.max(0, Math.min(1, vy / h));
      const barrel = 0.72 + 0.40 * Math.sin(Math.PI * Math.pow(vNorm, 0.88));
      const ang = Math.atan2(vx, vz);
      const radial = Math.hypot(vx, vz);
      const bump = radial > 0.02 ? 1 + 0.055 * Math.cos(ang * 13 + vy * 22) * Math.sin(ang * 7 - vy * 16) : 1;
      bPos.setXYZ(i, vx * barrel * bump, vy, vz * barrel * bump);
    }
    bGeo.computeVertexNormals();

    // Thick golden perforated pineapple ring slice resting tilted against pineapple base!
    const ringOuter = 0.165;
    const ringInner = 0.045;
    const ringShape = new THREE.Shape();
    ringShape.absarc(0, 0, ringOuter, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, ringInner, 0, Math.PI * 2, true);
    ringShape.holes.push(hole);
    const sGeo = new THREE.ExtrudeGeometry(ringShape, {
      depth: 0.046,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.007,
      bevelSegments: 2,
      curveSegments: 24,
    });
    sGeo.rotateX(-Math.PI / 2);
    sGeo.computeVertexNormals();

    const leafList: { len: number; yaw: number; pitch: number; yOff: number }[] = [
      { len: 0.34, yaw: -0.45, pitch: 0.52, yOff: 0.46 },
      { len: 0.38, yaw: 0.05, pitch: 0.40, yOff: 0.47 },
      { len: 0.36, yaw: 0.52, pitch: 0.48, yOff: 0.46 },
      { len: 0.30, yaw: -0.85, pitch: 0.72, yOff: 0.45 },
      { len: 0.32, yaw: 0.92, pitch: 0.68, yOff: 0.45 },
      { len: 0.42, yaw: -0.22, pitch: 0.22, yOff: 0.48 },
      { len: 0.44, yaw: 0.28, pitch: 0.18, yOff: 0.48 },
      { len: 0.28, yaw: 1.32, pitch: 0.88, yOff: 0.44 },
      { len: 0.27, yaw: -1.28, pitch: 0.85, yOff: 0.44 },
    ];

    return { barrelGeo: bGeo, sliceGeo: sGeo, leaves: leafList };
  }, []);

  const leafGeo = useMemo(() => {
    const sh = new THREE.Shape();
    sh.moveTo(-0.042, 0);
    sh.quadraticCurveTo(-0.036, 0.55, 0, 1.0);
    sh.quadraticCurveTo(0.036, 0.55, 0.042, 0);
    sh.closePath();
    const g = new THREE.ShapeGeometry(sh, 8);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, -y * y * 0.16 + Math.abs(x) * 0.25);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh geometry={barrelGeo} material={rindMat} castShadow receiveShadow />
      {/* Vibrant golden cored pineapple ring slice leaning forward in clear view */}
      <mesh
        position={[0.14, 0.08, 0.24]}
        rotation={[0.52, -0.35, 0.14]}
        geometry={sliceGeo}
        material={fleshMat}
        castShadow
        receiveShadow
      />
      {/* Second flat golden slice stacked softly beneath */}
      <mesh
        position={[-0.08, 0.025, 0.26]}
        rotation={[0.04, 0.65, 0.02]}
        geometry={sliceGeo}
        material={fleshMat}
        castShadow
        receiveShadow
      />
      {leaves.map((lf, idx) => (
        <group key={`leaf-${idx}`} position={[0, lf.yOff, 0]} rotation={[0, lf.yaw, 0]}>
          <mesh
            geometry={leafGeo}
            material={leafMat}
            rotation={[lf.pitch, 0, 0]}
            scale={[1, lf.len, 1]}
            castShadow
          />
        </group>
      ))}
    </group>
  );
};

/**
 * Tailored edge-of-frame kitchen hand & slate linen cuff gripping each mold smoothly from the
 * far lateral margins (sweeping steeply outward below wordmark so top logo remains 100% clear).
 */
export const EdgeHandlingHand: React.FC<{ side: 'left' | 'right'; moldAngleZ?: number }> = ({
  side,
  moldAngleZ = 0,
}) => {
  const skinMat = useMemo(() => buildHandSkinMaterial(), []);
  const sleeveMat = useMemo(() => buildSleeveMaterial(), []);
  const s = side === 'left' ? -1 : 1;
  // Positive Z rotation tips upper end toward LEFT (-X); negative tips toward RIGHT (+X)!
  const worldExitTilt = side === 'left' ? 1.24 : -0.96;
  const localArmTilt = worldExitTilt - moldAngleZ;

  return (
    <group position={[0, 0.36, 0]}>
      <mesh position={[s * 0.14, 0.07, 0.0]} rotation={[0.06, 0, -s * 0.55]} material={skinMat} castShadow>
        <capsuleGeometry args={[0.052, 0.11, 8, 12]} />
      </mesh>
      <mesh position={[-s * 0.21, -0.02, 0.05]} rotation={[0.10, 0, s * 0.26]} material={skinMat} castShadow>
        <capsuleGeometry args={[0.024, 0.09, 8, 10]} />
      </mesh>
      <mesh position={[s * 0.22, -0.04, -0.045]} rotation={[0.12, 0, -s * 0.22]} material={skinMat} castShadow>
        <capsuleGeometry args={[0.021, 0.095, 8, 10]} />
      </mesh>
      <mesh position={[s * 0.23, -0.05, 0.015]} rotation={[0.0, 0, -s * 0.20]} material={skinMat} castShadow>
        <capsuleGeometry args={[0.022, 0.10, 8, 10]} />
      </mesh>
      <mesh position={[s * 0.21, -0.04, 0.075]} rotation={[-0.14, 0, -s * 0.22]} material={skinMat} castShadow>
        <capsuleGeometry args={[0.020, 0.09, 8, 10]} />
      </mesh>
      <group position={[s * 0.16, 0.09, -0.01]} rotation={[0, 0, localArmTilt]}>
        <mesh position={[0, 0.18, 0]} material={skinMat} castShadow>
          <cylinderGeometry args={[0.040, 0.046, 0.34, 14]} />
        </mesh>
        <mesh position={[0, 0.92, 0]} material={sleeveMat} castShadow>
          <cylinderGeometry args={[0.064, 0.054, 1.35, 16]} />
        </mesh>
      </group>
    </group>
  );
};
