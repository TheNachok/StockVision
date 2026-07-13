# Solo Hacia Atrás — Animatic del episodio piloto

Proyecto de [Remotion](https://www.remotion.dev/) (React + TypeScript) que genera
un animatic animado del piloto de la serie **"Solo Hacia Atrás"**.

- **Salida:** MP4 1920×1080, 30 fps, ~3:03 min (5490 frames).
- **Composición:** `Episodio1`.

## Dirección de arte

Animación plana tipo *limited animation*: formas vectoriales de color sólido,
siluetas negras (`#03080a`) con rim-light, mucho espacio negativo, movimientos
escasos y deliberados. Regla de color: **pasado = ámbar**, **presente = cian**,
**destello de viaje = blanco puro**.

Todas las animaciones se calculan con `useCurrentFrame` + `interpolate`/`spring`
(nunca CSS animations). Movimientos suaves con `Easing.bezier(0.4, 0, 0.2, 1)`;
golpes mecánicos (el contador clavándose) sin easing, en 2–3 frames secos.

## Estructura

```
src/
  Root.tsx            registra la <Composition> "Episodio1"
  Episodio1.tsx       secuencia las 6 escenas con <Series>
  theme.ts            paleta, tipografías, fps/dimensiones, easing, duraciones
  components/         Maquina, Contador, Silueta, RotuloEpoca, DestelloBlanco,
                      TarjetaTitulo, Bitacora, FraseSerif
  scenes/             una escena por archivo (Escena1..Escena6)
public/               placeholders de audio (ver README_AUDIO.md)
```

## Línea de tiempo

| # | Escena             | Inicio | Duración |
|---|--------------------|--------|----------|
| 1 | Cold Open 1977     | 0:00   | 45 s     |
| 2 | Título             | 0:45   | 8 s      |
| 3 | Presente 2026      | 0:53   | 35 s     |
| 4 | El Ancla se fija   | 1:28   | 20 s     |
| 5 | Salto a 1988       | 1:48   | 35 s     |
| 6 | Regreso y gancho   | 2:23   | 40 s     |

## Uso

```bash
npm install
npm run dev      # abre Remotion Studio (previsualización)
npm run render   # -> out/episodio1.mp4
```

El render directo: `npx remotion render Episodio1 out/episodio1.mp4`.

## Audio

Las líneas de voz están como `<Audio>` **comentados** con la ruta y el segundo
exacto en cada escena. Ver `public/README_AUDIO.md`.
