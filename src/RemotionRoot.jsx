import {Composition, registerRoot} from 'remotion';
import {MyVideo} from './MyVideo.jsx';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="NewsVideo"
        component={MyVideo}
        durationInFrames={900} // 30 seconds @30fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(RemotionRoot);