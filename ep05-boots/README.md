# The $30 Boots That Cost More Than $100 Boots

Stick-figure money fable #5: the Sam Vimes boots theory of poverty economics. (1080x1920, ~31-37s). Episode in the stick-figure money fable series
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

Lives in the `roblox-ai-video` repo under `ep05-boots/`. Workflow
`../.github/workflows/render-ep05.yml` renders `ep05_boots.mp4` and
uploads it as a workflow artifact. Runs on pushes touching `ep05-boots/**`,
or manually via "Run workflow".

```powershell
gh run watch -R sahilstha0007/roblox-ai-video
gh run download -R sahilstha0007/roblox-ai-video --name ep05-boots
```
