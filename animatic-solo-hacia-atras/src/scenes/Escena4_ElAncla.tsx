import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {COLORS, EASE_SUAVE, MONO} from '../theme';
import {Maquina} from '../components/Maquina';
import {Silueta} from '../components/Silueta';

// -----------------------------------------------------------------------------
// ESCENA 4 — EL ANCLA SE FIJA (~20s / 600 frames). MOMENTO CLIMAX.
// Benja toca el panel -> el contador gira hacia adelante 1962 -> 2026 y SE CLAVA
// con un golpe: shake de 3 frames en TODA la composicion + el contador cambia a
// color cian. El golpe es seco, SIN easing (2-3 frames).
// -----------------------------------------------------------------------------

const SNAP = 311; // frame exacto en que el contador se clava

// Shake seco de la composicion: solo 3 frames tras el golpe, sin easing.
const SHAKE: {x: number; y: number}[] = [
  {x: -22, y: 10},
  {x: 20, y: -14},
  {x: -10, y: 6},
];

export const Escena4ElAncla: React.FC = () => {
  const frame = useCurrentFrame();

  // Giro hacia adelante 1962 -> ~2025.4 con easing suave (acelera y llega casi).
  const valorGiro = interpolate(frame, [90, 300], [1962, 2025.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SUAVE,
  });
  // El clavado: 2025.4 -> 2026 en 2 frames SECOS (sin easing).
  const valorClavado = interpolate(frame, [SNAP - 2, SNAP], [2025.4, 2026], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const valorContador = frame < SNAP - 2 ? valorGiro : valorClavado;

  // Cambio de color del contador al clavarse: ambar -> cian.
  const clavado = frame >= SNAP;
  const colorContador = clavado ? COLORS.cian : COLORS.ambar;

  // Shake de toda la composicion.
  const s = SHAKE[frame - SNAP];
  const shakeX = s ? s.x : 0;
  const shakeY = s ? s.y : 0;

  // Aceleracion del anillo justo antes del clavado.
  const velAnillo = interpolate(frame, [90, 300], [0.15, 1.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Flash breve de energia cian en el clavado.
  const flashCian = interpolate(frame, [SNAP, SNAP + 2, SNAP + 18], [0, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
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

        {/* La maquina, centrada; el anillo acelera hacia el clavado. */}
        <div style={{position: 'absolute', left: 610, top: 200}}>
          <Maquina
            velocidad={clavado ? 0.05 : velAnillo}
            luz={clavado ? COLORS.cian : COLORS.ambar}
            valorContador={valorContador}
            colorContador={colorContador}
            encendida
            scale={1.05}
          />
        </div>

        {/* Benja toca el panel: brazo extendido hacia la maquina. */}
        <div style={{position: 'absolute', left: 380, bottom: 210}}>
          <Silueta
            pose="brazo-extendido"
            scale={1.2}
            luz={clavado ? COLORS.cian : COLORS.ambar}
            ladoLuz="der"
            mochila
          />
        </div>

        {/* Rotulo del momento (mono) tras el clavado. */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 120,
            textAlign: 'center',
            fontFamily: MONO,
            fontWeight: 700,
            fontSize: 44,
            letterSpacing: '0.4em',
            color: COLORS.cian,
            opacity: interpolate(frame, [SNAP + 6, SNAP + 26], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            textShadow: `0 0 24px ${COLORS.cian}aa`,
          }}
        >
          ANCLA · 2026
        </div>
      </div>

      {/* Fogonazo cian del clavado (encima de todo, no se mueve con el shake). */}
      <AbsoluteFill
        style={{backgroundColor: COLORS.cian, opacity: flashCian, pointerEvents: 'none'}}
      />

      {/* AUDIO (placeholder) — GOLPE metalico VO/SFX_ancla en el segundo ~10.4
          de esta escena (frame 311). <Audio src={staticFile('sfx_ancla.mp3')} />
          dentro de <Sequence from={311}>. */}
    </AbsoluteFill>
  );
};
