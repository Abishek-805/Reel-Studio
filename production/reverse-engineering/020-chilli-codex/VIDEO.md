---
videomd: 1
name: youtube
description: 'Explains why chilli-infused ice cream still burns your mouth even straight from the freezer: capsaicin tricks heat-sensing TRPV1 channels into firing a burning signal to your brain. Made with (inferred): code / template render 85%, AI-generated video 15% (to confirm)'
source:
  file: YouTube.mp4
  sha256: 48020b0cfc52814ecfe6046d94744ca938a120fc62e46c3884fa870c3573f357
  duration: 30.6
  size: 1080x1920
  fps: 30.0
  aspect: '9:16'
shots: 7
lang: en
made_mix:
  code_render: 0.854
  ai_video: 0.146
confidence: 0.834
readers:
- tools
- agent
open_questions: 4
generator:
  name: rea-video
  version: 0.1.0
---

# YouTube.mp4

**Verdict** (inferred): Mixed production: code / template render 85% + AI-generated video 15%; overlays: static graphics, static sticker (composited in code / an editor); audio: voice + music 78.3BPM (to confirm, leaning stock library music) + 5 sound effects; packaging: stickers / GIFs ×2
**What it says**: Explains why chilli-infused ice cream still burns your mouth even straight from the freezer: capsaicin tricks heat-sensing TRPV1 channels into firing a burning signal to your brain.
**Narrative**: #01 grab attention → #02 set the scene → #03-04 add information → #05 show evidence → #06 add information → #07 deliver the conclusion
**Made with** (inferred, by duration): code / template render 85%, AI-generated video 15% (to confirm)
**Remake**: 1 AI video shot → 1 generation unit, 1 MiniMax H3 / H3 Max call; code render / screen capture 6 shots → 1 code project (2 parts)

## Next steps

- Remake: Capsule Cinema does the generation, assembly and checks. `rea-video remake <this dir>` hands over to it, does what can be done automatically and keeps the original elsewhere; `remake/status.md` says per shot what is left. Add incoming clips to `remake/mine.json` and run it again
- Code-rendered shots are best rebuilt in code by a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series), optionally on HyperFrames or Remotion, from the rhythm and key frames in `video/rhythm.md`; `rea-video code-remake <this dir>` only makes a quick draft for particles / data-visualisation pictures
- AI shots: prompts are in the generation units of `video/remake.md`; for automatic generation use Capsule Cinema: `scripts/remake_reference.py prepare <this dir>`, then `run <jobs.json> --dry-run` (paid: ask the user first)

## Open questions

- Shot #2 (5.3–9.8s): Tools say AI-generated video, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-…
- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were found on the separ…
- music source to confirm: most likely stock library music (52%); how to check is under “Sound”
- voice source to confirm: most likely TTS voice-over (43%); how to check is under “Sound”

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 728 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 408 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 522 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 689 | Sound · voice, music, sound effects, beats and sources
video/rhythm.md | 435 | Rhythm and key frames · when cuts and transitions happen, shot lengths, the change curve, key frames of each shot
video/packaging.md | 148 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 5611 | Remake plan · generation units, shoots, code builds, real material to collect, acting and emotion
video/shots/*.md | 842 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 37569 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
