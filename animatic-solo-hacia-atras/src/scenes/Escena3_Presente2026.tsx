import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
} from 'remotion';
import {COLORS, EASE_SUAVE, MONO} from '../theme';
import {Silueta} from '../components/Silueta';
import {RotuloEpoca} from '../components/RotuloEpoca';
import {Maquina} from '../components/Maquina';

// -----------------------------------------------------------------------------
// ESCENA 3 — PRESENTE 2026 (~35s / 1050 frames). Paleta CIAN fria.
// Rotulo "2026 · PRECORDILLERA" -> Tomas / Javiera / Benja ante una reja ->
// corte al laboratorio: la maquina ahi, contador congelado en 1962 ->
// beat: Javiera pasa el dedo sobre el polvo y deja una linea limpia.
// -----------------------------------------------------------------------------

// --- Parte A: exterior, los tres chicos ante la reja ---
const Exterior: React.FC = () => {
  const frame = useCurrentFrame();
  const entra = interpolate(frame, [0, 24], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SUAVE,
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      {/* Cielo frio y montanas de la precordillera (siluetas planas) */}
      <AbsoluteFill style={{backgroundColor: COLORS.fondoVerde}} />
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{position: 'absolute', bottom: 0}}
      >
        <path
          d="M0 700 L360 470 L620 640 L980 420 L1300 650 L1600 500 L1920 660 L1920 1080 L0 1080 Z"
          fill={COLORS.muroOscuro}
        />
      </svg>

      <RotuloEpoca
        texto="2026 · PRECORDILLERA"
        desde={10}
        color={COLORS.cian}
      />

      {/* Reja de barrotes verticales */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 560,
          display: 'flex',
          gap: 46,
          paddingLeft: 30,
        }}
      >
        {new Array(28).fill(0).map((_, i) => (
          <div
            key={i}
            style={{
              width: 12,
              height: '100%',
              backgroundColor: COLORS.silueta,
              borderLeft: `2px solid ${COLORS.cian}44`,
            }}
          />
        ))}
        {/* Travesanos */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: 0,
            right: 0,
            height: 10,
            backgroundColor: COLORS.silueta,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 120,
            left: 0,
            right: 0,
            height: 10,
            backgroundColor: COLORS.silueta,
          }}
        />
      </div>

      {/* Los tres, delante de la reja */}
      <div
        style={{
          position: 'absolute',
          bottom: 130,
          left: 0,
          right: 0,
          transform: `translateY(${entra}px)`,
        }}
      >
        {/* Tomas: mas alto, adelante */}
        <div style={{position: 'absolute', left: 760, bottom: 0}}>
          <Silueta pose="de-pie" scale={1.5} luz={COLORS.cian} ladoLuz="izq" />
        </div>
        {/* Javiera: brazos cruzados */}
        <div style={{position: 'absolute', left: 560, bottom: 0}}>
          <Silueta
            pose="de-pie"
            scale={1.25}
            luz={COLORS.cian}
            ladoLuz="izq"
            brazosCruzados
          />
        </div>
        {/* Benja: con mochila */}
        <div style={{position: 'absolute', left: 1050, bottom: 0}}>
          <Silueta
            pose="de-pie"
            scale={1.25}
            luz={COLORS.cian}
            ladoLuz="der"
            flip
            mochila
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- Parte B: laboratorio, maquina congelada y el dedo en el polvo ---
const LabPolvo: React.FC = () => {
  const frame = useCurrentFrame(); // local a esta Sequence

  // La linea limpia se dibuja cuando Javiera pasa el dedo.
  const inicioDedo = 150;
  const largoLinea = interpolate(frame, [inicioDedo, inicioDedo + 40], [0, 520], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SUAVE,
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      {/* Muro y piso del laboratorio, esta vez en cian frio */}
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

      {/* La maquina, ahi, con el contador CONGELADO en 1962 (velocidad 0) */}
      <div style={{position: 'absolute', left: 1050, top: 260}}>
        <Maquina
          velocidad={0}
          luz={COLORS.cian}
          valorContador={1962}
          colorContador={COLORS.ambar}
          encendida={false}
          scale={0.9}
        />
      </div>

      {/* Superficie polvorienta (panel de la maquina) en primer plano */}
      <div
        style={{
          position: 'absolute',
          left: 250,
          top: 640,
          width: 620,
          height: 200,
          backgroundColor: COLORS.muroOscuro,
          border: `2px solid ${COLORS.muro}`,
          borderRadius: 8,
          // "Polvo": textura tenue mas clara.
          boxShadow: `inset 0 0 60px ${COLORS.muro}`,
        }}
      >
        {/* Linea limpia que revela la superficie brillante debajo del polvo */}
        <div
          style={{
            position: 'absolute',
            left: 40,
            top: 92,
            width: largoLinea,
            height: 16,
            backgroundColor: COLORS.cian,
            borderRadius: 8,
            boxShadow: `0 0 20px ${COLORS.cian}aa`,
            opacity: 0.9,
          }}
        />
        {/* Fingertip (dedo de Javiera) en el extremo de la linea */}
        {frame >= inicioDedo && frame < inicioDedo + 60 && (
          <div
            style={{
              position: 'absolute',
              left: 40 + largoLinea - 6,
              top: 78,
              width: 44,
              height: 44,
              borderRadius: '50%',
              backgroundColor: COLORS.silueta,
              border: `3px solid ${COLORS.cian}`,
            }}
          />
        )}
      </div>

      {/* Rotulo mono del detalle */}
      <div
        style={{
          position: 'absolute',
          left: 250,
          top: 590,
          fontFamily: MONO,
          fontSize: 26,
          letterSpacing: '0.2em',
          color: COLORS.cian,
          opacity: interpolate(frame, [190, 220], [0, 0.8], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        polvo reciente — llegó hace poco
      </div>
    </AbsoluteFill>
  );
};

export const Escena3Presente2026: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      {/* AUDIO (placeholder) — Javiera, VO_02 "Miren el polvo..."
          entra en el segundo ~19 de esta escena. Colocar <Audio> dentro de
          la Sequence del laboratorio (from={430}, startFrom={150}). */}
      <Sequence from={0} durationInFrames={430}>
        <Exterior />
      </Sequence>
      <Sequence from={430} durationInFrames={620}>
        <LabPolvo />
      </Sequence>
    </AbsoluteFill>
  );
};
