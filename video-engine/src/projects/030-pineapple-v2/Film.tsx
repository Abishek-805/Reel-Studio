import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { ThreeCanvas } from '@remotion/three';
import { continueRender, delayRender, interpolate, useCurrentFrame } from 'remotion';
import { Label, StudioMaster } from '../../components/StudioMaster';
import { camAt, clamp, FILM_CAM_KEYS, FPS, STORY_FRAMES, WORLD } from './cues';
import { PineappleFilmScene, stageAtTime } from './FilmScene';
import words from './words.json';

const projectToScreen = (pt: [number, number, number], camPose: ReturnType<typeof camAt>) => {
  const cam = new THREE.PerspectiveCamera(camPose.fov, 1080 / 1920, 0.1, 45);
  cam.position.set(...camPose.p);
  cam.lookAt(...camPose.l);
  cam.updateMatrixWorld(true);
  const v = new THREE.Vector3(...pt).project(cam);
  return {
    x: clamp((v.x * 0.5 + 0.5) * 1080, 90, 990),
    y: clamp((-v.y * 0.5 + 0.5) * 1920, 320, 1220),
  };
};

const fadeWindow = (frame: number, start: number, end: number): number => {
  if (frame < start || frame > end) return 0;
  return clamp((frame - start) / 10, 0, 1) * clamp((end - frame) / 10, 0, 1);
};

const PineappleLabels: React.FC<{ frame: number }> = ({ frame }) => {
  const safeFrame = Math.min(frame, STORY_FRAMES - 1);
  const t = safeFrame / FPS;
  const cam = camAt(t, FILM_CAM_KEYS);
  const stage = stageAtTime(t);

  // Shot 01 (f8..94) and Shot 06 Payoff (f614..704) keep twin Fresh/Canned identifiers clear,
  // leaving f726..743 100% label-free & caption-free for clean artwork thumbnail frames.
  const tabletopOpenAlpha = fadeWindow(safeFrame, 6, 94);
  const tabletopPayoffAlpha = fadeWindow(safeFrame, 614, 704);
  const twinAlpha = Math.max(tabletopOpenAlpha, tabletopPayoffAlpha);

  if (twinAlpha > 0.01 && (stage === 'opening' || stage === 'ending')) {
    const freshPt = projectToScreen(
      [WORLD.freshPlatePos[0] + 0.02, 0.04, WORLD.freshPlatePos[2]],
      cam
    );
    const cannedPt = projectToScreen(
      [WORLD.cannedPlatePos[0] + 0.04, 0.24, WORLD.cannedPlatePos[2]],
      cam
    );
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: twinAlpha }}>
        <Label text="Fresh" x={208} y={795} toX={Math.round(freshPt.x)} toY={Math.round(freshPt.y)} />
        <Label text="Canned" x={865} y={675} toX={Math.round(cannedPt.x)} toY={Math.round(cannedPt.y)} />
      </div>
    );
  }

  // Shot 02: Bromelain active enzyme callout (f174..222)
  const bromAlpha = fadeWindow(safeFrame, 174, 222);
  if (bromAlpha > 0.01 && stage === 'bromelain') {
    const cleftPt = projectToScreen([0.10, 0.14, 0.20], cam);
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: bromAlpha }}>
        <Label
          text="Bromelain"
          x={460}
          y={540}
          toX={Math.round(cleftPt.x)}
          toY={Math.round(cleftPt.y)}
        />
      </div>
    );
  }

  // Shot 03: Protein network trapping water (f300..374) — points straight to actual upper-right cross-link knot
  const netAlpha = fadeWindow(safeFrame, 300, 374);
  if (netAlpha > 0.01 && stage === 'network') {
    const knotPt = projectToScreen([0.41, 0.24, 0.10], cam);
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: netAlpha }}>
        <Label
          text="Protein network"
          x={520}
          y={490}
          toX={Math.round(knotPt.x)}
          toY={Math.round(knotPt.y)}
        />
      </div>
    );
  }

  // Shot 04: Short fragments cannot trap water (f452..508) — points cleanly onto broken pink peptide tip!
  const fragAlpha = fadeWindow(safeFrame, 452, 508);
  if (fragAlpha > 0.01 && stage === 'network') {
    const fragPt = projectToScreen([0.66, 0.14, 0.08], cam);
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: fragAlpha }}>
        <Label
          text="Short fragments"
          x={565}
          y={495}
          toX={Math.round(fragPt.x)}
          toY={Math.round(fragPt.y)}
        />
      </div>
    );
  }

  // Shot 05: Heat disables Bromelain (f556..598) — points onto top relaxed brown denatured lobe
  const deadAlpha = fadeWindow(safeFrame, 556, 598);
  if (deadAlpha > 0.01 && stage === 'canning') {
    const enzPt = projectToScreen([0.08, 0.50, 0.22], cam);
    return (
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: deadAlpha }}>
        <Label
          text="Inactive enzyme"
          x={530}
          y={420}
          toX={Math.round(enzPt.x)}
          toY={Math.round(enzPt.y)}
        />
      </div>
    );
  }

  return null;
};

/** Subtle translucent warm amber/cherry optical glow smoothing camera switches without blackouts. */
const OpticalBridgeWash: React.FC<{ frame: number }> = ({ frame }) => {
  const bridges = [
    { mid: 127, col: 'rgba(255, 204, 92, 0.34)' },
    { mid: 225, col: 'rgba(198, 22, 50, 0.34)' },
    { mid: 516, col: 'rgba(255, 198, 108, 0.34)' },
    { mid: 604, col: 'rgba(235, 148, 86, 0.32)' },
  ];
  for (const b of bridges) {
    if (Math.abs(frame - b.mid) <= 6) {
      const a = interpolate(frame, [b.mid - 6, b.mid, b.mid + 6], [0, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 44%, ${b.col}, transparent 82%)`,
            opacity: a,
            pointerEvents: 'none',
          }}
        />
      );
    }
  }
  return null;
};

const PineappleFilmCore: React.FC<{ follow?: boolean }> = ({ follow = false }) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender('pineapple-film-ready'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    continueRender(handle);
  }, [handle]);

  // Freeze/keep gentle ending living motion cleanly across Engagement frames 744..822
  const cam0 = camAt(Math.min(frame, STORY_FRAMES - 1) / FPS, FILM_CAM_KEYS);

  return (
    <StudioMaster
      words={words}
      labels={
        <>
          <OpticalBridgeWash frame={frame} />
          <PineappleLabels frame={frame} />
        </>
      }
      platform={follow ? 'instagram' : 'youtube'}
      audio={{ mix: `030-pineapple-v2/${follow ? 'Follow' : 'YouTube'}.wav` }}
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
          <PineappleFilmScene frame={frame} />
        </ThreeCanvas>
      )}
    </StudioMaster>
  );
};

export const PineappleV2YouTube: React.FC = () => <PineappleFilmCore follow={false} />;
export const PineappleV2Follow: React.FC = () => <PineappleFilmCore follow={true} />;
