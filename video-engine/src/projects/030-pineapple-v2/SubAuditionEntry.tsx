import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { Engagement } from '../../components/Engagement';
import { KineticCaptions } from '../../components/KineticCaptions';
import { phrases, Wordmark } from '../../components/StudioMaster';
import { camAt, ENDING_CAM_KEYS, FPS } from './cues';
import { LightPost } from './external-vendor/lightkit';
import { OpeningDessertComparison } from './GelatinPhysics';
import { KitchenWorld } from './world';
import type { Caption } from '@remotion/captions';

const ENDING_CAPTIONS: Caption[] = [
  { text: 'And', startMs: 140, endMs: 340, timestampMs: null, confidence: null },
  { text: " that's", startMs: 340, endMs: 660, timestampMs: null, confidence: null },
  { text: ' why', startMs: 660, endMs: 840, timestampMs: null, confidence: null },
  { text: ' canned', startMs: 840, endMs: 1180, timestampMs: null, confidence: null },
  { text: ' pineapple', startMs: 1180, endMs: 1640, timestampMs: null, confidence: null },
  { text: ' gives', startMs: 1640, endMs: 1940, timestampMs: null, confidence: null },
  { text: ' you', startMs: 1940, endMs: 2120, timestampMs: null, confidence: null },
  { text: ' a', startMs: 2120, endMs: 2300, timestampMs: null, confidence: null },
  { text: ' wobbly', startMs: 2300, endMs: 2700, timestampMs: null, confidence: null },
  { text: ' dessert', startMs: 2700, endMs: 3080, timestampMs: null, confidence: null },
  { text: ' instead', startMs: 3080, endMs: 3680, timestampMs: null, confidence: null },
  { text: ' of', startMs: 3680, endMs: 3840, timestampMs: null, confidence: null },
  { text: ' a', startMs: 3840, endMs: 3940, timestampMs: null, confidence: null },
  { text: ' puddle!', startMs: 3940, endMs: 4180, timestampMs: null, confidence: null },
];

const EndingScene: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / FPS;
  const cam = camAt(t, ENDING_CAM_KEYS);

  const { camera } = useThree();
  camera.position.set(cam.p[0], cam.p[1], cam.p[2]);
  camera.lookAt(cam.l[0], cam.l[1], cam.l[2]);
  if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - cam.fov) > 0.001) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }

  return (
    <>
      <color attach="background" args={['#081d27']} />
      <fogExp2 attach="fog" args={['#09222d', 0.04]} />
      <KitchenWorld camPos={cam.p} lookAt={cam.l} />
      <OpeningDessertComparison t={t} mode="ending" />
      <LightPost fd={cam.fd} ap={cam.ap} floors={['tableFloor']} floorY={0} expo={1.06} bloom={0.075} />
    </>
  );
};

/**
 * Revised ending preview: shows Beat 6 "wobbly dessert instead of a puddle!" (f0..132)
 * flowing smoothly into the untouched approved 78-frame studio subscribe card + audio (f132..210)
 * over subtle live tabletop wobble & ambient motion.
 */
export const PineappleV2EndingPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender('pineapple-ending-preview-ready'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    continueRender(handle);
  }, [handle]);

  const cam0 = camAt(0, ENDING_CAM_KEYS);
  const engageStart = 132;

  return (
    <AbsoluteFill style={{ backgroundColor: '#081d27' }}>
      <Audio src={staticFile('030-pineapple-v2/auditions/ending-story-v2.wav')} />
      {ready && (
        <ThreeCanvas
          width={1080}
          height={1920}
          dpr={1}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
          camera={{ fov: cam0.fov, position: cam0.p, near: 0.1, far: 45 }}
          shadows
        >
          <EndingScene frame={frame} />
        </ThreeCanvas>
      )}
      <Wordmark />
      {frame < engageStart && (
        <KineticCaptions captions={phrases(ENDING_CAPTIONS)} bottom={495} highlightColor="#ffb52e" />
      )}
      <Engagement start={engageStart} follow={false} />
    </AbsoluteFill>
  );
};
