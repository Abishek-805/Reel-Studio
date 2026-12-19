import {registerRoot, Composition} from 'remotion';
import {Reconstruction, BoyRigDeltaExam} from './Reconstruction';

const ExamRoot = () => (
  <>
    <Composition
      id="Reconstruction"
      component={Reconstruction}
      durationInFrames={134}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="BoyRigDeltaExam"
      component={BoyRigDeltaExam}
      durationInFrames={134}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);

registerRoot(ExamRoot);
