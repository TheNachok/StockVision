import React from 'react';
import {Composition} from 'remotion';
import {FPS, HEIGHT, WIDTH} from './theme';
import {Episodio1, EPISODIO1_DURACION} from './Episodio1';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Episodio1"
      component={Episodio1}
      durationInFrames={EPISODIO1_DURACION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
