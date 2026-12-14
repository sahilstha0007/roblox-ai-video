# Blocky Hero — a Roblox-style video made with roblox-ai-skills

Installed skills: https://github.com/SyphoDev-yt/roblox-ai-skills (18 skills + 7 agents into `~/.claude/skills`).

This repo renders one short animated video (12s, 1280x720):

**"Blocky Hero saves the city"** — a blocky hero runs through Blocky City, escapes rising lava,
grabs gems, defeats the giant Blocky Boss, and saves the city. Storyboard + beats follow the
`roblox-cutscene` skill (value change, held beats, impact hits), drawn as a Roblox-style
side-scroller because Roblox Studio is not available in CI.

## Render locally

```bash
pip install -r requirements.txt
sudo apt install ffmpeg   # or your package manager
python3 src/render.py --out out/blocky-hero.mp4
```

Preview 12 frames only: `python3 src/render.py --limit 12`

## Render on GitHub Actions

Push to `main` or run **Actions → Render Roblox Video → Run workflow**.
The `blocky-hero-video` artifact contains `blocky-hero.mp4`.
