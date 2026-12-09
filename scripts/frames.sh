#!/usr/bin/env bash
# ------------------------------------------------------------------
# Convierte un vídeo en fotogramas WebP para <ScrollSequence>.
#
#   npm run frames -- media-src/intro.mp4 intro            (150 escritorio / 75 móvil)
#   npm run frames -- media-src/intro.mp4 intro 180 90
#   UPSCALE=1 npm run frames -- media-src/intro.mp4 intro  (escala x2 con Real-ESRGAN antes)
#   MOBILE_VIDEO=media-src/intro-vertical.mp4 npm run frames -- …  (vídeo vertical propio para móvil)
#
# Salida: public/frames/<escena>/{desktop,mobile}/0001.webp… + poster.webp + poster-mobile.webp
# Requiere ffmpeg. Real-ESRGAN (opcional): realesrgan-ncnn-vulkan en el PATH.
# ------------------------------------------------------------------
set -euo pipefail

IN="${1:?Uso: frames.sh <video> <escena> [fotogramas_escritorio=150] [fotogramas_movil=75]}"
SCENE="${2:?Falta el nombre de la escena}"
N_DESK="${3:-150}"
N_MOB="${4:-$((N_DESK / 2))}"
DESK_W="${DESK_W:-1920}"         # ancho escritorio
MOB_W="${MOB_W:-750}"            # ancho móvil (recorte 9:16 centrado)
Q_DESK="${Q_DESK:-74}"           # calidad WebP (70–80 es el punto dulce)
Q_MOB="${Q_MOB:-70}"
OUT="public/frames/$SCENE"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

command -v ffmpeg >/dev/null || { echo "✗ Falta ffmpeg"; exit 1; }

extract() { # $1 vídeo  $2 nº fotogramas  $3 carpeta
  local dur fps
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
  fps=$(awk -v n="$2" -v d="$dur" 'BEGIN { printf "%.5f", n / d }')
  mkdir -p "$3"
  ffmpeg -loglevel error -y -i "$1" -vf "fps=$fps" -frames:v "$2" "$3/%04d.png"
}

upscale() { # $1 carpeta
  if [[ "${UPSCALE:-0}" == "1" ]]; then
    if command -v realesrgan-ncnn-vulkan >/dev/null; then
      echo "→ Escalando x2 con Real-ESRGAN…"
      realesrgan-ncnn-vulkan -i "$1" -o "$1-up" -s 2 -n realesr-animevideov3 -f png >/dev/null
      rm -rf "$1" && mv "$1-up" "$1"
    else
      echo "! UPSCALE=1 pero no encuentro realesrgan-ncnn-vulkan; sigo sin escalar."
    fi
  fi
}

echo "→ Escritorio: $N_DESK fotogramas"
extract "$IN" "$N_DESK" "$TMP/desk"
upscale "$TMP/desk"
rm -rf "$OUT/desktop" && mkdir -p "$OUT/desktop"
ffmpeg -loglevel error -y -i "$TMP/desk/%04d.png" \
  -vf "scale=${DESK_W}:-2:flags=lanczos" -c:v libwebp -quality "$Q_DESK" -compression_level 6 \
  "$OUT/desktop/%04d.webp"

echo "→ Móvil: $N_MOB fotogramas"
if [[ -n "${MOBILE_VIDEO:-}" ]]; then
  extract "$MOBILE_VIDEO" "$N_MOB" "$TMP/mob"
  upscale "$TMP/mob"
  MOB_VF="scale=${MOB_W}:-2:flags=lanczos"
else
  extract "$IN" "$N_MOB" "$TMP/mob"
  upscale "$TMP/mob"
  # Recorte vertical 9:16 centrado
  MOB_VF="crop='min(iw,ih*9/16)':ih,scale=${MOB_W}:-2:flags=lanczos"
fi
rm -rf "$OUT/mobile" && mkdir -p "$OUT/mobile"
ffmpeg -loglevel error -y -i "$TMP/mob/%04d.png" -vf "$MOB_VF" \
  -c:v libwebp -quality "$Q_MOB" -compression_level 6 "$OUT/mobile/%04d.webp"

echo "→ Pósters"
ffmpeg -loglevel error -y -i "$TMP/desk/0001.png" -vf "scale=${DESK_W}:-2:flags=lanczos" -c:v libwebp -quality 82 "$OUT/poster.webp"
ffmpeg -loglevel error -y -i "$TMP/mob/0001.png" -vf "$MOB_VF" -c:v libwebp -quality 80 "$OUT/poster-mobile.webp"

DW=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0:s=x "$OUT/poster.webp")
echo
echo "✓ Listo: $OUT"
du -sh "$OUT/desktop" "$OUT/mobile" | sed 's/^/   /'
echo "   Póster escritorio: $DW"
echo
echo "Pega esto en la página:"
cat <<SNIPPET
<ScrollSequence
  id="$SCENE"
  desktop={{ src: '/frames/$SCENE/desktop/{i}.webp', count: $N_DESK }}
  mobile={{ src: '/frames/$SCENE/mobile/{i}.webp', count: $N_MOB }}
  poster="/frames/$SCENE/poster.webp"
  posterMobile="/frames/$SCENE/poster-mobile.webp"
  posterAlt="DESCRIBE LA ESCENA"
  posterWidth={${DW%x*}} posterHeight={${DW#*x}}
>
  <div data-from="0" data-to="0.35">…</div>
</ScrollSequence>
SNIPPET
