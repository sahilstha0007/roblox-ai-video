# Ford Doubled Wages to $5 a Day

Stick-figure money fable #10: 1914 and the five-dollar day. (1080x1920, ~31-37s). Episode in the stick-figure money fable series
(see `../brothers-10000/` and `../stick-neighbours/`).

- `script.json` — voiceover script (Kokoro `am_michael` take in `audio/vo.wav`)
- `web/shots.js` — shots timed to the voice; `web/words.js`/`warp.js` are the
  generated word timings (committed so CI needs no voice models)
- `audio.py` — synthesised SFX + music mix from `audio/vo.wav`
- `render.sh` — mix → render shots (Playwright/Chromium) → mux with FFmpeg

## Render locally

```bash
bash render.sh
```

## Render with GitHub Actions

Lives in the `roblox-ai-video` repo under `ep10-ford-wages/`. Workflow
`../.github/workflows/render-ep10.yml` renders `ep10_ford_wages.mp4` and
uploads it as a workflow artifact. Runs on pushes touching `ep10-ford-wages/**`,
or manually via "Run workflow".

```powershell
gh run watch -R sahilstha0007/roblox-ai-video
gh run download -R sahilstha0007/roblox-ai-video --name ep10-ford-wages
```
