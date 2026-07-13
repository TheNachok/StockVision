import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';

// -----------------------------------------------------------------------------
// Destello de viaje entre epocas. Blanco puro (#ffffff). Subida casi instantanea
// y bajada un poco mas lenta. Colocar como capa superior al momento del salto.
// -----------------------------------------------------------------------------
export const DestelloBlanco: React.FC<{
  desde: number; // frame local de inicio
  subida?: number; // frames en llegar a blanco pleno
  sostener?: number; // frames en blanco pleno
  bajada?: number; // frames en desvanecer
}> = ({desde, subida = 3, sostener = 2, bajada = 14}) => {
  const frame = useCurrentFrame();
  const f = frame - desde;

  const opacity = interpolate(
    f,
    [0, subida, subida + sostener, subida + sostener + bajada],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  if (opacity <= 0) return null;

  return (
    <AbsoluteFill
      style={{backgroundColor: COLORS.blanco, opacity, pointerEvents: 'none'}}
    />
  );
};
