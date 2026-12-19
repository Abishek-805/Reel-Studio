---
videomd: 1
name: proof
description: 'Rejected Antigravity V3 silent proof attempting 016/017 house style with YoungBoyCharacter holding tiny pepper, annotated TRPV1 comparison, and head profile. Made with (inferred): code / template render 80%, AI-generated video 20% (to confirm)'
source:
  file: proof.mp4
  sha256: dc5ddaa6f053de48ef3ff7ad3f61076c728212f801e410ab94709fff9e95d5b2
  duration: 25.0
  size: 1080x1920
  fps: 30.0
  aspect: '9:16'
shots: 6
lang: en
made_mix:
  code_render: 0.8
  ai_video: 0.2
confidence: 0.844
readers:
- tools
- agent
open_questions: 1
generator:
  name: rea-video
  version: 0.1.0
---

# proof.mp4

**Verdict** (inferred): Mixed production: code / template render 80% + AI-generated video 20%
**What it says**: Rejected Antigravity V3 silent proof attempting 016/017 house style with YoungBoyCharacter holding tiny pepper, annotated TRPV1 comparison, and head profile.
**Narrative**: #01 grab attention → #02 set the scene → #03 add information → #04 show evidence → #05 add information → #06 deliver the conclusion
**Made with** (inferred, by duration): code / template render 80%, AI-generated video 20% (to confirm)
**Remake**: 1 AI video shot → 1 generation unit, 1 MiniMax H3 / H3 Max call; code render / screen capture 5 shots → 1 code project (2 parts)

## Next steps

- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in code by a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series), optionally on HyperFrames or Remotion, from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- Shot #2 (3.5–8.5s): Tools say AI-generated video, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-…

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 640 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 345 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 215 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 18 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 366 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/remake.md | 3947 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 729 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 25017 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
