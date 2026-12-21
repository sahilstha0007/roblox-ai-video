# Two Neighbours Bought the Same Car. One Got Rich.

Stick-figure money fable #2 (1080x1920, ~34s) — follow-up test video to
`../brothers-10000/` (Idea #7 in the Atlas vault note "Stick-Figure Money
Fables — 6 Teardowns and 12 Ideas").

- `script.json` — voiceover script (Kokoro `am_michael` take in `audio/vo.wav`)
- `web/shots.js` — 11 shots timed to the voice; `web/words.js`/`warp.js` are
  the generated word timings (committed so CI needs no voice models)
- `audio.py` — synthesised SFX + music mix from `audio/vo.wav`
- `render.sh` — mix → render shots (Playwright/Chromium) → mux with FFmpeg

## Render locally

```bash
bash render.sh          # needs: python3+numpy/scipy/soundfile, node, ffmpeg,
                        #        playwright chromium (npx playwright install chromium)
```

## Render with GitHub Actions

Lives in the `roblox-ai-video` repo under `stick-neighbours/`. Workflow
`../.github/workflows/render-neighbours.yml` renders `stick_neighbours.mp4`
and uploads it as a workflow artifact (no voice-model download in CI — the
take is committed). Runs on pushes touching `stick-neighbours/**`, or
manually via "Run workflow".

```powershell
gh run watch -R sahilstha0007/roblox-ai-video
gh run download -R sahilstha0007/roblox-ai-video --name stick-neighbours
```

Rental figures are illustrative only — see the "EXAMPLE ONLY · NOT
FINANCIAL ADVICE" line in shot S6.
