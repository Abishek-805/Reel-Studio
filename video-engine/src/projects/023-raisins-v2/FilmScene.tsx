import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { camAt, FILM_CAM_KEYS, FPS } from './cues';
import { LightPost } from './external-vendor/lightkit';
import { GlassAndLiquid } from './GlassAndLiquid';
import { evaluateFilmWorld } from './physics';
import { createRaisinRig, RaisinActor } from './RaisinMesh';
import { TabletopWorld } from './world';

interface FilmSceneProps {
  frame: number;
  auditDepth?: boolean;
}

export const RaisinFilmScene: React.FC<FilmSceneProps> = ({ frame, auditDepth = false }) => {
  const t = frame / FPS;
  const cam = camAt(t, FILM_CAM_KEYS);

  const rigs = useMemo(
    () => ({
      hero: createRaisinRig(101, 1.0, 56),
      compA: createRaisinRig(203, 0.94, 42),
      compB: createRaisinRig(307, 0.88, 40),
      compC: createRaisinRig(462, 0.92, 40),
    }),
    []
  );

  const { camera } = useThree();
  camera.position.set(cam.p[0], cam.p[1], cam.p[2]);
  camera.lookAt(cam.l[0], cam.l[1], cam.l[2]);
  if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - cam.fov) > 0.001) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }

  const worldState = useMemo(
    () =>
      evaluateFilmWorld(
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

      <GlassAndLiquid
        t={t}
        splashIntensity={worldState.splashIntensity}
        splashCenter={worldState.splashCenter}
        freeBubbles={worldState.freeBubbles}
        wallBubbles={worldState.wallBubbles}
        splashDrops={worldState.splashDrops}
        popBursts={worldState.popBursts}
      />

      {!auditDepth && (
        <LightPost
          fd={cam.fd}
          ap={cam.ap}
          floors={['tableFloor']}
          floorY={0}
          probe={[0, 1.7, 0]}
          pkey="raisinFilmProbe"
          expo={1.08}
          bloom={0.18}
          metal={0.28}
        />
      )}
    </>
  );
};
