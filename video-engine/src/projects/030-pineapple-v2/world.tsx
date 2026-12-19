import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, WORLD } from './cues';
import {
  buildTableMaterial,
  buildWallMaterial,
  causticLightTex,
  contactShadowTex,
  windowLightTex,
} from './materials';
import { FreshPineappleSectionProp } from './PineappleAssets';

interface KitchenWorldProps {
  camPos: V3;
  lookAt: V3;
  auditDepth?: boolean;
}

export const KitchenWorld: React.FC<KitchenWorldProps> = ({ auditDepth = false }) => {
  const tableMat = useMemo(() => buildTableMaterial(), []);
  const wallMat = useMemo(() => buildWallMaterial(), []);
  const windowGlowTex = useMemo(() => windowLightTex(), []);
  const contactMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: contactShadowTex(),
        transparent: true,
        opacity: 0.86,
        depthWrite: false,
      }),
    []
  );
  const causticMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: causticLightTex(),
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  return (
    <group>
      {!auditDepth && (
        <>
          <ambientLight color="#214d5e" intensity={0.92} />
          <hemisphereLight color="#a3e3f2" groundColor="#472816" intensity={1.16} />

          <directionalLight
            position={[-5.2, 5.4, -3.5]}
            color="#ffd18a"
            intensity={3.25}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />

          <directionalLight position={[-3.2, 3.0, 4.8]} color="#ffddb0" intensity={2.15} />
          <directionalLight position={[4.8, 2.5, 3.2]} color="#55c8e3" intensity={1.36} />
          <pointLight position={[0.0, 2.4, 0.7]} color="#ffc87d" intensity={1.95} decay={0} />
        </>
      )}

      {/* Moody dark-teal kitchen backdrop */}
      <mesh position={[0, 4.0, -9.0]} material={wallMat} receiveShadow>
        <planeGeometry args={[28, 18]} />
      </mesh>

      {/* Morning sunlit kitchen window */}
      <group position={[-3.5, 3.85, -8.4]} rotation={[0, 0.22, 0]}>
        <mesh>
          <planeGeometry args={[3.8, 5.4]} />
          <meshBasicMaterial map={windowGlowTex} />
        </mesh>
        <mesh position={[-1.95, 0, 0.04]}>
          <boxGeometry args={[0.16, 5.6, 0.14]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[1.95, 0, 0.04]}>
          <boxGeometry args={[0.16, 5.6, 0.14]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[0.14, 5.4, 0.12]} />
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

      {/* Seasoned oak tabletop ('tableFloor' named for LightPost planar reflections) */}
      <mesh position={[0, 0, -2.2]} rotation={[-Math.PI / 2, 0, 0]} material={tableMat} receiveShadow>
        <planeGeometry args={[22, 20]} />
      </mesh>

      {/* Grounded contact shadows beneath stoneware plates & cut pineapple section */}
      <mesh
        position={[WORLD.freshPlatePos[0] + 0.03, 0.004, WORLD.freshPlatePos[2] + 0.02]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={contactMat}
      >
        <planeGeometry args={[1.34, 1.34]} />
      </mesh>
      <mesh
        position={[WORLD.cannedPlatePos[0] + 0.03, 0.004, WORLD.cannedPlatePos[2] + 0.02]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={contactMat}
      >
        <planeGeometry args={[1.34, 1.34]} />
      </mesh>
      <mesh
        position={[WORLD.freshPineapplePropPos[0] + 0.04, 0.004, WORLD.freshPineapplePropPos[2] + 0.04]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={contactMat}
      >
        <planeGeometry args={[0.88, 0.88]} />
      </mesh>

      {/* Warm garnet-amber caustics projected across oak grain */}
      <mesh
        position={[WORLD.cannedPlatePos[0] + 0.52, 0.007, WORLD.cannedPlatePos[2] + 0.44]}
        rotation={[-Math.PI / 2, 0, 0.25]}
        material={causticMat}
      >
        <planeGeometry args={[1.45, 1.05]} />
      </mesh>

      {/* Whole oval diamond-scaled pineapple + prominent golden fibrous sliced rings */}
      <FreshPineappleSectionProp position={WORLD.freshPineapplePropPos} rotationY={-0.38} />
    </group>
  );
};
