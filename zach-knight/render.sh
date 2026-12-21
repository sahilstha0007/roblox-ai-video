#!/usr/bin/env bash
# Render zach_knight_armour.mp4: 4 parallel chunks (renderAt is stateless) -> concat -> mux+scale.
# Same script locally (Windows Chrome GPU) and in GitHub Actions (GL=swiftshader).
set -euo pipefail
cd "$(dirname "$0")"
FPS="${FPS:-30}"

read -r q1 q2 q3 <<< "$(python3 -c "import re; d=float(re.search(r'DURATION = ([0-9.]+)', open('src/shots.js').read()).group(1)); print(d/4, d/2, 3*d/4)")"
echo "== rendering chunks (quarters at $q1 $q2 $q3)"
node render.mjs video seg0.mp4 "$FPS" 0 "$q1" > seg0.log 2>&1 &
node render.mjs video seg1.mp4 "$FPS" "$q1" "$q2" > seg1.log 2>&1 &
node render.mjs video seg2.mp4 "$FPS" "$q2" "$q3" > seg2.log 2>&1 &
node render.mjs video seg3.mp4 "$FPS" "$q3" > seg3.log 2>&1 &
wait
for i in 0 1 2 3; do tail -2 "seg$i.log"; done

printf "file '%s/seg0.mp4'\nfile '%s/seg1.mp4'\nfile '%s/seg2.mp4'\nfile '%s/seg3.mp4'\n" "$PWD" "$PWD" "$PWD" "$PWD" > seg-list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg-list.txt -c copy silent.mp4

echo "== final mux (scale to 1080x1920)"
ffmpeg -y -i silent.mp4 -i audio/vo.wav -map 0:v -map 1:a \
  -vf scale=1080:1920:flags=lanczos -c:v libx264 -crf 17 -pix_fmt yuv420p \
  -af "apad,loudnorm=I=-14:TP=-1.5" -c:a aac -b:a 192k -shortest zach_knight_armour.mp4
echo "done: zach_knight_armour.mp4"
