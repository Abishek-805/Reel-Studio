import React, { useMemo } from 'react';
import * as THREE from 'three';
import { clamp, V3, WORLD } from './cues';
import {
  buildTableMaterial,
  buildWallMaterial,
  contactShadowTex,
  windowLightTex,
} from './materials';

interface TabletopWorldProps {
  camPos: V3;
  lookAt: V3;
  t?: number;
  auditDepth?: boolean;
}

/**
 * Coherent kitchen tabletop lighting & room environment inheriting 023-raisins v2
 * (sunlit amber kitchen window positioned clear of top-left wordmark, cool dark-teal depth wall,
 * grounded walnut/oak tableFloor with softened satin reflections & directional cast shadows).
 */
export const TabletopWorld: React.FC<TabletopWorldProps> = ({ t = 0, auditDepth = false }) => {
  const tableMat = useMemo(() => buildTableMaterial(), []);
  const wallMat = useMemo(() => buildWallMaterial(), []);
  const windowGlowTex = useMemo(() => windowLightTex(), []);
  const contactMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: contactShadowTex(),
        transparent: true,
        opacity: 0.76,
        depthWrite: false,
      }),
    []
  );
  const scrapShadowMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: contactShadowTex(),
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      }),
    []
  );

  const scrapShadowFade = clamp((t - (WORLD.handoffS + 0.18)) / 0.35, 0, 1);

  return (
    <group>
      {!auditDepth && (
        <>
          <ambientLight color="#1e4959" intensity={0.78} />
          <hemisphereLight color="#a3e3f2" groundColor="#472816" intensity={1.08} />

          {/* Motivated morning window directional key casting tight crisp kitchen table shadows with subtle sunlit drift */}
          <directionalLight
            position={[-4.8, 5.2, -3.2]}
            color="#ffd18a"
            intensity={3.08 + (t > 2.2 ? Math.sin(t * 1.5) * 0.08 : 0)}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0004}
            shadow-normalBias={0.02}
            shadow-camera-left={-2.6}
            shadow-camera-right={2.6}
            shadow-camera-top={2.6}
            shadow-camera-bottom={-2.6}
            shadow-camera-near={0.5}
            shadow-camera-far={16}
          />
          <directionalLight position={[-3.0, 2.8, 4.4]} color="#ffdfb0" intensity={2.05} />
          <directionalLight position={[4.5, 2.4, 3.2]} color="#c4eaf5" intensity={1.05} />
          <pointLight position={[-0.35, 2.0, -0.35]} color="#ffbe68" intensity={1.05} distance={6.5} decay={1.2} />
        </>
      )}

      {/* Distant dark-teal kitchen wall */}
      <mesh position={[0, 4.2, -9.2]} material={wallMat} receiveShadow>
        <planeGeometry args={[28, 18]} />
      </mesh>

      {/* Sunlit morning window beside kitchen table positioned safely BELOW UNKNOWNENERGY wordmark (y=245..271) */}
      <group position={[-3.75, 2.35, -8.5]} rotation={[0, 0.22, 0]}>
        <mesh>
          <planeGeometry args={[3.4, 4.5]} />
          <meshBasicMaterial map={windowGlowTex} />
        </mesh>
        <mesh position={[-1.75, 0, 0.04]}>
          <boxGeometry args={[0.16, 4.7, 0.14]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[1.75, 0, 0.04]}>
          <boxGeometry args={[0.16, 4.7, 0.14]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[0, 2.28, 0.04]}>
          <boxGeometry args={[3.66, 0.16, 0.14]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[0.13, 4.5, 0.12]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.55, 0.04]}>
          <boxGeometry args={[3.5, 0.13, 0.12]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
        <mesh position={[0, -1.05, 0.04]}>
          <boxGeometry args={[3.5, 0.13, 0.12]} />
          <meshStandardMaterial color="#182f38" roughness={0.78} />
        </mesh>
      </group>

      {/* Warm oak tabletop ('tableFloor' named cleanly for softened LightPost planar bounce) */}
      <mesh position={[0, 0, -2.2]} rotation={[-Math.PI / 2, 0, 0]} material={tableMat} receiveShadow>
        <planeGeometry args={[22, 20]} />
      </mesh>

      {/* Grounded contact shadows beneath halved orange, U-folded peel spine, tether puck & settled rubber scraps */}
      <mesh
        position={[WORLD.orangeHalfPos[0] + 0.02, 0.003, WORLD.orangeHalfPos[2] + 0.02]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={contactMat}
      >
        <planeGeometry args={[0.72, 0.64]} />
      </mesh>
      <mesh
        position={[WORLD.peelPos[0] + 0.02, 0.003, WORLD.peelPos[2] + 0.02]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={contactMat}
      >
        <planeGeometry args={[0.82, 0.68]} />
      </mesh>
      <mesh
        position={[WORLD.balloonBasePos[0] + 0.01, 0.003, WORLD.balloonBasePos[2] + 0.01]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={contactMat}
      >
        <planeGeometry args={[0.56, 0.50]} />
      </mesh>
      {scrapShadowFade > 0.02 && (
        <mesh
          position={[WORLD.balloonBasePos[0] + 0.03, 0.003, WORLD.balloonBasePos[2] + 0.03]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={scrapShadowMat}
        >
          <planeGeometry args={[0.92, 0.80]} />
        </mesh>
      )}
    </group>
  );
};
