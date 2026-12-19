import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { camAt, FPS } from './cues';
import { LightPost } from './external-vendor/lightkit';
import { GlassAndLiquid } from './GlassAndLiquid';
import { evaluateProofWorld } from './physics';
import { createRaisinRig, RaisinActor } from './RaisinMesh';
import { TabletopWorld } from './world';

interface SceneProps {
  frame: number;
  auditDepth?: boolean;
}

export const RaisinProofScene: React.FC<SceneProps> = ({ frame, auditDepth = false }) => {
  const t = frame / FPS;
  const cam = camAt(t);

  // Build deterministic unique organic raisin geometries (never identical sphere twins!)
  const rigs = useMemo(
    () => ({
      hero: createRaisinRig(101, 1.0, 56),
      compA: createRaisinRig(203, 0.94, 40),
      compB: createRaisinRig(307, 0.88, 38),
      compC: createRaisinRig(409, 0.92, 38),
    }),
    []
  );

  // Sync camera pose & FOV immediately on every Remotion frame render
  const { camera } = useThree();
  camera.position.set(cam.p[0], cam.p[1], cam.p[2]);
  camera.lookAt(cam.l[0], cam.l[1], cam.l[2]);
  if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - cam.fov) > 0.001) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }

  const worldState = useMemo(
    () =>
      evaluateProofWorld(
        t,
        rigs.hero.sites,
        rigs.compA.sites,
        rigs.compB.sites,
        rigs.compC.sites
      ),
    [t, rigs]
  );

  return (
    <>
      <color attach="background" args={[auditDepth ? '#d8e3e8' : '#081d27']} />
      <fogExp2 attach="fog" args={[auditDepth ? '#d8e3e8' : '#09222d', auditDepth ? 0.14 : 0.042]} />

      <TabletopWorld camPos={cam.p} lookAt={cam.l} auditDepth={auditDepth} />

      {/* Organic non-spherical raisins + strictly crevice-bound CO2 bubbles */}
      <RaisinActor
        rig={rigs.hero}
        position={worldState.hero.position}
        rotation={worldState.hero.rotation}
        bubbles={worldState.hero.bubbles}
      />
      <RaisinActor
        rig={rigs.compA}
        position={worldState.companions[0].position}
        rotation={worldState.companions[0].rotation}
        bubbles={worldState.companions[0].bubbles}
      />
      <RaisinActor
        rig={rigs.compB}
        position={worldState.companions[1].position}
        rotation={worldState.companions[1].rotation}
        bubbles={worldState.companions[1].bubbles}
      />
      <RaisinActor
        rig={rigs.compC}
        position={worldState.companions[2].position}
        rotation={worldState.companions[2].rotation}
        bubbles={worldState.companions[2].bubbles}
      />

      {/* Crystal tumbler, clear carbonated soda, meniscus ripple, and free fizz columns */}
      <GlassAndLiquid
        t={t}
        splashIntensity={worldState.splashIntensity}
        splashCenter={worldState.splashCenter}
        freeBubbles={worldState.freeBubbles}
        splashDrops={worldState.splashDrops}
      />

      {/* Master Animated Shorts light post: planar oak table reflection + matched DOF + gentle highlight bloom */}
      {!auditDepth && (
        <LightPost
          fd={cam.fd}
          ap={cam.ap}
          floors={['tableFloor']}
          floorY={0}
          probe={[0, 1.7, 0]}
          pkey="raisinGlassProbeV2"
          expo={1.08}
          bloom={0.18}
          metal={0.28}
        />
      )}
    </>
  );
};
