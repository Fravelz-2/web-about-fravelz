# Pipeline: video → fotogramas → scroll film

Ver también [shot-list.md](./shot-list.md).

## Herramientas recomendadas

| Paso               | Tool                                                 | Notas                                                                                 |
| ------------------ | ---------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Generar travelling | **Motion** (en Cursor), **Kling** o **Runway Gen-3** | Motion ya se usó para un primer master; Kling/Runway si querés más realismo de cámara |
| Ensamblar master   | CapCut / DaVinci Resolve                             | Holds en beats C y F                                                                  |
| Extraer frames     | `scripts/extract-film-frames.sh`                     | ffmpeg → WebP 12 fps / 1280                                                           |

## Comandos

```bash
# 1) Guardá el export en assets/film/master.mp4 (gitignoreado)
# 2) Extraé frames (también actualiza src/content/filmSequence.manifest.json)
npm run film:frames -- assets/film/master.mp4

# O sin args si el archivo ya está en assets/film/master.mp4:
npm run film:frames

# Stand-in desde stills actuales (dev)
npm run film:frames:provisional
```

Salida:

- `public/images/film/sequence/frame_*.webp`
- `public/images/film/sequence/manifest.json`
- `public/images/film/sequence/poster-*.webp`
- `src/content/filmSequence.manifest.json` (bundle del player)

## Manifest

`frameStart` / `frameEnd` son **1-based** (coinciden con `frame_0001.webp`).

Tras un master nuevo, re-ajustar cues mirando holds reales en el manifest.

## Presupuesto

- 180–300 frames × ~30–50 KB ≈ 8–15 MB.
- El player precarga una ventana (±30 frames) alrededor del índice actual.
