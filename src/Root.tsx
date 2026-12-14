import { Composition } from 'remotion';
import { MyComposition } from './Composition';
import sceneData from '../public/scenes.json';

export const RemotionRoot: React.FC = () => {
  const totalSeconds = sceneData.scenes.reduce((acc, s) => acc + s.durationInSeconds, 0);
  return (
    <Composition
      id="YouTubeVideo"
      component={MyComposition}
      durationInFrames={totalSeconds * sceneData.fps}
      fps={sceneData.fps}
      width={1920}
      height={1080}
    />
  );
};