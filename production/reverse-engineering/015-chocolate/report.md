# How this video was made: YouTube.mp4

**In one line**: Explains chocolate tempering: careful cooling aligns cocoa butter crystals so the bar snaps at room temperature yet melts cleanly at mouth warmth.
**How it was made**: Mixed production: code / template render 100%

- 0:38 · vertical 9:16 · 8 shots, 4.8s each on average
- Confidence 91%, based on: tool measurements + antigravity reviewed 8 shots
- ⚠️ 3 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **The hook**: 0.0-3.9s contrasts a crisp segmented chocolate bar snapping at room air then softening on an open warm tongue.
- Disordered vs tempered crystal lattice (8.4-21.5s): scrambled diamond crystals re-align neatly into orderly golden blocks after temperature control cue.
- Tactile melt contrast + Boy bridge (26.7-38.0s): glossy chocolate drips down silver spoon followed by pink ice-cream cone teaser.

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 8 shots (100%) | screen recording / motion graphics in code |
| **Packaging** | Stickers / GIFs: animated sticker / GIF ×2, static sticker / image ×1; Possible SFX hits (unconfirmed signal candidates) on: sticker in ×3 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice, music (122 BPM, to confirm), 9 sound effects | music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

- The narrative line below comes from reading each shot; the lines were not transcribed separately, subtitle text is under “Packaging layer”

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–2.2s | #1 | grab attention | Segmented 6-square cocoa bar poses snap-vs-melt puzzle. |
| 2.2–3.9s | #2 | set the scene | Single chocolate square sits squarely on pink tongue inside open lips. |
| 3.9–8.4s | #3 | add information | Split cocoa bean reveals fat source behind texture. |
| 8.4–21.5s | #4 | show evidence | Disordered cocoa fat blocks organize under controlled thermometer heat into rigid crystal grid. |
| 21.5–26.7s | #5, #6 | add information | Aligned crystal bar cracks firmly to demonstrate snap strength. → Back inside warm mouth, ordered fat crystal structure warms toward melt. |
| 26.7–31.1s | #7 | deliver the conclusion | Silver spoon pours smooth silky liquid chocolate ribbon onto dark puddle. |
| 31.1–38.0s | #8 | call to action | Strawberry waffle cone appears cleanly ('Next, why does ice cream give you brain freeze?') + Subscribe CTA. |

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 2.2s | grab attention: Segmented 6-square cocoa bar poses snap-vs-m… | Segmented 6-square cocoa bar poses snap-vs-melt puzzle. | smooth move |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:02.2 · 1.8s | set the scene: Single chocolate square sits squarely on pink… | Single chocolate square sits squarely on pink tongue inside … | static |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:03.9 · 4.5s | add information: Split cocoa bean reveals fat source behind … | Split cocoa bean reveals fat source behind texture. | static |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:08.4 · 13.0s | show evidence: Disordered cocoa fat blocks organize under co… | Disordered cocoa fat blocks organize under controlled thermo… | static |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:21.5 · 2.6s | add information: Aligned crystal bar cracks firmly to demons… | Aligned crystal bar cracks firmly to demonstrate snap streng… | static |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:24.0 · 2.6s | add information: Back inside warm mouth, ordered fat crystal… | Back inside warm mouth, ordered fat crystal structure warms … | static |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:26.7 · 4.4s | deliver the conclusion: Silver spoon pours smooth silky liqu… | Silver spoon pours smooth silky liquid chocolate ribbon onto… | static (subject moves) |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:31.1 · 6.9s | call to action: Strawberry waffle cone appears cleanly ('Nex… | Strawberry waffle cone appears cleanly ('Next, why does ice … | static |

## Cast, scenes and props

- **Visual style**: Procedural 2D SVG/Canvas illustration.

- No cast extracted this time (needs AI image reading)

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Teal bench backdrop, oral cavity & crystal tray | Full film | Deep teal atmospheric lab backdrop pairing rich dark espresso chocolate tones with coral mouth warmth. | #1–#8 |

**Props / products / logos**

- Segmented bar, crystal grid tray & strawberry cone (shots #1, #2, #4–#8): Clean transition from 014 lab table into 016 cone bridge.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- Stickers / GIFs: animated sticker / GIF ×2, static sticker / image ×1
- Possible SFX hits (unconfirmed signal candidates) on: sticker in ×3

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 13.70–17.70s | animated sticker / GIF | x20% y69% w55% h9% | animated | confirmed (appears and disappears mid-shot) | ![sticker_01](packaging/sticker_01.jpg) |
| 32.20–34.20s | animated sticker / GIF | x20% y71% w55% h6% | animated | confirmed (appears and disappears mid-shot) | ![sticker_03](packaging/sticker_03.jpg) |
| 36.80–37.90s | static sticker / image | x30% y69% w30% h9% | static | confirmed | ![sticker_05](packaging/sticker_05.jpg) |
- 2 more things that pop up in the picture were not counted as stickers (elements appear on their own in 3D / animation / layout shots)

- Remake: find matching stickers and GIFs in an asset library

## Sound

**Voice**

- male-leaning
- Source: to confirm
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window; follow each line's delivery in the script, add tone tags only on the lines where the emotion turns, and write lines the way they are spoken (pauses, fillers), not as written copy

**Music**

- Tempo: 122 BPM; F major; ending: ends_with_video
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (9)

| Time | Listen | Type | Description | On screen |
|---|---|---|---|---|
| 4.71s | [listen](sfx/sfx_01.wav) | ding | — | cut |
| 10.52s | [listen](sfx/sfx_02.wav) | ding | — | — |
| 13.78s | [listen](sfx/sfx_03.wav) | pop | animated sticker / GIF appears | animated sticker / GIF appears |
| 19.32s | [listen](sfx/sfx_04.wav) | whoosh | — | — |
| 31.61s | [listen](sfx/sfx_05.wav) | whoosh | — | — |
| 32.22s | [listen](sfx/sfx_06.wav) | ding | animated sticker / GIF appears | animated sticker / GIF appears |
| 33.10s | [listen](sfx/sfx_07.wav) | ding | animated sticker / GIF appears | — |
| 33.44s | [listen](sfx/sfx_08.wav) | pop | — | — |
| 36.71s | [listen](sfx/sfx_09.wav) | whoosh | static sticker / image appears | static sticker / image appears |

- Remake: take a similar effect from your editor's library and place it at that time

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -18.1 dBFS, peak -2.9 dBFS
- each clip carries its own sound (background jumps 19.5dB at cuts vs 8.7dB within shots)
- Voice on 62% of the duration, pitch about 138.7Hz
- Voice source: to confirm (TTS voice-over 43%, human recording 43%, native dialogue from the AI video model 14%)
- tempo may also be 60.8/243.2 BPM; music on 79% of the duration (0.0–37.44s); section changes at 20.5s, 28.0s; 14% of cuts land on a beat (chance: about 23%)
- Music source: to confirm (stock library music 52%, AI-generated music 30%, well-known song 17%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.09): a regular "voice-over + music bed" video
  - Music and video end together: edited to length or custom-made (either source possible, weak evidence)
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Effects source: added in post from an SFX library / editor (added in post from an SFX library / editor 57%, generated with the picture by the video model (native audio) 29%, location sound 14%)

</details>

## Open questions

- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were picked off the mix where the sound jumps, so plosives and drum hits can be counted too. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (52%); how to check is under “Sound”
- voice source to confirm: most likely TTS voice-over (43%); how to check is under “Sound”

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 7 steps as the original (narrative line under “Content and structure”)
2. **Voice**: where the original voice comes from is to confirm; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 122 BPM, F major)
6. **Sound effects**: 9; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#8 (0.0–38.0s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- procedural colour field: GLSL fragment shader (fractal / noise / plasma) via Three.js ShaderMaterial or a WebGL canvas, time passed as a uniform each frame
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–2.2s | vector shapes | Segmented 6-square cocoa bar poses snap-vs-melt puzzle. | static frame, elements move inside it | ground #0b3348 · #1a4d5b #23636c #241928 #337d7f · drawn #a95837 #30777a #09121e #b8c0b5 | — |
| #2 | 2.2–3.9s | procedural colour field | Single chocolate square sits squarely on pink tongue inside open lips. | static | ground #be6650 · #d98969 #ca775a #b73c5e #5b1b2d · drawn #571d2b #a32b52 #f9f0df | — |
| #3 | 3.9–8.4s | vector shapes | Split cocoa bean reveals fat source behind texture. | static | ground #0b3348 · #174959 #235f68 #327c7e #24192a · drawn #c16c3f #5f9f73 #09121e #edd592 | — |
| #4 | 8.4–21.5s | gradients / colour fields | Disordered cocoa fat blocks organize under controlled thermometer heat into rigid crystal grid. | static | ground #5f202c · #753331 #8b4636 #a15a3b #bb6e3c · drawn #d07f3f #f6c070 #fcf2c3 | — |
| #5 | 21.5–24.0s | vector shapes | Aligned crystal bar cracks firmly to demonstrate snap strength. | static | ground #0b3348 · #225c68 #194858 #2f787c #251828 · drawn #ac5c3b #3a7d81 #08121e | — |
| #6 | 24.0–26.7s | procedural colour field | Back inside warm mouth, ordered fat crystal structure warms toward melt. | static | ground #bf6950 · #cf7c5e #e39473 #5c202e #9e384a · drawn #631e2d #431b28 #a73155 #f4ddc7 | — |
| #7 | 26.7–31.1s | vector shapes | Silver spoon pours smooth silky liquid chocolate ribbon onto dark puddle. | static frame, elements move inside it | ground #0b3348 · #184a5a #25616a #398185 #682822 · drawn #508c92 #bcd5d7 #a45535 #09121e | — |
| #8 | 31.1–38.0s | vector shapes | Strawberry waffle cone appears cleanly ('Next, why does ice cream give you brain freeze?') + Subscribe CTA. | static | ground #0d3146 · #1d4f5d #2e6e75 #f5f4f2 #eec7c4 · drawn #f6d7d4 #e59654 #6c9e9f #0c141f | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #2 | 2.2–3.9s | #be674e | #712939, centre (0.51, 0.27), radius 0.35 | #581f2a #a93c4f #f6e3c7 | 53 | 0.03 0.32 0.89 0.74 | near still |
| scene_02 | #3 | 3.9–8.4s | #103347 | #a39560, centre (0.47, 0.37), radius 0.27 | #bf7a42 #16343b #dcdaaa | 55 | 0.14 0.18 0.75 0.73 | near still |
| scene_03 | #4 | 8.4–21.5s | #66252d | #b16942, centre (0.48, 0.26), radius 0.38 | #c6723d #f5bc71 #faf3c9 | 60 | 0.07 0.17 0.85 0.72 | near still |
| scene_04 | #6 | 24.0–26.7s | #be674e | #712939, centre (0.51, 0.28), radius 0.36 | #571f2b #a33251 #f6e6d3 | 67 | 0.03 0.32 0.89 0.74 | near still |
| scene_05 | #7 | 26.7–31.1s | #103347 | #497477, centre (0.50, 0.30), radius 0.41 | #558a8b #4a2c25 #c1d3ca | 60 | 0.13 0.14 0.95 0.74 | near still |
| scene_06 | #8 | 31.1–35.6s | #103347 | #e4a8aa, centre (0.46, 0.37), radius 0.27 | #eeccc4 #d99550 #0e1c26 | 52 | 0.13 0.21 0.76 0.74 | near still |
| scene_07 | #8 | 35.6–38.0s | #103347 | #e4a8aa, centre (0.47, 0.49), radius 0.35 | #f5f7f4 #efc5bb #d19451 | 69 | 0.14 0.23 0.77 0.76 | morphs in from the last scene |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–2.2s · 0 events</summary>

![#1 0.0–2.2s](shots/shot_001_strip.jpg)

- Ground #0b3348; other main colours #1a4d5b #23636c #241928 #337d7f; drawn layer #a95837 #30777a #09121e #b8c0b5
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–2.2s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 4%–100%, y 0%–58% · #276b72 · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 91%–96%, y 21%–24% · #2c4e57 · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 0%–20%, y 39%–58% · #315e65 · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 0%–6%, y 42%–46% · #2b4d57 · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 22%–73%, y 69%–75% · #0d1c29 · [crop](shots/shot_001_st_05.jpg)
- S6. never moves: shape / text block · x 29%–38%, y 69%–71% · #07121f · [crop](shots/shot_001_st_06.jpg)
- S7. never moves: shape / text block · x 40%–49%, y 69%–71% · #07121f · [crop](shots/shot_001_st_07.jpg)
- S8. never moves: shape / text block · x 51%–56%, y 69%–71% · #07121f · [crop](shots/shot_001_st_08.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 22% of the frame moves through the whole shot (x 0%–98%, y 8%–74%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details class="ref"><summary>Motion #2 2.2–3.9s · 1 events</summary>

![#2 2.2–3.9s](shots/shot_002_strip.jpg)

- Ground #be6650; other main colours #d98969 #ca775a #b73c5e #5b1b2d; drawn layer #571d2b #a32b52 #f9f0df
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 2.2–3.9s](shots/shot_002_elements.jpg)

- S1. never moves: shape / text block · x 33%–68%, y 76%–81% · #d48061 · [crop](shots/shot_002_st_01.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 13%–78%, y 41%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 2.30–2.63s · middle (x 31%–60%, y 36%–41%) · changes, moves rightward, linear · #611b2d · [crop](shots/shot_002_el_01.jpg)

</details>

<details class="ref"><summary>Motion #3 3.9–8.4s · 3 events</summary>

![#3 3.9–8.4s](shots/shot_003_strip.jpg)

- Ground #0b3348; other main colours #174959 #235f68 #327c7e #24192a; drawn layer #c16c3f #5f9f73 #09121e #edd592
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 3.9–8.4s](shots/shot_003_elements.jpg)

- S1. never moves: shape / text block · x 4%–100%, y 0%–58% · #27696e · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 88%–96%, y 21%–25% · #2e555e · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 36%–42%, y 30%–36% · #308887 · [crop](shots/shot_003_st_03.jpg)
- S4. never moves: shape / text block · x 0%–6%, y 42%–47% · #2b4d57 · [crop](shots/shot_003_st_04.jpg)
- S5. never moves: shape / text block · x 9%–16%, y 47%–52% · #315e64 · [crop](shots/shot_003_st_05.jpg)
- S6. never moves: shape / text block · x 0%–22%, y 54%–58% · #79bdbd · [crop](shots/shot_003_st_06.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 0%–100%, y 8%–74%), e.g. drifting gradients, particle flow, breathing glow
1. 4.80–6.07s · middle (x 9%–82%, y 21%–61%) · changes, moves rightward, linear · #716641 · [crop](shots/shot_003_el_01.jpg)
2. 8.40–8.47s · bottom left (x 16%–40%, y 69%–76%) · appears, instant · #0a1c2a · [crop](shots/shot_003_el_02.jpg)
3. 8.40–8.47s · bottom right (x 58%–78%, y 69%–76%) · appears, instant · #071220 · [crop](shots/shot_003_el_03.jpg)

</details>

<details class="ref"><summary>Motion #4 8.4–21.5s · 1 events</summary>

![#4 8.4–21.5s](shots/shot_004_strip.jpg)

- Ground #5f202c; other main colours #753331 #8b4636 #a15a3b #bb6e3c; drawn layer #d07f3f #f6c070 #fcf2c3
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 8.4–21.5s](shots/shot_004_elements.jpg)

- S1. never moves: shape / text block · x 3%–11%, y 39%–60% · #813c32 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 49%–53%, y 57%–59% · #291122 · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 25%–77%, y 75%–84% · #894335 · [crop](shots/shot_004_st_03.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 26% of the frame moves through the whole shot (x 4%–91%, y 22%–74%), e.g. drifting gradients, particle flow, breathing glow
1. 20.83–21.17s · bottom (x 18%–78%, y 68%–76%) · changes, moves leftward, ease-in · #914936 · [crop](shots/shot_004_el_01.jpg)

</details>

<details class="ref"><summary>Motion #5 21.5–24.0s · 3 events</summary>

![#5 21.5–24.0s](shots/shot_005_strip.jpg)

- Ground #0b3348; other main colours #225c68 #194858 #2f787c #251828; drawn layer #ac5c3b #3a7d81 #08121e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 21.5–24.0s](shots/shot_005_elements.jpg)

- S1. never moves: shape / text block · x 4%–100%, y 0%–58% · #286b71 · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 91%–96%, y 21%–22% · #2b4f58 · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 9%–18%, y 39%–53% · #215461 · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: shape / text block · x 0%–6%, y 42%–47% · #2b4d57 · [crop](shots/shot_005_st_04.jpg)
- S5. never moves: shape / text block · x 0%–20%, y 54%–58% · #7abebd · [crop](shots/shot_005_st_05.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 18% of the frame moves through the whole shot (x 0%–100%, y 8%–74%), e.g. drifting gradients, particle flow, breathing glow
1. 23.07–24.00s · middle (x 20%–82%, y 48%–64%) · changes, moves rightward, linear · #622922 · [crop](shots/shot_005_el_01.jpg)
2. 24.00–24.07s · bottom (x 47%–71%, y 69%–74%) · appears, instant · #08121f · [crop](shots/shot_005_el_02.jpg)
3. 24.00–24.07s · bottom left (x 24%–40%, y 70%–75%) · appears, instant · #091320 · [crop](shots/shot_005_el_03.jpg)

</details>

<details class="ref"><summary>Motion #6 24.0–26.7s · 0 events</summary>

![#6 24.0–26.7s](shots/shot_006_strip.jpg)

- Ground #bf6950; other main colours #cf7c5e #e39473 #5c202e #9e384a; drawn layer #631e2d #431b28 #a73155 #f4ddc7
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 24.0–26.7s](shots/shot_006_elements.jpg)

- S1. never moves: shape / text block · x 32%–68%, y 76%–81% · #d48061 · [crop](shots/shot_006_st_01.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 16%–76%, y 38%–76%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details class="ref"><summary>Motion #7 26.7–31.1s · 2 events</summary>

![#7 26.7–31.1s](shots/shot_007_strip.jpg)

- Ground #0b3348; other main colours #184a5a #25616a #398185 #682822; drawn layer #508c92 #bcd5d7 #a45535 #09121e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 26.7–31.1s](shots/shot_007_elements.jpg)

- S1. never moves: shape / text block · x 91%–100%, y 13%–18% · #8098a5 · [crop](shots/shot_007_st_01.jpg)
- S2. never moves: shape / text block · x 89%–96%, y 21%–24% · #385b61 · [crop](shots/shot_007_st_02.jpg)
- S3. never moves: shape / text block · x 0%–6%, y 42%–46% · #2b4d57 · [crop](shots/shot_007_st_03.jpg)
- [crop L1](shots/shot_007_ly_01.jpg) [crop L2](shots/shot_007_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 0%–96%, y 8%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 26.73–27.33s · middle (x 33%–64%, y 52%–58%) · changes, moves downward, linear · #61221f · [crop](shots/shot_007_el_01.jpg)
2. 28.20–31.00s · bottom (x 36%–60%, y 69%–76%) · changes, ease-in-out · #0f2e43 · [crop](shots/shot_007_el_02.jpg)

</details>

<details class="ref"><summary>Motion #8 31.1–38.0s · 2 events</summary>

![#8 31.1–38.0s](shots/shot_008_strip.jpg)

- Ground #0d3146; other main colours #1d4f5d #2e6e75 #f5f4f2 #eec7c4; drawn layer #f6d7d4 #e59654 #6c9e9f #0c141f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#8 31.1–38.0s](shots/shot_008_elements.jpg)

- S1. never moves: shape / text block · x 0%–100%, y 0%–58% · #276b72 · [crop](shots/shot_008_st_01.jpg)
- S2. never moves: shape / text block · x 89%–96%, y 20%–24% · #2e515a · [crop](shots/shot_008_st_02.jpg)
- S3. never moves: shape / text block · x 33%–38%, y 30%–36% · #fec4c0 · [crop](shots/shot_008_st_03.jpg)
- S4. never moves: shape / text block · x 27%–31%, y 38%–40% · #fdb5b9 · [crop](shots/shot_008_st_04.jpg)
- S5. never moves: shape / text block · x 0%–6%, y 42%–46% · #2b4d57 · [crop](shots/shot_008_st_05.jpg)
- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 0%–100%, y 8%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 31.13–31.93s · middle (x 24%–69%, y 19%–63%) · changes, moves downward, linear · #e8959d · [crop](shots/shot_008_el_01.jpg)
2. 35.47–35.67s · bottom (x 11%–78%, y 62%–78%) · appears, slides leftward, linear · #f9f7f4 · [crop](shots/shot_008_el_02.jpg)

</details>

### Edit

- Cut in the order and lengths of the shot list
- Approach: Explains chocolate tempering: careful cooling aligns cocoa butter crystals so the bar snaps at room temperature yet melts cleanly at mouth warmth.
- Rhythm: 4.8s per shot; transitions cut×6, jump cut×1

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:02.167 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Segmented 6-square cocoa bar poses snap-vs-melt puzzle.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 015-chocolate shot_001: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/015-chocolate/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 76%, 3D render 10%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 41% flat colour blocks, 95% of pixels use only 40 colours, 33% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 015-chocolate: Segmented 6-square cocoa bar poses snap-vs-melt puzzle.
  - Image-to-video motion prompt: Segmented 6-square cocoa bar poses snap-vs-melt puzzle.
  - Full video prompt: Segmented 6-square cocoa bar poses snap-vs-melt puzzle.

</details>

<details class="ref"><summary>#2 00:02.167–00:03.933 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Single chocolate square sits squarely on pink tongue inside open lips.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 015-chocolate shot_002: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/015-chocolate/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 90%, 3D render 2%, 2D animation 2% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is procedural rainbow colour fields (fractal / shader) with almost no material texture (7% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 36% flat colour blocks, 95% of pixels use only 45 colours, 31% axis-aligned edges
  - 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics
  - Per-frame sharpness oscillates periodically (period None frames, correlation 0.00) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 015-chocolate: Single chocolate square sits squarely on pink tongue inside open lips.
  - Image-to-video motion prompt: Single chocolate square sits squarely on pink tongue inside open lips.
  - Full video prompt: Single chocolate square sits squarely on pink tongue inside open lips.

</details>

<details class="ref"><summary>#3 00:03.933–00:08.433 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Split cocoa bean reveals fat source behind texture.
- Motion beats within the shot: 4.73s
- [antigravity review] Inspected storyboard.jpg / shot sheet for 015-chocolate shot_003: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/015-chocolate/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 86%, 3D render 3%, 2D animation 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 63% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - Rendered texture: 45% flat colour blocks, 95% of pixels use only 44 colours, 24% axis-aligned edges
  - 99% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 015-chocolate: Split cocoa bean reveals fat source behind texture.
  - Image-to-video motion prompt: Split cocoa bean reveals fat source behind texture.
  - Full video prompt: Split cocoa bean reveals fat source behind texture.

</details>

<details class="ref"><summary>#4 00:08.433–00:21.467 · code / template render + code / editor overlays (animated sticker / GIF)</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Disordered cocoa fat blocks organize under controlled thermometer heat into rigid crystal grid.
- Motion beats within the shot: 13.03s, 13.67s, 17.73s, 18.17s, 19.87s
- [antigravity review] Inspected storyboard.jpg / shot sheet for 015-chocolate shot_004: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/015-chocolate/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 80%, 3D render 5%, AI-generated video 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (11% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 20% flat colour blocks, 95% of pixels use only 61 colours, 18% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 015-chocolate: Disordered cocoa fat blocks organize under controlled thermometer heat into rigid crystal grid.
  - Image-to-video motion prompt: Disordered cocoa fat blocks organize under controlled thermometer heat into rigid crystal grid.
  - Full video prompt: Disordered cocoa fat blocks organize under controlled thermometer heat into rigid crystal grid.

</details>

<details class="ref"><summary>#5 00:21.467–00:24.033 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Aligned crystal bar cracks firmly to demonstrate snap strength.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 015-chocolate shot_005: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/015-chocolate/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 77%, 3D render 10%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 42% flat colour blocks, 95% of pixels use only 39 colours, 30% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 015-chocolate: Aligned crystal bar cracks firmly to demonstrate snap strength.
  - Image-to-video motion prompt: Aligned crystal bar cracks firmly to demonstrate snap strength.
  - Full video prompt: Aligned crystal bar cracks firmly to demonstrate snap strength.

</details>

<details class="ref"><summary>#6 00:24.033–00:26.667 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Picture: Back inside warm mouth, ordered fat crystal structure warms toward melt.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 015-chocolate shot_006: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/015-chocolate/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 91%, 2D animation 2%, 3D render 2% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 59% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - The picture is procedural rainbow colour fields (fractal / shader) with almost no material texture (8% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 36% flat colour blocks, 95% of pixels use only 45 colours, 32% axis-aligned edges
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 015-chocolate: Back inside warm mouth, ordered fat crystal structure warms toward melt.
  - Image-to-video motion prompt: Back inside warm mouth, ordered fat crystal structure warms toward melt.
  - Full video prompt: Back inside warm mouth, ordered fat crystal structure warms toward melt.

</details>

<details class="ref"><summary>#7 00:26.667–00:31.067 · code / template render</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Picture: Silver spoon pours smooth silky liquid chocolate ribbon onto dark puddle.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 015-chocolate shot_007: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/015-chocolate/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 83%, 3D render 4%, AI-generated video 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 43% flat colour blocks, 95% of pixels use only 50 colours, 27% axis-aligned edges
  - 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 015-chocolate: Silver spoon pours smooth silky liquid chocolate ribbon onto dark puddle.
  - Image-to-video motion prompt: Silver spoon pours smooth silky liquid chocolate ribbon onto dark puddle.
  - Full video prompt: Silver spoon pours smooth silky liquid chocolate ribbon onto dark puddle.

</details>

<details class="ref"><summary>#8 00:31.067–00:38.000 · code / template render + code / editor overlays (animated sticker / GIF, static sticker)</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- Picture: Strawberry waffle cone appears cleanly ('Next, why does ice cream give you brain freeze?') + Subscribe CTA.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 015-chocolate shot_008: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/015-chocolate/Film.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 85%, 3D render 3%, AI-generated video 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 41% flat colour blocks, 95% of pixels use only 36 colours, 26% axis-aligned edges
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 015-chocolate: Strawberry waffle cone appears cleanly ('Next, why does ice cream give you brain freeze?') + Subscribe CTA.
  - Image-to-video motion prompt: Strawberry waffle cone appears cleanly ('Next, why does ice cream give you brain freeze?') + Subscribe CTA.
  - Full video prompt: Strawberry waffle cone appears cleanly ('Next, why does ice cream give you brain freeze?') + Subscribe CTA.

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
