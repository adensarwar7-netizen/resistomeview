import React from 'react';
import { SceneId } from '../game-engine/types';

interface SceneTransitionProps {
  scene: SceneId;
  reducedMotion: boolean;
  children: React.ReactNode;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  scene,
  reducedMotion,
  children,
}) => {
  const animClass = reducedMotion
    ? ''
    : scene === 'briefing'
    ? 'rq-trans-iris'
    : scene === 'laboratory' || scene === 'evidence_board'
    ? 'rq-trans-pan'
    : scene === 'microscope'
    ? 'rq-trans-zoom'
    : scene === 'verdict'
    ? 'rq-trans-curtain'
    : 'rq-trans-iris';

  return (
    <div key={scene} className={`flex flex-1 flex-col ${animClass}`}>
      {children}
    </div>
  );
};
