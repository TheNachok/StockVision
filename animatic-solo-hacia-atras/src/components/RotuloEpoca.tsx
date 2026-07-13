import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS, MONO} from '../theme';

// -----------------------------------------------------------------------------
// Rotulo de epoca: texto mono con letter-spacing amplio que aparece con el
// parpadeo de un tubo fluorescente al encenderse (opacity en steps, no rampa).
// -----------------------------------------------------------------------------

// Patron de encendido de tubo fluorescente (frame relativo -> opacity).
// Parpadea, se apaga, chispea y por fin queda fijo.
const PARPADEO: {f: number; o: number}[] = [
  {f: 0, o: 0},
  {f: 3, o: 0.9},
  {f: 5, o: 0},
  {f: 8, o: 0.7},
  {f: 10, o: 0.1},
  {f: 12, o: 1},
  {f: 15, o: 0.3},
  {f: 17, o: 1},
];

const opacidadStep = (fRel: number) => {
  if (fRel < 0) return 0;
  let o = 1;
  for (const p of PARPADEO) {
    if (fRel >= p.f) o = p.o;
    else break;
  }
  // Tras el ultimo keyframe queda encendido fijo.
  const ultimo = PARPADEO[PARPADEO.length - 1];
  if (fRel >= ultimo.f) o = 1;
  return o;
};

export const RotuloEpoca: React.FC<{
  texto: string;
  color?: string;
  desde?: number; // frame en que empieza a encenderse
  size?: number;
  top?: number | string;
  left?: number | string;
}> = ({
  texto,
  color = COLORS.ambar,
  desde = 0,
  size = 40,
  top = 90,
  left = 120,
}) => {
  const frame = useCurrentFrame();
  const op = opacidadStep(frame - desde);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        fontFamily: MONO,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: '0.42em',
        color,
        opacity: op,
        textShadow: `0 0 18px ${color}88`,
        // Barra fina bajo el rotulo, como un tubo de neon.
        borderBottom: `2px solid ${color}`,
        paddingBottom: 10,
      }}
    >
      {texto}
    </div>
  );
};
