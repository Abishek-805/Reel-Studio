import React from 'react';
import {Composition, registerRoot, useCurrentFrame} from 'remotion';
import {Subject} from './Subject';

const Preview = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <Subject frame={frame} />
    </svg>
  );
};

registerRoot(() => (
  <Composition id="Study" component={Preview} width={1080} height={1920} fps={30} durationInFrames={180} />
));
