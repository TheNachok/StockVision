import React from 'react';
import {COLORS, MONO} from '../theme';

// -----------------------------------------------------------------------------
// Contador mecanico de 4 digitos estilo ODOMETRO. Es el "Ancla".
// - `valor` puede ser fraccionario: cada rueda rueda de forma continua, con la
//   rueda de las unidades girando 10x mas rapido que la de las decenas, etc.
//   (comportamiento real de un odometro).
// - Para el golpe seco ("clavandose") la escena interpola `valor` SIN easing en
//   2-3 frames; aqui no se suaviza nada.
// -----------------------------------------------------------------------------

const DIGIT_H = 120; // alto de cada digito en px
const DIGIT_W = 92;

const Rueda: React.FC<{pos: number; color: string}> = ({pos, color}) => {
  // pos continua en [0,10). Renderizamos 0..9 y un 0 extra arriba para el wrap.
  const p = ((pos % 10) + 10) % 10;
  const digitos = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  return (
    <div
      style={{
        width: DIGIT_W,
        height: DIGIT_H,
        overflow: 'hidden',
        position: 'relative',
        background: COLORS.negro,
        border: `2px solid ${COLORS.muro}`,
        borderRadius: 6,
        // Sombreado mecanico (bordes superior/inferior mas oscuros).
        boxShadow: `inset 0 18px 26px -12px ${COLORS.negro}, inset 0 -18px 26px -12px ${COLORS.negro}`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          transform: `translateY(${-p * DIGIT_H}px)`,
        }}
      >
        {digitos.map((d, i) => (
          <div
            key={i}
            style={{
              height: DIGIT_H,
              lineHeight: `${DIGIT_H}px`,
              textAlign: 'center',
              fontFamily: MONO,
              fontWeight: 700,
              fontSize: 84,
              color,
              textShadow: `0 0 14px ${color}55`,
            }}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
};

// Posicion de la rueda de un lugar decimal, como odometro MECANICO real:
// la rueda queda fija en su digito y solo rueda (fraccion `roll`) durante la
// ultima unidad del ciclo de las ruedas inferiores. Continuo modulo 10, por lo
// que funciona igual girando hacia adelante o HACIA ATRAS.
const posRueda = (valor: number, lugar: number): number => {
  const P = Math.pow(10, lugar);
  const entero = Math.floor(valor / P) % 10;
  const resto = valor % P; // [0, P)
  const roll = Math.max(0, resto - (P - 1)); // [0, 1] solo al final del ciclo
  return entero + roll;
};

export const Contador: React.FC<{
  valor: number; // ej 1977 (puede ser fraccionario durante el giro)
  color?: string;
  scale?: number;
}> = ({valor, color = COLORS.ambar, scale = 1}) => {
  const lugares = [3, 2, 1, 0]; // miles, centenas, decenas, unidades
  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        padding: 14,
        background: COLORS.muroOscuro,
        border: `3px solid ${COLORS.muro}`,
        borderRadius: 12,
        transform: `scale(${scale})`,
      }}
    >
      {lugares.map((lugar) => (
        <Rueda key={lugar} pos={posRueda(valor, lugar)} color={color} />
      ))}
    </div>
  );
};
