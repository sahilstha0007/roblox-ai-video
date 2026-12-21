# You Don't Have a Coffee Problem. You Have a Rent Problem.

Stick-figure money fable #6: the $5 coffee vs the big bills. (1080x1920, ~31-37s). Episode in the stick-figure money fable series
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

Lives in the `roblox-ai-video` repo under `ep06-coffee-rent/`. Workflow
`../.github/workflows/render-ep06.yml` renders `ep06_coffee_rent.mp4` and
uploads it as a workflow artifact. Runs on pushes touching `ep06-coffee-rent/**`,
or manually via "Run workflow".

```powershell
gh run watch -R sahilstha0007/roblox-ai-video
gh run download -R sahilstha0007/roblox-ai-video --name ep06-coffee-rent
```
