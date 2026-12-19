import React from 'react';
import type {Caption} from '@remotion/captions';
import {useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {
  FilmDefs,
  FingertipSensingCutaway,
  HeatRaceComparison,
  HotReversalPayoff,
  OpeningEquilibrium,
} from './Scenes';
import words from './words.json';

export const SPOON_TOTAL_FRAMES = 1203;

function SpoonFilmVisuals({frame}: {frame: number}) {
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{display: 'block'}}>
      <FilmDefs />
      {frame < 235 && <OpeningEquilibrium frame={frame} />}
      {frame >= 235 && frame < 461 && <FingertipSensingCutaway frame={frame} />}
      {frame >= 461 && frame < 918 && <HeatRaceComparison frame={frame} />}
      {frame >= 918 && <HotReversalPayoff frame={frame} />}
    </svg>
  );
}

const SpoonCore: React.FC<{follow: boolean}> = ({follow}) => {
  const frame = useCurrentFrame();
  return (
    <StudioMaster
      words={words as Caption[]}
      platform={follow ? 'instagram' : 'youtube'}
      audio={{mix: `spoon-temperature-v1/${follow ? 'follow' : 'master_audio'}.wav`}}
    >
      <SpoonFilmVisuals frame={frame} />
    </StudioMaster>
  );
};

export const SpoonTemperatureYouTube: React.FC = () => <SpoonCore follow={false} />;
export const SpoonTemperatureFollow: React.FC = () => <SpoonCore follow={true} />;
