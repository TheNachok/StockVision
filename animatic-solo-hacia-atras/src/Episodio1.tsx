import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {COLORS, DUR} from './theme';
import {Escena1ColdOpen1977} from './scenes/Escena1_ColdOpen1977';
import {Escena2Titulo} from './scenes/Escena2_Titulo';
import {Escena3Presente2026} from './scenes/Escena3_Presente2026';
import {Escena4ElAncla} from './scenes/Escena4_ElAncla';
import {Escena5Salto1988} from './scenes/Escena5_Salto1988';
import {Escena6RegresoGancho} from './scenes/Escena6_RegresoGancho';

// -----------------------------------------------------------------------------
// Composicion maestra del episodio piloto. Secuencia las 6 escenas con <Series>.
// Linea de tiempo (30fps):
//   1. Cold Open 1977 ...... 0:00  (45s)
//   2. Titulo .............. 0:45  ( 8s)
//   3. Presente 2026 ....... 0:53  (35s)
//   4. El Ancla se fija .... 1:28  (20s)
//   5. Salto a 1988 ........ 1:48  (35s)
//   6. Regreso y gancho .... 2:23  (40s)
//   Total = 3:03 (5490 frames)
// -----------------------------------------------------------------------------
export const Episodio1: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.negro}}>
      <Series>
        <Series.Sequence durationInFrames={DUR.coldOpen}>
          <Escena1ColdOpen1977 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DUR.titulo}>
          <Escena2Titulo />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DUR.presente}>
          <Escena3Presente2026 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DUR.ancla}>
          <Escena4ElAncla />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DUR.salto1988}>
          <Escena5Salto1988 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={DUR.regreso}>
          <Escena6RegresoGancho />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};

export const EPISODIO1_DURACION =
  DUR.coldOpen +
  DUR.titulo +
  DUR.presente +
  DUR.ancla +
  DUR.salto1988 +
  DUR.regreso;
