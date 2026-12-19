import React from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { camAt, FILM_CAM_KEYS, FPS } from './cues';
import { LightPost } from './external-vendor/lightkit';
import { OpeningDessertComparison } from './GelatinPhysics';
import { MolecularWorld } from './MolecularWorld';
import { KitchenWorld } from './world';

export type FilmVisualStage = 'opening' | 'bromelain' | 'network' | 'canning' | 'ending';

export const stageAtTime = (t: number): FilmVisualStage => {
  if (t < 4.235) return 'opening';
  if (t < 7.505) return 'bromelain';
  if (t < 17.205) return 'network';
  if (t < 20.125) return 'canning';
  return 'ending';
};

interface FilmSceneProps {
  frame: number;
  auditDepth?: boolean;
}

export const PineappleFilmScene: React.FC<FilmSceneProps> = ({ frame, auditDepth = false }) => {
  const t = frame / FPS;
  const cam = camAt(t, FILM_CAM_KEYS);
  const stage = stageAtTime(t);
  const isTabletop = stage === 'opening' || stage === 'ending';

  const { camera } = useThree();
  camera.position.set(cam.p[0], cam.p[1], cam.p[2]);
  camera.lookAt(cam.l[0], cam.l[1], cam.l[2]);
  if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - cam.fov) > 0.001) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }

  const bgColor = auditDepth
    ? '#d8e3e8'
    : stage === 'network'
      ? '#210710'
      : stage === 'bromelain'
        ? '#1d1507'
        : stage === 'canning'
          ? '#0f232c'
          : '#081d27';

  return (
    <>
      <color attach="background" args={[bgColor]} />
      <fogExp2 attach="fog" args={[bgColor, auditDepth ? 0.14 : isTabletop ? 0.04 : 0.055]} />

      {isTabletop ? (
        <>
          <KitchenWorld camPos={cam.p} lookAt={cam.l} auditDepth={auditDepth} />
          <OpeningDessertComparison
            t={stage === 'opening' ? t : t - 20.133}
            mode={stage === 'opening' ? 'opening' : 'ending'}
          />
        </>
      ) : (
        <MolecularWorld t={t} stage={stage} opacity={1} />
      )}

      {!auditDepth && (
        <LightPost
          fd={cam.fd}
          ap={cam.ap}
          floors={isTabletop ? ['tableFloor'] : []}
          floorY={0}
          expo={isTabletop ? 1.06 : 1.05}
          bloom={isTabletop ? 0.075 : 0.14}
        />
      )}
    </>
  );
};
