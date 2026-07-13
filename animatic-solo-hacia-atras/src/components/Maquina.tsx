import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {COLORS, EASE_SUAVE} from '../theme';
import {Contador} from './Contador';

// -----------------------------------------------------------------------------
// La MAQUINA: plataforma con un anillo de bobinas girando y el CONTADOR del
// Ancla en el centro. Silueta plana, color solido, rim-light ambar o cian.
// -----------------------------------------------------------------------------

const NUM_BOBINAS = 10;

export const Maquina: React.FC<{
  // Vueltas por segundo del anillo (0 = quieto). Se acelera en el salto.
  velocidad?: number; // rev por 30 frames
  luz?: string; // color del rim-light / bobinas
  valorContador: number;
  colorContador?: string;
  scale?: number;
  // Enciende un "aura" cuando la maquina esta activa.
  encendida?: boolean;
}> = ({
  velocidad = 0.15,
  luz = COLORS.ambar,
  valorContador,
  colorContador = COLORS.ambar,
  scale = 1,
  encendida = true,
}) => {
  const frame = useCurrentFrame();
  const anguloBase = interpolate(frame, [0, 30], [0, 360 * velocidad], {
    // Rotacion lineal continua; el giro no lleva easing (movimiento mecanico).
    extrapolateRight: 'extend',
  });

  const R = 250; // radio del anillo

  const pulso = encendida
    ? interpolate(Math.sin(frame / 8), [-1, 1], [0.5, 1])
    : 0.25;

  return (
    <div
      style={{
        position: 'relative',
        width: 700,
        height: 700,
        transform: `scale(${scale})`,
      }}
    >
      {/* Aura de la maquina */}
      <div
        style={{
          position: 'absolute',
          inset: 60,
          borderRadius: '50%',
          background: luz,
          opacity: 0.06 * pulso * 3,
          filter: 'blur(60px)',
        }}
      />

      {/* Plataforma (elipse plana) */}
      <div
        style={{
          position: 'absolute',
          left: 90,
          bottom: 70,
          width: 520,
          height: 130,
          background: COLORS.silueta,
          borderRadius: '50%',
          border: `4px solid ${luz}`,
          opacity: 0.9,
          boxShadow: `0 0 40px ${luz}44`,
        }}
      />

      {/* Anillo de bobinas girando */}
      <div
        style={{
          position: 'absolute',
          left: 350,
          top: 300,
          width: 0,
          height: 0,
          transform: `rotate(${anguloBase}deg)`,
        }}
      >
        {new Array(NUM_BOBINAS).fill(0).map((_, i) => {
          const a = (i / NUM_BOBINAS) * Math.PI * 2;
          const x = Math.cos(a) * R;
          const y = Math.sin(a) * R * 0.42; // aplanado (perspectiva plana)
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 26,
                height: 60,
                marginLeft: -13,
                marginTop: -30,
                background: COLORS.silueta,
                borderRadius: 4,
                // Rim-light: solo el borde del lado de la fuente luminica.
                borderTop: `3px solid ${luz}`,
                borderRight: `3px solid ${luz}`,
                boxShadow: `0 0 12px ${luz}${encendida ? '99' : '22'}`,
                opacity: 0.95,
              }}
            />
          );
        })}
      </div>

      {/* Columna central / soporte */}
      <div
        style={{
          position: 'absolute',
          left: 320,
          top: 120,
          width: 60,
          height: 380,
          background: COLORS.silueta,
          borderLeft: `3px solid ${luz}`,
          borderRadius: 6,
        }}
      />

      {/* CONTADOR del Ancla en lo alto de la columna, por encima del anillo */}
      <div
        style={{
          position: 'absolute',
          left: 350,
          top: 55,
          transform: 'translateX(-50%) scale(0.62)',
          transformOrigin: 'top center',
        }}
      >
        <Contador valor={valorContador} color={colorContador} />
      </div>
    </div>
  );
};

// Nota de easing: para movimientos de camara sobre la maquina usar EASE_SUAVE
// desde la escena; el giro del anillo es deliberadamente lineal.
export {EASE_SUAVE};
