---
videomd: 1
name: vid-20261215-054435-440
description: 'Presenter-led motion design with inset media and highlighted phrases; Presenter-led motion design with inset media and highlighted phrases Made with (inferred): 2D animation 86% (to confirm), code / template render 14%'
source:
  file: VID_20261215_054435_440.mp4
  duration: 68.367
  size: 1080x1920
  fps: 30.0
  aspect: '9:16'
shots: 14
lang: en
made_mix:
  anim_2d: 0.8581
  code_render: 0.1419
confidence: 0.727
readers:
- tools
- agent
open_questions: 11
generator:
  name: rea-video
  version: 0.1.0
---

# VID_20261215_054435_440.mp4

**Verdict** (inferred): Mixed production: live action or AI, to confirm 86% + code / template render 14%; overlays: animated sticker / GIF, static graphics (composited in code / an editor); audio: voice + 14 possible sound effects (unconfirmed signal candidates); packaging: stickers / GIFs ×3
**Made with** (inferred, by duration): 2D animation 86% (to confirm), code / template render 14%
**Remake**: 10 2D animation shots → 8 generation units, 8 MiniMax H3 / H3 Max calls; code render / screen capture 4 shots → 1 code project (2 parts)

## Next steps

- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in code by a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series), optionally on HyperFrames or Remotion, from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- Shot #1 (0.0–2.2s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #2 (2.2–6.2s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion g…
- Shot #6 (12.0–16.3s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion…
- Shot #7 (16.3–24.6s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion…
- Shot #8 (24.6–35.8s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion…
- Shot #9 (35.8–36.8s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion…
- Shot #10 (36.8–43.5s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motio…
- Shot #11 (43.5–52.5s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motio…
- 3 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 1151 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 87 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 49 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 374 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 802 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/packaging.md | 278 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 4808 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 535 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 48577 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
