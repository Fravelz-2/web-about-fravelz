# Shot list — arco emocional v1

Secuencia continua para **Infancia** (“Aprender a estar solo”) y **Primera máquina** (YouTube / Geekipedia).  
No es una galería: una sola cámara, misma noche, misma paleta.

## Continuidad (reglas)

- Hora: noche urbana Bogotá / Modelia (fría, húmeda, pocos neones).
- Lente: cine anamórfico suave, 35–50 mm feel, grano leve.
- Color: azules fríos + ámbar de ventanas; evitar púrpura / glow sci-fi.
- Persona: silueta o ausencia (niño solo / vacío); sin rostros claros de stock.
- Cortes: solo match cut por ventana/luz o pull-out → time wipe. Nunca jump-cut a “foto hero”.
- Aspecto master: **16:9**, 24 fps nativo; extracción web a **12 fps / 1280px**.

## Beats

| ID  | Duración guía | Cámara                                                               | Audio visual | Texto (hold)                |
| --- | ------------- | -------------------------------------------------------------------- | ------------ | --------------------------- |
| A   | 2.0 s         | Wide residencial noche, tejados/edificios medios                     | Ambient      | — (puente desde Nacimiento) |
| B   | 3.5 s         | Push lento hacia edificio de clase media-baja; una ventana iluminada | Travelling   | —                           |
| C   | 4.0 s         | Atraviesa cristal → interior vacío / silueta sola; **hold 2 s**      | Estático     | `infancia`                  |
| D   | 2.5 s         | Pull out de la ventana + dissolve / wipe “años después”              | Transición   | Cartela breve               |
| E   | 3.0 s         | Approach a **otra** casa (fachada distinta, misma noche)             | Travelling   | —                           |
| F   | 4.0 s         | Ventana → cuarto con PC CRT/LCD, glow YouTube; **hold 2 s**          | Estático     | `primera-maquina`           |
| G   | 1.5 s         | Soft fade a negro / código (handoff a still `exploracion`)           | Fade         | —                           |

Total guía: **~20.5 s** → ~246 frames @ 12 fps (presupuesto 180–300).

## Prompts (Kling / Runway)

Usar el mismo **style lock** en todos los clips:

```text
Cinematic night in Bogotá residential neighborhood, cool blue-gray grade,
amber window light, subtle film grain, anamorphic lens, 35mm, slow camera,
intimate documentary drama, no text, no logos, no faces in close-up,
photoreal, continuous shot
```

### Clip 1 — A→C (ciudad → soledad)

```text
Continuous shot: wide establishing of modest mid-rise apartment buildings at night
in a Colombian capital residential area. Camera slowly pushes toward a single lit
window on a worn facade. Camera moves through the glass into a small sparse room:
dim lamp, empty chair, quiet solitude of a child alone at night. Hold on the empty
room. No people facing camera. Slow dolly, cinematic, photoreal.
```

### Clip 2 — D→F (salida → YouTube)

```text
Continuous shot continuing the same night grade: camera pulls back out of the
apartment window into the street, brief soft dissolve suggesting years later,
then approaches a different modest house with a warmer window. Moves through the
window into a child's bedroom with an old desktop PC, screen casting cold light
suggesting YouTube on a late-2000s monitor. Hold on the glowing screen and desk.
Same cool Bogotá night palette, photoreal, no logos readable, no faces.
```

### Si el modelo rompe continuidad

Generar planos cortos y unir en CapCut/DaVinci con:

1. Match cut: última frame de ventana Clip1 ↔ primera frame ventana Clip2.
2. Time card 12–18 frames negros con tipografía “años después” (añadir en edit, no en AI).
3. Crossfade 8–12 frames máximo.

## Lo que NO debe verse

- Collage / polaroids / grid de fotos.
- Texto generado por el modelo.
- Ciudad “genérica Miami/NY” con rascacielos glam.
- Interiores overlit tipo stock “happy family”.
- Transiciones flashy (whip pan excesivo, glitch).

## Edit master

1. Ensamblar clips A–G en un solo `master.mp4` (H.264, 16:9).
2. Holds C y F ≥ 1.5 s reales (para captions).
3. Exportar sin letterbox (el sitio ya tiene letterbox CSS).
4. Correr: `./scripts/extract-film-frames.sh path/to/master.mp4`

## Cues de caption (ajustar tras extracción)

Tras generar `manifest.json`, alinear:

| sceneId           | frameStart–frameEnd (aprox @12fps)               |
| ----------------- | ------------------------------------------------ |
| `infancia`        | hold del beat C                                  |
| `anos-despues`    | beat D (cartela opcional; puede ser solo visual) |
| `primera-maquina` | hold del beat F                                  |

Los valores exactos viven en `public/images/film/sequence/manifest.json`.
