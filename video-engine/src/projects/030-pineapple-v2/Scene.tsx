import React from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { camAt, FPS } from './cues';
import { LightPost } from './external-vendor/lightkit';
import { OpeningDessertComparison } from './GelatinPhysics';
import { KitchenWorld } from './world';

interface SceneProps {
  frame: number;
  auditDepth?: boolean;
}

export const PineappleProofScene: React.FC<SceneProps> = ({ frame, auditDepth = false }) => {
  const t = frame / FPS;
  const cam = camAt(t);

  const { camera } = useThree();
  camera.position.set(cam.p[0], cam.p[1], cam.p[2]);
  camera.lookAt(cam.l[0], cam.l[1], cam.l[2]);
  if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - cam.fov) > 0.001) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }

  return (
    <>
      <color attach="background" args={[auditDepth ? '#d8e3e8' : '#081d27']} />
      <fogExp2 attach="fog" args={[auditDepth ? '#d8e3e8' : '#09222d', auditDepth ? 0.14 : 0.040]} />

      <KitchenWorld camPos={cam.p} lookAt={cam.l} auditDepth={auditDepth} />

      <OpeningDessertComparison t={t} />

      {!auditDepth && (
        <LightPost
          fd={cam.fd}
          ap={cam.ap}
          floors={['tableFloor']}
          floorY={0}
          expo={1.06}
          bloom={0.075}
        />
      )}
    </>
  );
};
