import {Composition, registerRoot} from 'remotion';
import {CinematicOpening} from './projects/003-pistol-shrimp-plasma-bubble/CinematicOpening';

// Separate entry point: production registrations and defaults are unchanged.
const ExperimentalRoot = () => <Composition id="PistolShrimpCinematicOpening" component={CinematicOpening} width={1080} height={1920} fps={30} durationInFrames={402}/>;
registerRoot(ExperimentalRoot);
