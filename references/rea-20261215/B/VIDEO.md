---
videomd: 1
name: vid-20261215-054643-052
description: 'Presenter at desk directs attention to paired sound cards; Presenter at desk directs attention to paired sound cards Made with (inferred): live action 100%'
source:
  file: VID_20261215_054643_052.mp4
  duration: 13.167
  size: 720x1280
  fps: 30.0
  aspect: '9:16'
shots: 6
lang: en
made_mix:
  live_action: 1.0
confidence: 0.479
readers:
- tools
- agent
open_questions: 7
generator:
  name: rea-video
  version: 0.1.0
---

# VID_20261215_054643_052.mp4

**Verdict** (inferred): Mixed production: live action 100%; overlays: static graphics (composited in code / an editor); real material used: live footage (13.2s); audio: voice
**Made with** (inferred, by duration): live action 100%
**Remake**: live action 6 shots → 1 scene, 3 camera setups
**Real material to collect**: 6 shots (100% of the duration), list in `video/remake.md`

## Next steps

- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again

## Open questions

- Shot #1 (0.0–1.7s): live action at only 55% confidence, runner-up AI-generated video
- Shot #2 (1.7–3.3s): live action at only 44% confidence, runner-up AI-generated video
- Shot #3 (3.3–5.2s): live action at only 43% confidence, runner-up AI-generated video
- Shot #4 (5.2–7.1s): live action at only 43% confidence, runner-up AI-generated video
- Shot #5 (7.1–9.0s): live action at only 56% confidence, runner-up AI-generated video
- Shot #6 (9.0–13.2s): live action at only 47% confidence, runner-up AI-generated video
- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were picked off the mix…

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 599 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 87 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 50 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 169 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 288 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/look.md | 703 | Camera, lighting and editing · for filmed shots: framing, camera, lighting, kit
video/remake.md | 552 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 600 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 21190 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
