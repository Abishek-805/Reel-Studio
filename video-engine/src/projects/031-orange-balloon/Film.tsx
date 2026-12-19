import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { continueRender, delayRender, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { Label, StudioMaster } from '../../components/StudioMaster';
import {
  camAtFilm,
  clamp,
  FPS,
  IMPACT_WORLD,
  shotAt,
  SHOTS,
  STORY_FRAMES,
} from './cues';
import {
  HalvedOrangeActor,
  LatexBalloonActor,
  OilDropletsActor,
  OrangePeelActor,
} from './CitrusBalloonAssets';
import { LightPost } from './external-vendor/lightkit';
import { Shot02MacroOilGlands, Shot03and04MacroBalloon } from './Shots02to05';
import { TabletopWorld } from './world';
import words from './words.json';
import type { Caption } from '@remotion/captions';

/**
 * Approved UnknownEnergy scientific callout label ("Limonene"):
 * Enters cleanly right as Aiden says "limonene" (f332..442) over Shot 03 macro droplet contact,
 * projecting its leader endpoint directly onto the projected screen position of `IMPACT_WORLD`.
 */
const OrangeLabels: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 330 || frame > 442) return null;
  const t = frame / FPS;
  const camPose = camAtFilm(t);
  const cam = new THREE.PerspectiveCamera(camPose.fov, 1080 / 1920, 0.1, 45);
  cam.position.set(...camPose.p);
  cam.lookAt(...camPose.l);
  cam.updateMatrixWorld(true);
  const v = new THREE.Vector3(...IMPACT_WORLD).project(cam);
  const toX = Math.round(clamp((v.x * 0.5 + 0.5) * 1080, 120, 880));
  const toY = Math.round(clamp((-v.y * 0.5 + 0.5) * 1920, 420, 1180));

  const fadeIn = clamp((frame - 330) / 14, 0, 1);
  const fadeOut = clamp((442 - frame) / 14, 0, 1);
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: fadeIn * fadeOut }}>
      <Label text="Limonene" x={325} y={445} toX={toX} toY={toY} />
    </div>
  );
};

const FullOrangeScene: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / FPS;
  const cam = camAtFilm(t);
  const shot = shotAt(t);

  const { camera } = useThree();
  camera.position.set(cam.p[0], cam.p[1], cam.p[2]);
  camera.lookAt(cam.l[0], cam.l[1], cam.l[2]);
  if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - cam.fov) > 0.001) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }

  // Shot-consistent balloon timeline (`Shot 02` flashback sees intact unpopped balloon; `Shot 05` retains gentle residual breeze motion)
  const balloonT = shot === 1 ? t : shot === 2 ? 1.0 : 4.2 + (t - SHOTS.s4End) * 0.45;
  const worldT = shot === 5 ? 4.2 + (t - SHOTS.s4End) * 0.45 : shot === 1 ? t : 0;

  return (
    <>
      <color attach="background" args={['#081d27']} />
      <fogExp2 attach="fog" args={['#09222d', 0.04]} />
      <TabletopWorld camPos={cam.p} lookAt={cam.l} t={worldT} />

      {/* Grounded kitchen props visible across wide tabletop shots & Shot 02 macro */}
      {(shot === 1 || shot === 2 || shot === 5) && (
        <>
          <HalvedOrangeActor />
          <OrangePeelActor t={shot === 5 ? t : t} />
        </>
      )}

      {shot === 1 && <OilDropletsActor t={t} />}
      {(shot === 1 || shot === 2 || shot === 5) && <LatexBalloonActor t={balloonT} />}

      {/* Dedicated Shot 02 pore beads & Shot 03/04 backlit balloon macro actors */}
      {shot === 2 && <Shot02MacroOilGlands t={t} />}
      {(shot === 3 || shot === 4) && <Shot03and04MacroBalloon t={t} />}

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
    </>
  );
};

const OrangeBalloonCore: React.FC<{ follow: boolean }> = ({ follow }) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender('orange-balloon-film-ready'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    continueRender(handle);
  }, [handle]);

  // Subtle calm sunlit shimmer across 78-frame Engagement hold (`no abrupt freeze`)
  const activeFrame = Math.min(frame, STORY_FRAMES - 1) + Math.max(0, frame - STORY_FRAMES) * 0.25;
  const cam0 = camAtFilm(0);

  return (
    <StudioMaster
      words={words as Caption[]}
      labels={<OrangeLabels frame={frame} />}
      platform={follow ? 'instagram' : 'youtube'}
      audio={{ mix: `031-orange-balloon/${follow ? 'Follow' : 'YouTube'}.wav` }}
    >
      {ready && (
        <ThreeCanvas
          width={1080}
          height={1920}
          dpr={1}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
          camera={{ fov: cam0.fov, position: cam0.p, near: 0.1, far: 45 }}
          shadows
        >
          <FullOrangeScene frame={activeFrame} />
        </ThreeCanvas>
      )}
    </StudioMaster>
  );
};

export const OrangeBalloonV1YouTube: React.FC = () => <OrangeBalloonCore follow={false} />;
export const OrangeBalloonV1Follow: React.FC = () => <OrangeBalloonCore follow={true} />;
