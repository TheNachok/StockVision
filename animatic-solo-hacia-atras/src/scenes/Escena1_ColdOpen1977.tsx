import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  // Audio, // <- descomentar cuando existan los archivos de voz
} from 'remotion';
import {COLORS, EASE_SUAVE, MONO} from '../theme';
import {Maquina} from '../components/Maquina';
import {Silueta} from '../components/Silueta';
import {RotuloEpoca} from '../components/RotuloEpoca';
import {DestelloBlanco} from '../components/DestelloBlanco';
import {FraseSerif} from '../components/FraseSerif';

// -----------------------------------------------------------------------------
// ESCENA 1 — COLD OPEN 1977 (~45s / 1350 frames). Paleta AMBAR.
// Rotulo "AGOSTO 1977 · SUBSUELO" -> Elena frente a la maquina -> serif "Lo que
// se lleva puesto." -> contador 1977->1962 hacia atras -> destello -> lab VACIO
// con circulo limpio y Rivas inmovil -> mono "Sellen el nivel."
// -----------------------------------------------------------------------------

const FLASH = 760; // frame del destello de viaje

export const Escena1ColdOpen1977: React.FC = () => {
  const frame = useCurrentFrame();

  // Contador girando HACIA ATRAS 1977 -> 1962.
  const valorContador = interpolate(frame, [160, 700], [1977, 1962], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SUAVE,
  });

  const antesDelSalto = frame < FLASH + 6;

  // Rim-light de Elena parpadea sutil con la maquina.
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      {/* AUDIO (placeholder) — Elena, VO_01 "Lo que se lleva puesto."
          entra en el segundo 11.0 de ESTA escena (global ~0:11).
          <Audio src={staticFile('vo_01.mp3')} startFrom={0} /> dentro de
          <Sequence from={330}> */}

      {/* Muro del laboratorio (subsuelo) con luz ambar baja */}
      <AbsoluteFill>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: COLORS.fondoVerde,
          }}
        />
        {/* Franja de muro superior */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 220,
            backgroundColor: COLORS.muroOscuro,
            borderBottom: `3px solid ${COLORS.muro}`,
          }}
        />
        {/* Piso */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 300,
            backgroundColor: COLORS.negro,
            borderTop: `2px solid ${COLORS.muro}`,
          }}
        />
      </AbsoluteFill>

      <RotuloEpoca
        texto="AGOSTO 1977 · SUBSUELO"
        desde={12}
        color={COLORS.ambar}
      />

      {antesDelSalto ? (
        <>
          {/* La maquina, centro-derecha */}
          <div
            style={{
              position: 'absolute',
              left: 980,
              top: 300,
            }}
          >
            <Maquina
              velocidad={0.12}
              luz={COLORS.ambar}
              valorContador={valorContador}
              colorContador={COLORS.ambar}
              encendida
              scale={0.95}
            />
          </div>

          {/* Elena, silueta a la izquierda, con brazo extendido hacia la maquina */}
          <div style={{position: 'absolute', left: 520, bottom: 210}}>
            <Silueta
              pose="brazo-extendido"
              scale={1.15}
              luz={COLORS.ambar}
              ladoLuz="der"
              rimLight
            />
          </div>
        </>
      ) : (
        <>
          {/* Tras el salto: laboratorio VACIO. Circulo limpio en el piso donde
              estaba la maquina. */}
          <div
            style={{
              position: 'absolute',
              left: 1120,
              top: 690,
              width: 420,
              height: 150,
              borderRadius: '50%',
              border: `3px dashed ${COLORS.muro}`,
              background: `${COLORS.fondoVerde}`,
              opacity: interpolate(frame, [FLASH + 8, FLASH + 30], [0, 0.8], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          />
          {/* Rivas, inmovil, mirando el circulo vacio */}
          <div style={{position: 'absolute', left: 560, bottom: 210}}>
            <Silueta
              pose="de-pie"
              scale={1.15}
              luz={COLORS.ambar}
              ladoLuz="der"
              rimLight
              opacity={interpolate(frame, [FLASH + 10, FLASH + 34], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
            />
          </div>
          {/* Texto mono pequeno */}
          <div
            style={{
              position: 'absolute',
              left: 1090,
              top: 880,
              fontFamily: MONO,
              fontSize: 30,
              letterSpacing: '0.24em',
              color: COLORS.ambar,
              opacity: interpolate(frame, [FLASH + 60, FLASH + 80], [0, 0.85], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            Sellen el nivel.
          </div>
        </>
      )}

      {/* Corte a negro con la frase serif de Elena. */}
      <Sequence from={330} durationInFrames={150} layout="none">
        <AbsoluteFill
          style={{
            backgroundColor: COLORS.negro,
            justifyContent: 'center',
            alignItems: 'center',
            opacity: 1,
          }}
        >
          <FadeNegro>
            <FraseSerif
              lineas={['Lo que se lleva puesto.']}
              desde={0}
              duracion={150}
              size={82}
              color={COLORS.ambarAlto}
            />
          </FadeNegro>
        </AbsoluteFill>
      </Sequence>

      {/* Destello blanco de viaje */}
      <DestelloBlanco desde={FLASH} subida={3} sostener={2} bajada={16} />
    </AbsoluteFill>
  );
};

// Envuelve el corte a negro para que el propio fondo negro tambien haga fundido.
const FadeNegro: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 16, 132, 150], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.negro,
        opacity: op,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
