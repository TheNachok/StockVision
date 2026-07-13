import React from 'react';
import {COLORS} from '../theme';

// -----------------------------------------------------------------------------
// Silueta plana parametrizable. Personaje = silueta negra (#03080a) con rim-light
// del lado de la fuente luminica. 5 poses.
// -----------------------------------------------------------------------------

export type Pose =
  | 'de-pie'
  | 'caminando'
  | 'corriendo'
  | 'agachado'
  | 'brazo-extendido';

type Punto = [number, number];
type PoseData = {
  cabeza: {cx: number; cy: number; r: number};
  segmentos: Punto[][]; // cadenas de puntos (torso, brazos, piernas)
};

// Espacio de coordenadas: viewBox 0 0 200 400.
const POSES: Record<Pose, PoseData> = {
  'de-pie': {
    cabeza: {cx: 100, cy: 55, r: 30},
    segmentos: [
      [[100, 90], [100, 225]], // torso
      [[100, 100], [78, 160], [74, 215]], // brazo izq
      [[100, 100], [122, 160], [126, 215]], // brazo der
      [[100, 225], [88, 300], [86, 375]], // pierna izq
      [[100, 225], [112, 300], [114, 375]], // pierna der
    ],
  },
  caminando: {
    cabeza: {cx: 100, cy: 55, r: 30},
    segmentos: [
      [[100, 90], [100, 225]],
      [[100, 100], [80, 150], [70, 200]],
      [[100, 100], [120, 150], [132, 190]],
      [[100, 225], [70, 290], [55, 360]],
      [[100, 225], [125, 285], [140, 355]],
    ],
  },
  corriendo: {
    cabeza: {cx: 118, cy: 60, r: 30},
    segmentos: [
      [[108, 95], [90, 220]], // torso inclinado hacia adelante
      [[104, 102], [80, 138], [58, 150]], // brazo atras
      [[104, 102], [132, 150], [152, 178]], // brazo adelante
      [[90, 220], [55, 268], [40, 320]], // pierna atras
      [[90, 220], [130, 268], [166, 300]], // pierna adelante
    ],
  },
  agachado: {
    cabeza: {cx: 100, cy: 150, r: 30},
    segmentos: [
      [[100, 182], [100, 255]],
      [[100, 190], [80, 230], [70, 268]],
      [[100, 190], [120, 230], [130, 268]],
      [[100, 255], [72, 318], [100, 360]],
      [[100, 255], [128, 318], [100, 360]],
    ],
  },
  'brazo-extendido': {
    cabeza: {cx: 100, cy: 55, r: 30},
    segmentos: [
      [[100, 90], [100, 225]],
      [[100, 100], [82, 160], [80, 215]], // brazo abajo
      [[100, 100], [140, 108], [182, 114]], // brazo extendido a un lado
      [[100, 225], [88, 300], [86, 375]],
      [[100, 225], [112, 300], [114, 375]],
    ],
  },
};

const puntosToPath = (pts: Punto[]) =>
  pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');

export const Silueta: React.FC<{
  pose?: Pose;
  scale?: number;
  flip?: boolean;
  rimLight?: boolean;
  luz?: string; // color del rim-light (ambar en pasado, cian en presente)
  // Lado desde donde llega la luz (define el borde iluminado).
  ladoLuz?: 'izq' | 'der';
  // Accesorio opcional dibujado sobre la silueta.
  mochila?: boolean;
  brazosCruzados?: boolean;
  opacity?: number;
}> = ({
  pose = 'de-pie',
  scale = 1,
  flip = false,
  rimLight = true,
  luz = COLORS.ambar,
  ladoLuz = 'der',
  mochila = false,
  brazosCruzados = false,
  opacity = 1,
}) => {
  const data = POSES[pose];
  const grosorTorso = 34;
  const grosorMiembro = 22;

  // Desplazamiento del rim-light hacia el lado de la fuente.
  const dx = (ladoLuz === 'der' ? 1 : -1) * 4;
  const dy = -4;

  const cuerpo = (color: string, ox = 0, oy = 0) => (
    <g transform={`translate(${ox} ${oy})`} fill="none" stroke={color}>
      <circle
        cx={data.cabeza.cx}
        cy={data.cabeza.cy}
        r={data.cabeza.r}
        fill={color}
        stroke="none"
      />
      {data.segmentos.map((seg, i) => (
        <path
          key={i}
          d={puntosToPath(seg)}
          strokeWidth={i === 0 ? grosorTorso : grosorMiembro}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </g>
  );

  return (
    <div
      style={{
        display: 'inline-block',
        transform: `scale(${scale}) scaleX(${flip ? -1 : 1})`,
        transformOrigin: 'bottom center',
        opacity,
      }}
    >
      <svg width={200} height={400} viewBox="0 0 200 400">
        {/* Rim-light: copia desplazada del cuerpo, detras, color de la luz. */}
        {rimLight && cuerpo(luz, dx, dy)}
        {/* Cuerpo solido en negro silueta. */}
        {cuerpo(COLORS.silueta)}
        {/* Mochila (Benja) */}
        {mochila && (
          <rect
            x={118}
            y={110}
            width={34}
            height={64}
            rx={8}
            fill={COLORS.silueta}
            stroke={rimLight ? luz : 'none'}
            strokeWidth={3}
          />
        )}
        {/* Brazos cruzados (Javiera): barra horizontal sobre el torso. */}
        {brazosCruzados && (
          <path
            d="M 66 150 L 134 172"
            stroke={COLORS.silueta}
            strokeWidth={24}
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
};
