import {Easing, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';

// -----------------------------------------------------------------------------
// FUENTES (auto-hospedadas en /public/fonts, sin peticiones de red en runtime).
// El render corre en un Chromium headless que no confia en la CA del proxy, por
// lo que las fuentes se sirven desde el propio bundle en vez de gstatic.
// Mono -> rotulos de epoca, contador del Ancla, bitacora/lista de destinos.
// Serif (italica) -> SOLO frases de Elena y el titulo de la serie.
// -----------------------------------------------------------------------------
export const MONO = 'JetBrains Mono';
export const SERIF = 'Playfair Display';

// loadFont registra la fuente y usa delayRender internamente, asi que el render
// espera a que este disponible antes de pintar el primer frame.
loadFont({family: MONO, weight: '400', url: staticFile('fonts/JetBrainsMono-400.woff2')});
loadFont({family: MONO, weight: '700', url: staticFile('fonts/JetBrainsMono-700.woff2')});
loadFont({
  family: SERIF,
  weight: '400',
  style: 'italic',
  url: staticFile('fonts/PlayfairDisplay-400-italic.woff2'),
});
loadFont({
  family: SERIF,
  weight: '700',
  style: 'italic',
  url: staticFile('fonts/PlayfairDisplay-700-italic.woff2'),
});

// -----------------------------------------------------------------------------
// PALETA (obligatoria — no improvisar otra)
// -----------------------------------------------------------------------------
export const COLORS = {
  // Fondo / sombra
  negro: '#060708',
  fondoVerde: '#0a1413',
  fondoTitulo: '#05100f',
  // Muros
  muro: '#173330',
  muroOscuro: '#0f2422',
  // Ambar (pasado, la maquina, 1977/1988)
  ambar: '#f0b24a',
  ambarAlto: '#ffe0a0',
  // Cian (presente, 2026, el Ancla)
  cian: '#7fd4e0',
  // Rojo apagado (DINA, peligro)
  rojo: '#b8433a',
  // Siluetas
  silueta: '#03080a',
  // Destello de viaje: blanco puro
  blanco: '#ffffff',
} as const;

// -----------------------------------------------------------------------------
// CONSTANTES DE COMPOSICION
// -----------------------------------------------------------------------------
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// Segundos -> frames (helper para leer la linea de tiempo comodamente).
export const sec = (s: number) => Math.round(s * FPS);

// -----------------------------------------------------------------------------
// EASING
// Movimientos de camara / personajes: bezier suave.
// Golpes mecanicos (contador clavandose): SIN easing, en 2-3 frames secos.
// -----------------------------------------------------------------------------
export const EASE_SUAVE = Easing.bezier(0.4, 0, 0.2, 1);

// Duraciones de cada escena en frames (fuente de verdad de la linea de tiempo).
export const DUR = {
  coldOpen: sec(45), // 1350
  titulo: sec(8), //     240
  presente: sec(35), //  1050
  ancla: sec(20), //     600
  salto1988: sec(35), // 1050
  regreso: sec(40), //   1200
} as const;

// Total = 183s = 3:03 (5490 frames).
