import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS, MONO} from '../theme';

// -----------------------------------------------------------------------------
// Bitacora: lista de destinos que se "tipea" linea por linea (typewriter por
// frames). La ultima linea queda incompleta con un cursor parpadeando.
// -----------------------------------------------------------------------------

export const Bitacora: React.FC<{
  lineas: string[]; // lineas completas
  lineaIncompleta?: string; // ultima linea que queda a medias
  desde?: number; // frame local de inicio
  charsPorFrame?: number; // velocidad de tipeo
  pausaEntreLineas?: number; // frames de pausa entre lineas
  color?: string;
  size?: number;
}> = ({
  lineas,
  lineaIncompleta = '',
  desde = 0,
  charsPorFrame = 0.6,
  pausaEntreLineas = 10,
  color = COLORS.cian,
  size = 44,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - desde);

  // Cuantos caracteres se han "tipeado" en total (contando pausas por linea).
  let charsDisponibles = Math.floor(f * charsPorFrame);

  const todas = [...lineas, lineaIncompleta];
  const render: {texto: string; cursor: boolean}[] = [];
  let lineaActiva = -1;

  for (let i = 0; i < todas.length; i++) {
    const completa = todas[i];
    if (charsDisponibles <= 0 && i > 0) {
      // Aun no llegamos a esta linea.
      break;
    }
    const n = Math.min(completa.length, Math.max(0, charsDisponibles));
    render.push({texto: completa.slice(0, n), cursor: false});
    lineaActiva = i;
    charsDisponibles -= completa.length;
    // Costo de la pausa entre lineas (en "caracteres" equivalentes).
    charsDisponibles -= pausaEntreLineas * charsPorFrame;
    if (charsDisponibles <= 0) break;
  }

  // El cursor parpadea sobre la ultima linea visible.
  const cursorVisible = Math.floor(f / 8) % 2 === 0;

  return (
    <div
      style={{
        fontFamily: MONO,
        fontWeight: 400,
        fontSize: size,
        color,
        lineHeight: 1.7,
        letterSpacing: '0.08em',
        textShadow: `0 0 12px ${color}55`,
      }}
    >
      {render.map((l, i) => {
        const esUltima = i === lineaActiva;
        return (
          <div key={i}>
            {l.texto}
            {esUltima && cursorVisible ? (
              <span style={{color, opacity: 0.9}}>_</span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
