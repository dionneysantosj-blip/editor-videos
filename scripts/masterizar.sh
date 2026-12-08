#!/usr/bin/env bash
# Masterização final: normaliza o áudio do render para -14 LUFS integrado, pico -1 dBTP
# (padrão YouTube/Reels/TikTok) em duas passadas, sem tocar no vídeo.
# Uso: scripts/masterizar.sh out/video.mp4 [out/video-final.mp4]
set -euo pipefail
IN="$1"; OUT="${2:-${IN%.*}-final.mp4}"
J=$(ffmpeg -hide_banner -i "$IN" -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import sys,json;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -hide_banner -v error -y -i "$IN" -c:v copy \
  -af "loudnorm=I=-14:TP=-1:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" \
  -ar 48000 -c:a aac -b:a 256k -movflags +faststart "$OUT"
echo "master: $OUT"
ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
