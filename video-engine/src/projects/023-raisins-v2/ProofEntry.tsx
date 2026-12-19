import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { camAt, FPS } from './cues';
import { RaisinProofScene } from './Scene';

export const RaisinV2Proof: React.FC<{ auditDepth?: boolean }> = ({ auditDepth = false }) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender('raisin-proof-ready'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    continueRender(handle);
  }, [handle]);

  const cam0 = camAt(frame / FPS);

  return (
    <AbsoluteFill style={{ backgroundColor: '#081d27' }}>
      {ready && (
        <ThreeCanvas
          width={1080}
          height={1920}
          dpr={1}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
          camera={{ fov: cam0.fov, position: cam0.p, near: 0.1, far: 45 }}
          shadows
        >
          <RaisinProofScene frame={frame} auditDepth={auditDepth} />
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
};
