import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { AbsoluteFill, Audio, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { KineticCaptions } from '../../components/KineticCaptions';
import { Label, phrases, Wordmark } from '../../components/StudioMaster';
import { camAt, FPS, WORLD } from './cues';
import { OpeningDessertComparison } from './GelatinPhysics';
import { LightPost } from './external-vendor/lightkit';
import { KitchenWorld } from './world';
import type { Caption } from '@remotion/captions';

const OPENING_CAPTIONS: Caption[] = [
  { text: 'Both', startMs: 0, endMs: 260, timestampMs: null, confidence: null },
  { text: ' desserts', startMs: 260, endMs: 620, timestampMs: null, confidence: null },
  { text: ' contain', startMs: 620, endMs: 1220, timestampMs: null, confidence: null },
  { text: ' pineapple.', startMs: 1220, endMs: 1740, timestampMs: null, confidence: null },
  { text: ' So', startMs: 2600, endMs: 2720, timestampMs: null, confidence: null },
  { text: ' why', startMs: 2720, endMs: 3000, timestampMs: null, confidence: null },
  { text: ' does', startMs: 3000, endMs: 3180, timestampMs: null, confidence: null },
  { text: ' only', startMs: 3180, endMs: 3480, timestampMs: null, confidence: null },
  { text: ' one', startMs: 3480, endMs: 3820, timestampMs: null, confidence: null },
  { text: ' jiggle?', startMs: 3820, endMs: 4120, timestampMs: null, confidence: null },
];

const projectToScreen = (pt: [number, number, number], camPose: ReturnType<typeof camAt>) => {
  const cam = new THREE.PerspectiveCamera(camPose.fov, 1080 / 1920, 0.1, 45);
  cam.position.set(...camPose.p);
  cam.lookAt(...camPose.l);
  cam.updateMatrixWorld(true);
  const v = new THREE.Vector3(...pt).project(cam);
  return {
    x: (v.x * 0.5 + 0.5) * 1080,
    y: (-v.y * 0.5 + 0.5) * 1920,
  };
};

const ProofScene: React.FC<{ frame: number; auditDepth: boolean }> = ({ frame, auditDepth }) => {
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
      <fogExp2 attach="fog" args={[auditDepth ? '#d8e3e8' : '#09222d', auditDepth ? 0.14 : 0.04]} />
      <KitchenWorld camPos={cam.p} lookAt={cam.l} auditDepth={auditDepth} />
      <OpeningDessertComparison t={t} mode="opening" />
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

export const PineappleV2Proof: React.FC<{ auditDepth?: boolean }> = ({ auditDepth = false }) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender('pineapple-proof-ready'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    continueRender(handle);
  }, [handle]);

  const t = frame / FPS;
  const cam = camAt(t);

  const freshPt = projectToScreen(
    [WORLD.freshPlatePos[0] + 0.02, 0.04, WORLD.freshPlatePos[2]],
    cam
  );
  const cannedPt = projectToScreen(
    [WORLD.cannedPlatePos[0] + 0.04, 0.24, WORLD.cannedPlatePos[2]],
    cam
  );

  // Clean fade out right as camera begins pivoting into Cut Pineapple macro at t=3.90s
  const badgeOpacity = interpolate(frame, [0, 8, 110, 122], [0.92, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#081d27' }}>
      {!auditDepth && <Audio src={staticFile('030-pineapple-v2/auditions/opening-story-v2.wav')} />}
      {ready && (
        <ThreeCanvas
          width={1080}
          height={1920}
          dpr={1}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
          camera={{ fov: cam.fov, position: cam.p, near: 0.1, far: 45 }}
          shadows
        >
          <ProofScene frame={frame} auditDepth={auditDepth} />
        </ThreeCanvas>
      )}
      {!auditDepth && (
        <>
          <AbsoluteFill style={{ opacity: badgeOpacity, pointerEvents: 'none' }}>
            <Label
              text="Fresh"
              x={275}
              y={780}
              toX={Math.round(freshPt.x)}
              toY={Math.round(freshPt.y)}
            />
            <Label
              text="Canned"
              x={930}
              y={735}
              toX={Math.round(cannedPt.x)}
              toY={Math.round(cannedPt.y)}
            />
          </AbsoluteFill>
          <Wordmark />
          <KineticCaptions captions={phrases(OPENING_CAPTIONS)} bottom={495} highlightColor="#ffb52e" />
        </>
      )}
    </AbsoluteFill>
  );
};
