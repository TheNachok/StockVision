import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
} from 'remotion';
import {COLORS, MONO} from '../theme';
import {Maquina} from '../components/Maquina';
import {Silueta} from '../components/Silueta';
import {DestelloBlanco} from '../components/DestelloBlanco';
import {Bitacora} from '../components/Bitacora';
import {FraseSerif} from '../components/FraseSerif';

// -----------------------------------------------------------------------------
// ESCENA 6 — REGRESO Y GANCHO (~40s / 1200 frames).
// Destello -> contador clavandose en 2026 (cian) -> Benja mira la bolsa en su
// mano -> Bitacora que se tipea con los destinos -> corte final: luz de telefono
// en la oscuridad, mono "MOVIMIENTO — SITIO 04", silueta enmarcada (foto de
// Aguirre) -> fundido a negro con el cierre en serif.
// -----------------------------------------------------------------------------

// --- Parte A: regreso al presente, Benja y la bolsa ---
const Regreso: React.FC = () => {
  const frame = useCurrentFrame();
  const SNAP = 14;
  const valor = interpolate(frame, [SNAP - 2, SNAP], [2019, 2026], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const clavado = frame >= SNAP;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      <AbsoluteFill style={{backgroundColor: COLORS.fondoVerde}} />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 320,
          backgroundColor: COLORS.negro,
          borderTop: `2px solid ${COLORS.muro}`,
        }}
      />

      {/* La maquina de vuelta en el presente, contador clavado 2026 cian. */}
      <div style={{position: 'absolute', left: 980, top: 240}}>
        <Maquina
          velocidad={0.05}
          luz={COLORS.cian}
          valorContador={clavado ? 2026 : valor}
          colorContador={clavado ? COLORS.cian : COLORS.ambar}
          encendida={false}
          scale={0.9}
        />
      </div>

      {/* Benja mira la bolsa en su mano (brazo extendido, mirando su palma). */}
      <div style={{position: 'absolute', left: 520, bottom: 210}}>
        <Silueta
          pose="brazo-extendido"
          scale={1.25}
          luz={COLORS.cian}
          ladoLuz="der"
          mochila
        />
      </div>
      {/* La bolsa de pan, sobre la mano extendida. */}
      <div
        style={{
          position: 'absolute',
          left: 720,
          bottom: 470,
          width: 40,
          height: 30,
          backgroundColor: COLORS.silueta,
          border: `3px solid ${COLORS.ambarAlto}`,
          borderRadius: 6,
          boxShadow: `0 0 18px ${COLORS.ambar}66`,
          opacity: interpolate(frame, [40, 70], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />

      <DestelloBlanco desde={0} subida={2} sostener={1} bajada={16} />
    </AbsoluteFill>
  );
};

// --- Parte B: la bitacora de destinos ---
const BitacoraDestinos: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.negro,
        justifyContent: 'center',
        paddingLeft: 260,
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontSize: 30,
          letterSpacing: '0.3em',
          color: COLORS.cian,
          opacity: 0.6,
          marginBottom: 40,
        }}
      >
        BITÁCORA — DESTINOS REGISTRADOS
      </div>
      <Bitacora
        desde={20}
        charsPorFrame={0.75}
        pausaEntreLineas={12}
        color={COLORS.cian}
        size={52}
        lineas={[
          'ALEJANDRÍA — 48 a.C.',
          'TENOCHTITLÁN — 1519',
          'VALPARAÍSO — 1906',
          'SARAJEVO — 1914',
        ]}
        lineaIncompleta="____________ — "
      />
    </AbsoluteFill>
  );
};

// --- Parte C: la luz del telefono y la foto de Aguirre ---
const GanchoFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const brillo = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      {/* Marco con la foto de Aguirre (silueta enmarcada), tenue en la sombra. */}
      <div
        style={{
          position: 'absolute',
          left: 760,
          top: 210,
          width: 400,
          height: 520,
          border: `6px solid ${COLORS.muro}`,
          backgroundColor: COLORS.fondoVerde,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          opacity: 0.9 * brillo,
        }}
      >
        <Silueta pose="de-pie" scale={1.1} luz={COLORS.cian} ladoLuz="izq" rimLight={false} />
      </div>

      {/* Rectangulo de luz de telefono en la oscuridad. */}
      <div
        style={{
          position: 'absolute',
          left: 300,
          top: 620,
          width: 300,
          height: 150,
          backgroundColor: COLORS.cian,
          opacity: 0.9 * brillo,
          boxShadow: `0 0 120px ${COLORS.cian}, 0 0 40px ${COLORS.blanco}`,
          borderRadius: 12,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 300,
          top: 660,
          width: 300,
          textAlign: 'center',
          fontFamily: MONO,
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: '0.14em',
          color: COLORS.negro,
          opacity: brillo,
        }}
      >
        MOVIMIENTO
        <br />
        SITIO 04
      </div>
    </AbsoluteFill>
  );
};

// --- Parte D: cierre serif ---
const Cierre: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.negro,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <FraseSerif
        lineas={[
          'La máquina solo va hacia atrás.',
          'Y acaba de decirles hasta dónde pueden volver.',
        ]}
        desde={10}
        duracion={250}
        size={58}
        color={COLORS.ambarAlto}
      />
    </AbsoluteFill>
  );
};

export const Escena6RegresoGancho: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      {/* AUDIO (placeholder) — VO_04 Benja (susurro) "¿Cuántas veces...?" en el
          segundo ~9 (frame ~270, sobre la bitacora). VO_05 cierre de Elena en el
          segundo ~33 (frame ~980, sobre el serif final). */}
      <Sequence from={0} durationInFrames={240}>
        <Regreso />
      </Sequence>
      <Sequence from={240} durationInFrames={400}>
        <BitacoraDestinos />
      </Sequence>
      <Sequence from={640} durationInFrames={300}>
        <GanchoFinal />
      </Sequence>
      <Sequence from={940} durationInFrames={260}>
        <Cierre />
      </Sequence>
    </AbsoluteFill>
  );
};
