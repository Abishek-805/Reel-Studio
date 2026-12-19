import React, { useEffect, useState } from 'react';
import { continueRender, delayRender, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { Label, StudioMaster } from '../../components/StudioMaster';
import { camAt, clamp, FILM_CAM_KEYS, FPS, STORY_FRAMES } from './cues';
import { RaisinFilmScene } from './FilmScene';
import words from './words.json';

/**
 * Approved UnknownEnergy scientific callout label ("Carbon dioxide"):
 * Appears smoothly during macro crevice nucleation & growth (`f246..f364`),
 * positioned strictly inside mobile safe zone pointing directly at upper bubble cluster.
 */
const RaisinLabels: React.FC<{ frame: number }> = ({ frame }) => {
  if (frame < 245 || frame > 366) return null;
  const fadeIn = clamp((frame - 245) / 14, 0, 1);
  const fadeOut = clamp((366 - frame) / 14, 0, 1);
  const alpha = fadeIn * fadeOut;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: alpha }}>
      <Label text="Carbon dioxide" x={400} y={480} toX={545} toY={785} />
    </div>
  );
};

const RaisinFilmCore: React.FC<{ follow?: boolean }> = ({ follow = false }) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender('raisin-film-ready'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    continueRender(handle);
  }, [handle]);

  const activeFrame = Math.min(frame, STORY_FRAMES - 1);
  const cam0 = camAt(activeFrame / FPS, FILM_CAM_KEYS);

  return (
    <StudioMaster
      words={words}
      labels={<RaisinLabels frame={frame} />}
      platform={follow ? 'instagram' : 'youtube'}
      audio={{ mix: `raisins-v2/${follow ? 'Follow' : 'YouTube'}.wav` }}
      liftAt={STORY_FRAMES}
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
          <RaisinFilmScene frame={activeFrame} />
        </ThreeCanvas>
      )}
    </StudioMaster>
  );
};

export const RaisinV2YouTube: React.FC = () => <RaisinFilmCore follow={false} />;
export const RaisinV2Follow: React.FC = () => <RaisinFilmCore follow={true} />;
