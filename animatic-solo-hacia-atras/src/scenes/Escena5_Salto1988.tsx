import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {COLORS, EASE_SUAVE} from '../theme';
import {Maquina} from '../components/Maquina';
import {Silueta} from '../components/Silueta';
import {RotuloEpoca} from '../components/RotuloEpoca';
import {DestelloBlanco} from '../components/DestelloBlanco';

// -----------------------------------------------------------------------------
// ESCENA 5 — SALTO A 1988 (~35s / 1050 frames). Paleta AMBAR.
// Anillo acelera -> destello -> rotulo "1988 · SANTIAGO · TOQUE DE QUEDA" ->
// siluetas CORRIENDO (ciclo de 2 poses alternadas) -> un porton se entreabre
// (rectangulo de luz ambar creciendo) -> Andres lanza la bolsa de pan en arco a
// Benja. Todo siluetas, sin rostros.
// -----------------------------------------------------------------------------

const FLASH = 48;

// Ciclo de carrera: alterna 2 poses cada 6 frames.
const poseCarrera = (frame: number, offset = 0): 'corriendo' | 'caminando' =>
  Math.floor((frame + offset) / 6) % 2 === 0 ? 'corriendo' : 'caminando';

export const Escena5Salto1988: React.FC = () => {
  const frame = useCurrentFrame();
  const enPasado = frame >= FLASH;

  // Antes del flash: el anillo de la maquina se dispara.
  const velAnillo = interpolate(frame, [0, FLASH], [0.4, 2.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Porton entreabriendose: ancho de la franja de luz ambar.
  const anchoLuz = interpolate(frame, [430, 520], [0, 190], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SUAVE,
  });

  // Arco de la bolsa de pan (parabola de Andres -> Benja).
  const tirada = interpolate(frame, [640, 730], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_SUAVE,
  });
  const bolsaX = interpolate(tirada, [0, 1], [500, 1120]);
  // Arco: y baja y sube (parabola). Altura maxima en el medio.
  const bolsaY = 620 - Math.sin(tirada * Math.PI) * 260;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      {!enPasado ? (
        // Pre-salto: la maquina con el anillo desbocado.
        <>
          <AbsoluteFill style={{backgroundColor: COLORS.fondoVerde}} />
          <div style={{position: 'absolute', left: 610, top: 200}}>
            <Maquina
              velocidad={velAnillo}
              luz={COLORS.ambar}
              valorContador={interpolate(frame, [0, FLASH], [2026, 1988], {
                extrapolateRight: 'clamp',
              })}
              colorContador={COLORS.ambar}
              encendida
              scale={1.05}
            />
          </div>
        </>
      ) : (
        // Post-salto: calle de Santiago 1988, ambar, toque de queda.
        <>
          <AbsoluteFill style={{backgroundColor: COLORS.negro}} />
          {/* Muro de fondo */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 760,
              backgroundColor: COLORS.muroOscuro,
            }}
          />
          {/* Piso */}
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

          <RotuloEpoca
            texto="1988 · SANTIAGO · TOQUE DE QUEDA"
            desde={FLASH + 8}
            color={COLORS.ambar}
            size={36}
          />

          {/* Porton: hoja oscura + franja de luz ambar creciendo al entreabrirse */}
          <div
            style={{
              position: 'absolute',
              left: 1180,
              top: 300,
              width: 320,
              height: 460,
              backgroundColor: COLORS.silueta,
              border: `3px solid ${COLORS.muro}`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 1180,
              top: 300,
              width: anchoLuz,
              height: 460,
              backgroundColor: COLORS.ambarAlto,
              boxShadow: `0 0 60px ${COLORS.ambar}`,
              opacity: 0.85,
            }}
          />

          {/* Andres, junto al porton, lanza la bolsa (brazo extendido). */}
          <div style={{position: 'absolute', left: 1240, bottom: 210}}>
            <Silueta
              pose={frame > 630 ? 'brazo-extendido' : 'de-pie'}
              scale={1.2}
              luz={COLORS.ambar}
              ladoLuz="izq"
              flip
            />
          </div>

          {/* Dos siluetas corriendo (ciclo de 2 poses), cruzando el plano. */}
          <div
            style={{
              position: 'absolute',
              left: interpolate(frame, [FLASH, FLASH + 300], [-200, 520], {
                extrapolateRight: 'clamp',
              }),
              bottom: 200,
            }}
          >
            <Silueta
              pose={poseCarrera(frame)}
              scale={1.15}
              luz={COLORS.ambar}
              ladoLuz="der"
            />
          </div>
          <div
            style={{
              position: 'absolute',
              left: interpolate(frame, [FLASH + 40, FLASH + 340], [-320, 360], {
                extrapolateRight: 'clamp',
              }),
              bottom: 205,
            }}
          >
            <Silueta
              pose={poseCarrera(frame, 3)}
              scale={1.0}
              luz={COLORS.ambar}
              ladoLuz="der"
              mochila
            />
          </div>

          {/* La bolsa de pan volando en arco. */}
          {frame >= 640 && frame <= 745 && (
            <div
              style={{
                position: 'absolute',
                left: bolsaX,
                top: bolsaY,
                width: 34,
                height: 26,
                backgroundColor: COLORS.silueta,
                border: `3px solid ${COLORS.ambarAlto}`,
                borderRadius: 6,
                transform: `rotate(${tirada * 220}deg)`,
              }}
            />
          )}

          {/* Benja, receptor, al otro lado */}
          <div style={{position: 'absolute', left: 1040, bottom: 205}}>
            <Silueta
              pose={frame > 720 ? 'brazo-extendido' : 'de-pie'}
              scale={1.15}
              luz={COLORS.ambar}
              ladoLuz="izq"
              mochila
            />
          </div>
        </>
      )}

      {/* AUDIO (placeholder) — SFX_salto (whoosh) en el segundo ~1.6 (frame 48).
          VO_03 Andres "¡Toma, apurate!" en el segundo ~21 (frame ~630). */}
      <DestelloBlanco desde={FLASH} subida={3} sostener={2} bajada={18} />
    </AbsoluteFill>
  );
};
