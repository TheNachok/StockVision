import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';
import {TarjetaTitulo} from '../components/TarjetaTitulo';

// -----------------------------------------------------------------------------
// ESCENA 2 — TITULO (~8s / 240 frames).
// "SOLO HACIA ATRAS" serif con trazo de pincel rojo, sobre #05100f.
// -----------------------------------------------------------------------------
export const Escena2Titulo: React.FC = () => {
  const frame = useCurrentFrame();
  // Fundido de salida al final para engranar con la escena 3.
  const salida = interpolate(frame, [210, 240], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.fondoTitulo,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: salida,
      }}
    >
      <TarjetaTitulo
        titulo="SOLO HACIA ATRÁS"
        size={150}
        color={COLORS.ambarAlto}
        desde={10}
      />
    </AbsoluteFill>
  );
};
