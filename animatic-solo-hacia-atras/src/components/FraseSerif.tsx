import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, EASE_SUAVE, SERIF} from '../theme';

// -----------------------------------------------------------------------------
// Frase en serif italica sobre negro. SOLO para frases de Elena y el cierre.
// Entra con un fundido suave; opcionalmente varias lineas.
// -----------------------------------------------------------------------------
export const FraseSerif: React.FC<{
  lineas: string[];
  desde?: number;
  duracion?: number; // frames que dura visible (fundido de entrada y salida)
  size?: number;
  color?: string;
}> = ({
  lineas,
  desde = 0,
  duracion = 90,
  size = 72,
  color = COLORS.ambarAlto,
}) => {
  const frame = useCurrentFrame();
  const f = frame - desde;

  const opacity = interpolate(
    f,
    [0, 18, duracion - 18, duracion],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_SUAVE}
  );

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        alignItems: 'center',
        textAlign: 'center',
        opacity,
        fontFamily: SERIF,
        fontStyle: 'italic',
        fontWeight: 400,
        fontSize: size,
        color,
        letterSpacing: '0.01em',
        textShadow: `0 0 26px ${color}44`,
      }}
    >
      {lineas.map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
  );
};
