import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from './cues';
import {
  buildTableMaterial,
  buildWallMaterial,
  causticLightTex,
  contactShadowTex,
  windowLightTex,
} from './materials';

interface TabletopWorldProps {
  camPos: V3;
  lookAt: V3;
  auditDepth?: boolean;
}

/**
 * Separated physical environment with real Three.js directional/hemisphere/point lighting
 * calibrated for Three r187 physical decay so raisins, glass, wood oak grain, and dark-teal vs
 * warm-amber depth read richly at mobile scale.
 */
export const TabletopWorld: React.FC<TabletopWorldProps> = ({ auditDepth = false }) => {
  const tableMat = useMemo(() => buildTableMaterial(), []);
  const wallMat = useMemo(() => buildWallMaterial(), []);
  const windowGlowTex = useMemo(() => windowLightTex(), []);
  const contactMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: contactShadowTex(),
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      }),
    []
  );
  const causticMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: causticLightTex(),
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  return (
    <group>
      {/* Calibrated physical 3D lighting rig (directional lights suffer no r^-2 distance collapse) */}
      {!auditDepth && (
        <>
          <ambientLight color="#214f61" intensity={0.85} />
          <hemisphereLight color="#a3e3f2" groundColor="#472816" intensity={1.15} />

          {/* Primary warm window backlight casting rim highlights across bubbles & oak shadows */}
          <directionalLight
            position={[-5.2, 5.4, -3.5]}
            color="#ffd18a"
            intensity={3.4}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />

          {/* Soft front-left warm fill revealing caramel-russet wrinkle reliefs on raisins */}
          <directionalLight position={[-3.4, 2.8, 4.6]} color="#ffd8a6" intensity={2.15} />

          {/* Cool dark-teal shadow fill from room side establishing teal-amber cinema depth */}
          <directionalLight position={[4.8, 2.4, 3.2]} color="#53c7e3" intensity={1.35} />

          {/* Targeted overhead/back warm glow illuminating submerged soda column & oak grain */}
          <pointLight position={[-1.4, 2.3, -1.8]} color="#ffbe68" intensity={3.2} decay={0} />
        </>
      )}

      {/* Distant dark-teal kitchen wall with atmospheric depth */}
      <mesh position={[0, 4.2, -9.2]} material={wallMat} receiveShadow>
        <planeGeometry args={[28, 18]} />
      </mesh>

      {/* Softly out-of-focus warm morning window aperture & timber mullions on back-left plane */}
      <group position={[-3.9, 4.25, -8.7]} rotation={[0, 0.22, 0]}>
        <mesh>
          <planeGeometry args={[3.8, 5.6]} />
          <meshBasicMaterial map={windowGlowTex} />
        </mesh>
        {/* Warm window casement border */}
        <mesh position={[-1.95, 0, 0.04]}>
          <boxGeometry args={[0.16, 5.8, 0.14]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[1.95, 0, 0.04]}>
          <boxGeometry args={[0.16, 5.8, 0.14]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[0.14, 5.6, 0.12]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.55, 0.04]}>
          <boxGeometry args={[3.9, 0.14, 0.12]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[0, -1.35, 0.04]}>
          <boxGeometry args={[3.9, 0.14, 0.12]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
      </group>

      {/* Rich seasoned walnut/oak tabletop extending to horizon (reflects glass via 'tableFloor') */}
      <mesh position={[0, 0, -2.2]} rotation={[-Math.PI / 2, 0, 0]} material={tableMat} receiveShadow>
        <planeGeometry args={[22, 20]} />
      </mesh>

      {/* Grounded contact shadow beneath crystal glass base */}
      <mesh position={[0.06, 0.005, 0.05]} rotation={[-Math.PI / 2, 0, 0]} material={contactMat}>
        <planeGeometry args={[3.35, 3.35]} />
      </mesh>

      {/* Warm amber refracted sunlight pool rightward onto oak grain */}
      <mesh position={[1.55, 0.008, 0.68]} rotation={[-Math.PI / 2, 0, 0.25]} material={causticMat}>
        <planeGeometry args={[2.95, 2.05]} />
      </mesh>
    </group>
  );
};
