import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, EASE_SUAVE, SERIF} from '../theme';

// -----------------------------------------------------------------------------
// Tarjeta de titulo: titulo serif (italica) con un trazo de pincel rojo que se
// pinta debajo de izquierda a derecha.
// -----------------------------------------------------------------------------
export const TarjetaTitulo: React.FC<{
  titulo: string;
  size?: number;
  color?: string;
  desde?: number;
}> = ({titulo, size = 130, color = COLORS.ambarAlto, desde = 0}) => {
  const frame = useCurrentFrame();
  const f = frame - desde;

  const aparece = interpolate(f, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SUAVE,
  });
  const subeY = interpolate(f, [0, 24], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SUAVE,
  });

  // El pincel rojo se pinta despues de que entra el titulo.
  const pincel = interpolate(f, [22, 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SUAVE,
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        opacity: aparece,
        transform: `translateY(${subeY}px)`,
      }}
    >
      <div
        style={{
          fontFamily: SERIF,
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: size,
          color,
          letterSpacing: '0.02em',
          textShadow: `0 0 30px ${color}55`,
          whiteSpace: 'nowrap',
        }}
      >
        {titulo}
      </div>
      {/* Trazo de pincel rojo (SVG con textura irregular en los extremos). */}
      <svg
        width={Math.min(titulo.length * size * 0.42, 1400)}
        height={70}
        viewBox="0 0 1000 70"
        style={{overflow: 'visible'}}
      >
        <defs>
          <clipPath id="reveal-pincel">
            <rect x="0" y="0" width={1000 * pincel} height="70" />
          </clipPath>
        </defs>
        <path
          d="M 6 44
             C 120 30, 240 52, 360 40
             C 500 26, 640 54, 780 42
             C 860 35, 940 46, 992 40
             L 986 58
             C 900 64, 760 54, 620 62
             C 460 70, 320 52, 180 62
             C 100 66, 40 58, 10 60 Z"
          fill={COLORS.rojo}
          clipPath="url(#reveal-pincel)"
        />
      </svg>
    </div>
  );
};
