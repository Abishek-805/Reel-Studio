# How this video was made: YouTube.mp4

**In one line**: Explains why popcorn pops: water inside the starchy kernel turns to steam under heat until the hard hull bursts and molten starch puffs into foam.
**How it was made**: Mixed production: code / template render 100%

- 0:34 · vertical 9:16 · 3 shots, 11.5s each on average
- Confidence 90%, based on: tool measurements + antigravity reviewed 3 shots
- ⚠️ 2 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **The hook**: 0.0-5.2s poses 'Why does popcorn pop?' on a hopping kernel beside a giant fluffy puff inside a sunlit kitchen pan.
- Scale size puzzle (0-5s): tiny golden kernel juxtaposed with full puffed corn poses an intuitive storage mystery.
- Internal mechanism sequence (5.2-28.7s): liquid blue droplets turn to expanding steam bubbles with force arrows before hull cracks along jagged seams.

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 3 shots (100%) | screen recording / motion graphics in code |
| **Packaging** | Stickers / GIFs: static sticker / image ×3; Possible SFX hits (unconfirmed signal candidates) on: sticker in ×3 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice（TTS voice-over）, music (131 BPM, to confirm), 10 sound effects | voice: TTS voice-over; music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

- The narrative line below comes from reading each shot; the lines were not transcribed separately, subtitle text is under “Packaging layer”

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–5.2s | #1 | grab attention | Pose the size-and-jump question on the hopping kernel beside a giant popped flake in a skillet. |
| 5.2–28.7s | #2 | show evidence | Zoom inside the kernel hull to show water droplets heating into high-pressure steam pockets and bursting open. |
| 28.7–34.6s | #3 | call to action | Return to a striped bucket full of crisp puffed foam and trigger the Subscribe engagement card. |

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 5.2s | grab attention: Pose the size-and-jump question on the hoppi… | Pose the size-and-jump question on the hopping kernel beside… | static (subject moves) |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:05.2 · 23.5s | show evidence: Zoom inside the kernel hull to show water dro… | Zoom inside the kernel hull to show water droplets heating i… | static |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:28.7 · 5.9s | call to action: Return to a striped bucket full of crisp puf… | Return to a striped bucket full of crisp puffed foam and tri… | static |

## Cast, scenes and props

- **Visual style**: Procedural 2D SVG/Canvas illustration.

- No cast extracted this time (needs AI image reading)

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Sunlit kitchen stove pan & kernel cross-section | Full film | Warm sunlit window behind blue tiled wall, hanging pans, dark navy skillet, golden radial kernel shell. | #1–#3 |

**Props / products / logos**

- Corn kernel & popped foam cluster (shots #1–#3): Seamless morph from intact teardrop grain to burst shell and multi-lobed creamy puff.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- Stickers / GIFs: static sticker / image ×3
- Possible SFX hits (unconfirmed signal candidates) on: sticker in ×3

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 3.00–4.30s | static sticker / image | x10% y69% w75% h9% | static | confirmed (appears and disappears mid-shot) | ![sticker_02](packaging/sticker_02.jpg) |
| 10.30–12.70s | static sticker / image | x15% y69% w65% h9% | static | confirmed (appears and disappears mid-shot) | ![sticker_03](packaging/sticker_03.jpg) |
| 33.40–34.50s | static sticker / image | x30% y69% w30% h9% | static | confirmed | ![sticker_04](packaging/sticker_04.jpg) |
- 1 more things that pop up in the picture were not counted as stickers (elements appear on their own in 3D / animation / layout shots)

- Remake: find matching stickers and GIFs in an asset library

## Sound

**Voice**

- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Music**

- Tempo: 131 BPM; F major; ending: ends before the video
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (10)

| Time | Listen | Type | Description | On screen |
|---|---|---|---|---|
| 1.02s | [listen](sfx/sfx_01.wav) | whoosh | animated sticker / GIF appears | — |
| 3.13s | [listen](sfx/sfx_02.wav) | ding | static sticker / image appears | static sticker / image appears |
| 4.62s | [listen](sfx/sfx_03.wav) | whoosh | animated sticker / GIF disappears | — |
| 10.31s | [listen](sfx/sfx_04.wav) | whoosh | static sticker / image appears | static sticker / image appears |
| 14.20s | [listen](sfx/sfx_05.wav) | whoosh | — | — |
| 14.41s | [listen](sfx/sfx_06.wav) | ding | — | — |
| 16.57s | [listen](sfx/sfx_07.wav) | pop | — | — |
| 16.78s | [listen](sfx/sfx_08.wav) | ding | — | — |
| 19.85s | [listen](sfx/sfx_09.wav) | pop | — | — |
| 33.31s | [listen](sfx/sfx_10.wav) | whoosh | — | static sticker / image appears |

- Remake: take a similar effect from your editor's library and place it at that time

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -18.8 dBFS, peak -3.0 dBFS
- sound runs across cuts, laid in post as one bed (background changes 9.0dB at cuts vs 15.5dB within shots)
- Voice on 72% of the duration, pitch about 197.8Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- tempo may also be 65.4/261.7 BPM; music on 52% of the duration (2.5–30.95s); section changes at 17.0s, 21.5s, 27.0s; 0% of cuts land on a beat (chance: about 16%)
- Music source: to confirm (stock library music 60%, AI-generated music 20%, well-known song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.08): a regular "voice-over + music bed" video
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Effects source: added in post from an SFX library / editor (added in post from an SFX library / editor 57%, generated with the picture by the video model (native audio) 29%, location sound 14%)

</details>

## Open questions

- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were picked off the mix where the sound jumps, so plosives and drum hits can be counted too. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (60%); how to check is under “Sound”

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 3 steps as the original (narrative line under “Content and structure”)
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 131 BPM, F major)
6. **Sound effects**: 10; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#3 (0.0–34.6s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–5.2s | vector shapes | Pose the size-and-jump question on the hopping kernel beside a giant popped flake in a skillet. | static frame, elements move inside it | orange, white, blue | — |
| #2 | 5.2–28.7s | vector shapes | Zoom inside the kernel hull to show water droplets heating into high-pressure steam pockets and bursting open. | static | ground #021a2f · #1e3443 #0a243b #fdfae8 #f9e2b1 · drawn #f3a344 #f8cc8c #f9f4e1 #a06132 | — |
| #3 | 28.7–34.6s | vector shapes | Return to a striped bucket full of crisp puffed foam and trigger the Subscribe engagement card. | static | ground #0e1d2d · #cbb990 #f8eeda #213746 #c07a4e · drawn #faf6eb #f7e4bb #8b623f #bf9f6a | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #3 | 28.7–34.6s | #0f2836 | #e7d7b3, centre (0.34, 0.25), radius 0.42 | #fcf2d1 #c3a268 #946339 | 114 | 0.03 0.08 0.96 0.73 | near still |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–5.2s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #2 5.2–28.7s (wipe in) · 8 events</summary>

![#2 5.2–28.7s (wipe in)](shots/shot_002_strip.jpg)

- Ground #021a2f; other main colours #1e3443 #0a243b #fdfae8 #f9e2b1; drawn layer #f3a344 #f8cc8c #f9f4e1 #a06132
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 5.2–28.7s (wipe in)](shots/shot_002_elements.jpg)

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 19% of the frame moves through the whole shot (x 13%–78%, y 18%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 5.23–5.37s · top (x 0%–96%, y 0%–29%) · changes, moves leftward, instant · #60665f · [crop](shots/shot_002_el_01.jpg)
2. 18.97–24.57s · middle (x 24%–69%, y 59%–63%) · disappears, moves leftward, ease-in-out · #041b33 · [crop](shots/shot_002_el_02.jpg)
3. 21.03–21.10s · bottom (x 9%–84%, y 68%–78%) · disappears, instant · #040d19 · [crop](shots/shot_002_el_03.jpg)
4. 22.57–24.57s · middle (x 27%–84%, y 55%–65%) · disappears, unfolds downward (draw-on / grow / wipe), ease-in-out · #041b33 · [crop](shots/shot_002_el_04.jpg)
5. 23.10–23.17s · bottom (x 13%–82%, y 69%–75%) · disappears, instant · #050e1a · [crop](shots/shot_002_el_05.jpg)
6. 26.03–26.10s · bottom (x 16%–80%, y 69%–75%) · changes, instant · #041b31 · [crop](shots/shot_002_el_06.jpg)
7. 27.10–27.30s · bottom (x 31%–62%, y 69%–75%) · changes, ease-in-out · #554f30 · [crop](shots/shot_002_el_07.jpg)
8. 28.37–28.63s · bottom (x 0%–100%, y 69%–75%) · changes, moves leftward, ease-in · #2a323a · [crop](shots/shot_002_el_08.jpg)

</details>

<details class="ref"><summary>Motion #3 28.7–34.6s (dissolve in) · 2 events</summary>

![#3 28.7–34.6s (dissolve in)](shots/shot_003_strip.jpg)

- Ground #0e1d2d; other main colours #cbb990 #f8eeda #213746 #c07a4e; drawn layer #faf6eb #f7e4bb #8b623f #bf9f6a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 28.7–34.6s (dissolve in)](shots/shot_003_elements.jpg)

- S1. never moves: shape / text block · x 64%–70%, y 2%–8% · #113d51 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 64%–72%, y 10%–25% · #134153 · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: horizontal line · x 9%–40%, y 13%–15% · #e7c171 · [crop](shots/shot_003_st_03.jpg)
- S4. never moves: shape / text block · x 77%–80%, y 21%–25% · #294958 · [crop](shots/shot_003_st_04.jpg)
- S5. never moves: shape / text block · x 88%–92%, y 21%–26% · #2c4c5b · [crop](shots/shot_003_st_05.jpg)
- S6. never moves: shape / text block · x 93%–100%, y 45%–47% · #264454 · [crop](shots/shot_003_st_06.jpg)
- S7. never moves: shape / text block · x 87%–94%, y 71%–73% · #3b3030 · [crop](shots/shot_003_st_07.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 22%–69%, y 69%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 31.27–31.53s · top (x 31%–60%, y 19%–35%) · changes, linear · #fdebc2 · [crop](shots/shot_003_el_01.jpg)
2. 32.00–32.27s · bottom (x 9%–87%, y 62%–78%) · appears, slides leftward, linear · #f9f6f4 · [crop](shots/shot_003_el_02.jpg)

</details>

### Edit

- Cut in the order and lengths of the shot list
- Approach: Explains why popcorn pops: water inside the starchy kernel turns to steam under heat until the hard hull bursts and molten starch puffs into foam.
- Rhythm: 11.5s per shot; transitions dissolve×1, wipe×1

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 4.6–5.9s | #2 | wipe, 1.3s |
| 28.2–29.3s | #3 | dissolve, 1.1s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:05.167 · code / template render + code / editor overlays (static sticker)</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Pose the size-and-jump question on the hopping kernel beside a giant popped flake in a skillet.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 010-popcorn shot_001: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/010-popcorn/v11/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 75%, 3D render 8%, 2D animation 5% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 010-popcorn: Pose the size-and-jump question on the hopping kernel beside a giant popped flake in a skillet.
  - Image-to-video motion prompt: Pose the size-and-jump question on the hopping kernel beside a giant popped flake in a skillet.
  - Full video prompt: Pose the size-and-jump question on the hopping kernel beside a giant popped flake in a skillet.

</details>

<details class="ref"><summary>#2 00:05.167–00:28.667 · code / template render + code / editor overlays (static sticker)</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Zoom inside the kernel hull to show water droplets heating into high-pressure steam pockets and bursting open.
- Motion beats within the shot: 10.27s, 11.33s, 14.67s, 17.17s, 21.00s
- [antigravity review] Inspected storyboard.jpg / shot sheet for 010-popcorn shot_002: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/010-popcorn/v11/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 72%, 3D render 12%, 2D animation 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 54% flat colour blocks, 95% of pixels use only 55 colours, 13% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 010-popcorn: Zoom inside the kernel hull to show water droplets heating into high-pressure steam pockets and bursting open.
  - Image-to-video motion prompt: Zoom inside the kernel hull to show water droplets heating into high-pressure steam pockets and bursting open.
  - Full video prompt: Zoom inside the kernel hull to show water droplets heating into high-pressure steam pockets and bursting open.

</details>

<details class="ref"><summary>#3 00:28.667–00:34.600 · code / template render + code / editor overlays (static sticker)</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Return to a striped bucket full of crisp puffed foam and trigger the Subscribe engagement card.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 010-popcorn shot_003: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/010-popcorn/v11/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 81%, AI-generated video 4%, 3D render 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 53% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 010-popcorn: Return to a striped bucket full of crisp puffed foam and trigger the Subscribe engagement card.
  - Image-to-video motion prompt: Return to a striped bucket full of crisp puffed foam and trigger the Subscribe engagement card.
  - Full video prompt: Return to a striped bucket full of crisp puffed foam and trigger the Subscribe engagement card.

</details>

### Metadata clues

- Encoder: `Lavf61.7.100`
- renderer: Remotion

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
