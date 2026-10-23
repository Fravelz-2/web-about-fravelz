#!/usr/bin/env bash
# Extract WebP frame sequence + manifest for the film scroll player.
#
#   ./scripts/extract-film-frames.sh path/to/master.mp4
#   ./scripts/extract-film-frames.sh --provisional
#
# --provisional builds a stand-in master from existing stills (dev only).

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT_DIR="$ROOT/public/images/film/sequence"
FPS=12
WIDTH=1280
QUALITY=72

mkdir -p "$OUT_DIR"

usage() {
  echo "Usage: $0 <master.mp4> | $0 --provisional"
  exit 1
}

build_provisional_master() {
  local tmp="$ROOT/.tmp-film-provisional"
  local master="$tmp/master.mp4"
  mkdir -p "$tmp"

  local birth="$ROOT/public/images/film/birth-night.jpg"
  local childhood="$ROOT/public/images/film/childhood-window.jpg"
  local machine="$ROOT/public/images/film/first-machine.jpg"

  # Simple concat with fades — no zoompan (faster / more reliable).
  ffmpeg -y -hide_banner -loglevel error \
    -loop 1 -t 5 -i "$birth" \
    -loop 1 -t 6 -i "$childhood" \
    -f lavfi -t 2 -i "color=c=0x050a18:s=${WIDTH}x720:r=24" \
    -loop 1 -t 7 -i "$machine" \
    -filter_complex "
      [0:v]scale=${WIDTH}:720:force_original_aspect_ratio=increase,crop=${WIDTH}:720,setsar=1,fps=24,format=yuv420p[v0];
      [1:v]scale=${WIDTH}:720:force_original_aspect_ratio=increase,crop=${WIDTH}:720,setsar=1,fps=24,format=yuv420p[v1];
      [2:v]format=yuv420p,setsar=1[v2];
      [3:v]scale=${WIDTH}:720:force_original_aspect_ratio=increase,crop=${WIDTH}:720,setsar=1,fps=24,format=yuv420p[v3];
      [v0][v1]xfade=transition=fade:duration=1:offset=4[v01];
      [v01][v2]xfade=transition=fade:duration=0.5:offset=8.5[v012];
      [v012][v3]xfade=transition=fade:duration=0.8:offset=9.8,format=yuv420p[vout]
    " \
    -map "[vout]" -c:v libx264 -pix_fmt yuv420p -movflags +faststart -t 20 "$master"

  echo "$master"
}

write_manifest() {
  local count="$1"
  local provisional_flag="$2"

  python3 - "$OUT_DIR" "$count" "$FPS" "$WIDTH" "$provisional_flag" <<'PY'
import json, shutil, sys
from pathlib import Path

out_dir = Path(sys.argv[1])
count = int(sys.argv[2])
fps = int(sys.argv[3])
width = int(sys.argv[4])
provisional = sys.argv[5] == "1"

def clamp(n: int) -> int:
    return max(1, min(count, n))

inf_s, inf_e = clamp(int(count * 0.22)), clamp(int(count * 0.48))
anos_s = clamp(int(count * 0.50))
anos_e = clamp(int(count * 0.56))
maq_s, maq_e = clamp(int(count * 0.58)), clamp(int(count * 0.95))

def mid(a: int, b: int) -> int:
    return clamp(a + (b - a) // 2)

def name(i: int) -> str:
    return f"frame_{i:04d}.webp"

manifest = {
    "version": 1,
    "fps": fps,
    "width": width,
    "height": 720,
    "frameCount": count,
    "framePattern": "frame_%04d.webp",
    "basePath": "/images/film/sequence",
    "provisional": provisional,
    "cues": [
        {"sceneId": "infancia", "frameStart": inf_s, "frameEnd": inf_e},
        {"sceneId": "anos-despues", "frameStart": anos_s, "frameEnd": anos_e},
        {"sceneId": "primera-maquina", "frameStart": maq_s, "frameEnd": maq_e},
    ],
    "posters": {
        "start": name(1),
        "soledad": name(mid(inf_s, inf_e)),
        "youtube": name(mid(maq_s, maq_e)),
    },
}

(out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")

for key, fname in manifest["posters"].items():
    src = out_dir / fname
    if src.exists():
        shutil.copy2(src, out_dir / f"poster-{key}.webp")

print(f"manifest: {count} frames, provisional={provisional}")
PY
}

extract_frames() {
  local master="$1"
  local provisional_flag="$2"

  rm -f "$OUT_DIR"/frame_*.webp "$OUT_DIR"/poster-*.webp

  ffmpeg -y -hide_banner -loglevel error -i "$master" \
    -vf "fps=${FPS},scale=${WIDTH}:-2:flags=lanczos" \
    -c:v libwebp -quality "$QUALITY" \
    "$OUT_DIR/frame_%04d.webp"

  local count
  count="$(find "$OUT_DIR" -maxdepth 1 -name 'frame_*.webp' | wc -l | tr -d ' ')"
  if [[ "$count" -lt 2 ]]; then
    echo "ERROR: expected frames in $OUT_DIR, got $count" >&2
    exit 1
  fi

  write_manifest "$count" "$provisional_flag"
  # Keep bundled TS import in sync with public manifest
  cp "$OUT_DIR/manifest.json" "$ROOT/src/content/filmSequence.manifest.json"
  echo "Done → $OUT_DIR ($count frames @ ${FPS}fps)"
}

if [[ "${1:-}" == "--provisional" ]]; then
  MASTER="$(build_provisional_master)"
  extract_frames "$MASTER" 1
  rm -rf "$ROOT/.tmp-film-provisional"
elif [[ $# -ge 1 ]]; then
  extract_frames "$1" 0
elif [[ -f "$ROOT/assets/film/master.mp4" ]]; then
  extract_frames "$ROOT/assets/film/master.mp4" 0
else
  usage
fi
