# Both Brothers Got $10,000. Only One Retired.

Stick-figure money fable (1080x1920, ~38s), built from the Idea #1 in the
Atlas vault note "Stick-Figure Money Fables — 6 Teardowns and 12 Ideas".

- `script.json` — voiceover script (Kokoro `am_michael` take in `audio/vo.wav`)
- `web/shots.js` — 12 shots timed to the voice; `web/words.js`/`warp.js` are
  the generated word timings (committed so CI needs no voice models)
- `audio.py` — synthesised SFX + music mix from `audio/vo.wav`
- `render.sh` — mix → render shots (Playwright/Chromium) → mux with FFmpeg
- `tools/render.js` — shot renderer (from the stick-figure engine)

## Render locally

```bash
bash render.sh          # needs: python3+numpy/scipy/soundfile, node, ffmpeg,
                        #        playwright chromium (npx playwright install chromium)
```

## Render with GitHub Actions

This reel lives in the `roblox-ai-video` repo under `brothers-10000/`.
The workflow `../.github/workflows/render-brothers.yml` renders
`brothers-10000.mp4` and uploads it as a workflow artifact (no voice-model
download in CI — the take is committed). It runs on pushes touching
`brothers-10000/**`, or manually any time via "Run workflow".

```powershell
gh run watch            # in the roblox-ai-video repo, or open the Actions tab
gh run download --name brothers-10000   # grabs the mp4 artifact when done
```

## Retiming after a script change

Script changes need a new voice + alignment (Kokoro/sherpa models live in the
local WSL kit, not in CI): re-run TTS, `align.py`, then re-time `shots.js`
and the cues in `audio.py` to the new `audio/words_new.json` before committing.

On-screen chart figures are illustrative only — see the "EXAMPLE ONLY · NOT
FINANCIAL ADVICE" line in shot S10.
