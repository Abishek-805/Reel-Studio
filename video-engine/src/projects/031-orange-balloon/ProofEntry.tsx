import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { KineticCaptions } from '../../components/KineticCaptions';
import { phrases, Wordmark } from '../../components/StudioMaster';
import { camAt, FPS, PROOF_CAM_KEYS } from './cues';
import {
  HalvedOrangeActor,
  LatexBalloonActor,
  OilDropletsActor,
  OrangePeelActor,
} from './CitrusBalloonAssets';
import { LightPost } from './external-vendor/lightkit';
import { TabletopWorld } from './world';
import words from './words.json';
import type { Caption } from '@remotion/captions';

const OPENING_CAPTIONS: Caption[] = (words as Caption[]).slice(0, 11);

const ProofScene: React.FC<{ frame: number; auditDepth: boolean }> = ({ frame, auditDepth }) => {
  const t = frame / FPS;
  const cam = camAt(t, PROOF_CAM_KEYS);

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
      <TabletopWorld camPos={cam.p} lookAt={cam.l} t={t} auditDepth={auditDepth} />
      <HalvedOrangeActor />
      <OrangePeelActor t={t} />
      <OilDropletsActor t={t} />
      <LatexBalloonActor t={t} />
      {!auditDepth && (
        <LightPost
          fd={cam.fd}
          ap={cam.ap}
          floors={['tableFloor']}
          floorY={0}
          expo={1.06}
          bloom={0.07}
          mirror={0.26}
          reflBlurBase={0.45}
        />
      )}
    </>
  );
};

export const OrangeBalloonV1Proof: React.FC<{ muted?: boolean; auditDepth?: boolean }> = ({
  muted = false,
  auditDepth = false,
}) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender('orange-balloon-proof-ready'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    continueRender(handle);
  }, [handle]);

  const cam0 = camAt(0, PROOF_CAM_KEYS);

  return (
    <AbsoluteFill style={{ backgroundColor: '#081d27' }}>
      {!muted && !auditDepth && (
        <Audio src={staticFile('031-orange-balloon/auditions/opening-proof.wav')} />
      )}
      {ready && (
        <ThreeCanvas
          width={1080}
          height={1920}
          dpr={1}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
          camera={{ fov: cam0.fov, position: cam0.p, near: 0.1, far: 45 }}
          shadows
        >
          <ProofScene frame={frame} auditDepth={auditDepth} />
        </ThreeCanvas>
      )}
      {!auditDepth && (
        <>
          <Wordmark />
          <KineticCaptions captions={phrases(OPENING_CAPTIONS)} bottom={495} highlightColor="#ffb52e" />
        </>
      )}
    </AbsoluteFill>
  );
};
