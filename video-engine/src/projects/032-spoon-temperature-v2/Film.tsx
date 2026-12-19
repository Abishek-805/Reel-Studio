import React from 'react';
import type {Caption} from '@remotion/captions';
import {useCurrentFrame} from 'remotion';
import {StudioMaster} from '../../components/StudioMaster';
import {ColdAnswerFocusV2, FilmV2Defs, HeatRaceV2, HotReversalV2, OpeningEquilibriumV2} from './Scenes';
import words from './words.json';

export const SPOON_V2_TOTAL_FRAMES = 684;

export function SpoonV2Scene({frame}: {frame: number}) {
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{display: 'block'}}>
      <FilmV2Defs />
      {frame < 196 && <OpeningEquilibriumV2 frame={frame} />}
      {frame >= 196 && frame < 396 && <HeatRaceV2 frame={frame} />}
      {frame >= 396 && frame < 462 && <ColdAnswerFocusV2 frame={frame} />}
      {frame >= 462 && <HotReversalV2 frame={frame} />}
    </svg>
  );
}

const SpoonV2Core: React.FC<{follow: boolean}> = ({follow}) => {
  const frame = useCurrentFrame();
  return (
    <StudioMaster
      words={words as Caption[]}
      platform={follow ? 'instagram' : 'youtube'}
      audio={{mix: `spoon-temperature-v2/${follow ? 'follow' : 'master_audio'}.wav`}}
    >
      <SpoonV2Scene frame={frame} />
    </StudioMaster>
  );
};

export const SpoonV2YouTube: React.FC = () => <SpoonV2Core follow={false} />;
export const SpoonV2Follow: React.FC = () => <SpoonV2Core follow={true} />;
