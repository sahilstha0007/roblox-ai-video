#!/usr/bin/env bash
# Render ep08_napkin_money.mp4 from the committed voice take (audio/vo.wav).
# Same script runs locally (WSL) and in GitHub Actions: mix -> shots -> mux.
#   bash render.sh            full render
#   AUDIO_ONLY=1 bash render.sh   remix sound only (reuses silent.mp4)
set -euo pipefail
cd "$(dirname "$0")"
WORKERS="${WORKERS:-4}"
PY="${PY:-python3}"

echo "== music + sfx mix"
"$PY" audio.py

if [ "${AUDIO_ONLY:-0}" != "1" ] || [ ! -f silent.mp4 ]; then
  echo "== rendering shots with $WORKERS workers"
  rm -rf seg; mkdir -p seg
  N=$(grep -c "SHOTS.push" web/shots.js)
  pids=()
  for ((w = 0; w < WORKERS; w++)); do
    ids=""; for ((i = w; i < N; i += WORKERS)); do ids="${ids:+$ids,}$i"; done
    [ -n "$ids" ] && { node tools/render.js segments "$ids" > "seg/log$w.txt" 2>&1 & pids+=($!); }
  done
  for p in "${pids[@]}"; do wait "$p" || true; done
  if [ "$(ls seg/shot_??.mp4 2>/dev/null | wc -l)" -ne "$N" ]; then
    echo "== SEGMENT LOGS =="; for f in seg/log*.txt; do echo "--- $f"; cat "$f"; done
    exit 1
  fi
  for f in seg/shot_??.mp4; do echo "file '$PWD/$f'"; done > seg/list.txt
  ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4
fi

echo "== final mux"
ffmpeg -v error -y -i silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy \
  -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "ep08_napkin_money.part.mp4"
mv ep08_napkin_money.part.mp4 ep08_napkin_money.mp4
echo "done: ep08_napkin_money.mp4"
