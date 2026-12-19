---
videomd: 1
part: remake
tokens: 3090
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 142 BPM, F major)
6. **Sound effects**: 12; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**code render / screen capture 12 shots → 1 code project**

### Code composition

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#12 (0.0–36.0s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–1.5s | vector shapes | Glossy pink stick of gum lands on a dark candy-shop bench. | static | cyan, blue | — |
| #2 | 1.5–1.9s | vector shapes | Upper and lower molars clamp onto speckled sugary gum. | static frame, elements move inside it | white, purple | — |
| #3 | 1.9–2.4s | vector shapes | Molar compression flattens the chewy pink pad. | static frame, elements move inside it | white, purple | — |
| #4 | 2.4–4.1s | vector shapes | Chewing cycles between molars release golden flavor sparkles. | static frame, elements move inside it | white, purple | — |
| #5 | 4.1–14.0s | vector shapes | Macro slab exposes golden sugar blocks dissolving outward into teal saliva while wavy polymers stay put. | static | ground #0a1b33 · #133c55 #9e4571 #21627d #862250 · drawn #f1d1cd #e06b91 #3498ae #e4903b | — |
| #6 | 14.0–25.8s | gradients / colour fields | Isolated translucent gum base ribbon stretches laterally and snaps back cleanly. | static frame, elements move inside it | ground #051932 · #0a3048 #30a7c0 #1e7b98 #15526d · drawn #3cb5cb #f095ad #fad2d8 | — |
| #7 | 25.8–26.4s | vector shapes | Chewed polymer pad springs upward inside jaw cavity. | static frame, elements move inside it | white, purple | — |
| #8 | 26.4–27.2s | vector shapes | Molars compress sugar-free elastic gum cleanly. | static | white, purple | — |
| #9 | 27.2–27.8s | vector shapes | Gum rebounds elastically between teeth without fragmenting. | static frame, elements move inside it | white, purple | — |
| #10 | 27.8–28.5s | vector shapes | Final chew squeeze confirms resilient elasticity. | static | white, purple | — |
| #11 | 28.5–30.2s | vector shapes | Returns chewed gum strip to candy jar shop floor. | static | ground #041831 · #497983 #2c5362 #122d40 #72969b · drawn #6cacb2 #fc98b6 #d5dbdd #ccbe86 | — |
| #12 | 30.2–36.0s | vector shapes | Teases crisp red apple on wooden table ('Next, why do sliced apples turn brown?') + Subscribe CTA. | static | ground #12172d · #0f3641 #205556 #43222b #dbba82 · drawn #f1d39b #f9f5f3 #dca168 #9c8847 | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #6 | 14.0–23.0s | #091d34 | #ba7a9e, centre (0.50, 0.45), radius 0.47 | #f89bb3 #3dafc2 #fbd7dc | 110 | 0.19 0.14 0.86 0.72 | near still |
| scene_02 | #6 | 23.0–25.8s | #091d34 | #3ca5bd, centre (0.51, 0.46), radius 0.48 | #3ab2c6 #ee93a8 #fad9d9 | 70 | 0.01 0.14 0.90 0.72 | morphs in from the last scene, zoom in 1%/s, turns anticlockwise 0.8°/s |
| scene_03 | #12 | 30.2–33.7s | #0d2634 | #dbb781, centre (0.43, 0.40), radius 0.32 | #f1d7a2 #dca266 #908d48 | 163 | 0.15 0.20 0.81 0.72 | near still |
| scene_04 | #12 | 33.7–36.0s | #0d2634 | #d6ae77, centre (0.45, 0.50), radius 0.41 | #f8f7f3 #e8c88f #bc9350 | 150 | 0.14 0.21 0.76 0.75 | morphs in from the last scene |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–1.5s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #2 1.5–1.9s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #3 1.9–2.4s (wipe in) · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #4 2.4–4.1s (wipe in) · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #5 4.1–14.0s · 2 events**

- Ground #0a1b33; other main colours #133c55 #9e4571 #21627d #862250; drawn layer #f1d1cd #e06b91 #3498ae #e4903b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 8%–20%, y 13%–15% · #c9a368 · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 24%–29%, y 13%–15% · #a29391 · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 36%–40%, y 13%–15% · #a9afbb · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: shape / text block · x 93%–100%, y 44%–72% · #33aac2 · [crop](shots/shot_005_st_04.jpg)
- S5. never moves: shape / text block · x 4%–20%, y 66%–72% · #13495d · [crop](shots/shot_005_st_05.jpg)
- S6. never moves: shape / text block · x 73%–76%, y 69%–71% · #124559 · [crop](shots/shot_005_st_06.jpg)
- S7. never moves: shape / text block · x 80%–89%, y 69%–72% · #114357 · [crop](shots/shot_005_st_07.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 14% of the frame moves through the whole shot (x 0%–96%, y 24%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 4.13–7.00s · middle right (x 38%–100%, y 1%–70%) · changes, moves rightward, linear · #b54c69 · [crop](shots/shot_005_el_01.jpg)
2. 13.87–14.00s · bottom (x 20%–73%, y 69%–76%) · changes, instant · #102a39 · [crop](shots/shot_005_el_02.jpg)

**Motion #6 14.0–25.8s · 2 events**

- Ground #051932; other main colours #0a3048 #30a7c0 #1e7b98 #15526d; drawn layer #3cb5cb #f095ad #fad2d8
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 2%–22%, y 13%–32% · #196d8c · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 33%–38%, y 13%–21% · #2d4c68 · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: shape / text block · x 47%–78%, y 14%–33% · #17698a · [crop](shots/shot_006_st_03.jpg)
- S4. never moves: vertical line · x 93%–100%, y 14%–74% · #31a6bf · [crop](shots/shot_006_st_04.jpg)
- S5. never moves: shape / text block · x 36%–42%, y 22%–32% · #1d7797 · [crop](shots/shot_006_st_05.jpg)
- S6. never moves: shape / text block · x 2%–20%, y 50%–73% · #2f9fb6 · [crop](shots/shot_006_st_06.jpg)
- S7. never moves: shape / text block · x 36%–84%, y 50%–73% · #30a1b8 · [crop](shots/shot_006_st_07.jpg)
- S8. never moves: shape / text block · x 24%–33%, y 54%–69% · #2e98af · [crop](shots/shot_006_st_08.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 18%–76%, y 31%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 16.77–24.10s · top right (x 76%–96%, y 10%–29%) · changes, moves upward, ease-in-out · #1b4d65 · [crop](shots/shot_006_el_01.jpg)
2. 17.63–24.90s · top (x 24%–49%, y 0%–19%) · changes, moves rightward, linear · #172e47 · [crop](shots/shot_006_el_02.jpg)

**Motion #7 25.8–26.4s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #8 26.4–27.2s (wipe in) · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #9 27.2–27.8s (wipe in) · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #10 27.8–28.5s (wipe in) · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #11 28.5–30.2s · 0 events**

- Ground #041831; other main colours #497983 #2c5362 #122d40 #72969b; drawn layer #6cacb2 #fc98b6 #d5dbdd #ccbe86
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_011_ly_01.jpg) [crop L2](shots/shot_011_ly_02.jpg) · Continuous layer: 14% of the frame moves through the whole shot (x 9%–84%, y 28%–75%), e.g. drifting gradients, particle flow, breathing glow

**Motion #12 30.2–36.0s · 4 events**

- Ground #12172d; other main colours #0f3641 #205556 #43222b #dbba82; drawn layer #f1d39b #f9f5f3 #dca168 #9c8847
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 23%–31%, y 7%–9% · #183e44 · [crop](shots/shot_012_st_01.jpg)
- S2. never moves: shape / text block · x 91%–97%, y 23%–27% · #1e4048 · [crop](shots/shot_012_st_02.jpg)
1. 30.30–30.70s · middle (x 11%–78%, y 19%–59%) · changes, ease-out · #f3d496 · [crop](shots/shot_012_el_01.jpg)
2. 31.30–31.90s · middle (x 16%–73%, y 25%–57%) · changes, moves leftward, ease-in-out · #d8ac72 · [crop](shots/shot_012_el_02.jpg)
3. 33.43–33.63s · bottom (x 11%–78%, y 62%–78%) · appears, slides upward, linear · #f9f7f4 · [crop](shots/shot_012_el_03.jpg)
4. 34.70–34.83s · bottom (x 31%–60%, y 69%–75%) · changes, instant · #0a182c · [crop](shots/shot_012_el_04.jpg)
