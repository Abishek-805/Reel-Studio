---
videomd: 1
part: remake
tokens: 4101
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 7 steps as the original (narrative line under “Content and structure”)
2. **Voice**: where the original voice comes from is to confirm; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 122 BPM, F major)
6. **Sound effects**: 9; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**code render / screen capture 8 shots → 1 code project**

### Code composition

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

**Motion #1 0.0–2.2s · 0 events**

- Ground #0b3348; other main colours #1a4d5b #23636c #241928 #337d7f; drawn layer #a95837 #30777a #09121e #b8c0b5
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 4%–100%, y 0%–58% · #276b72 · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 91%–96%, y 21%–24% · #2c4e57 · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 0%–20%, y 39%–58% · #315e65 · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 0%–6%, y 42%–46% · #2b4d57 · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 22%–73%, y 69%–75% · #0d1c29 · [crop](shots/shot_001_st_05.jpg)
- S6. never moves: shape / text block · x 29%–38%, y 69%–71% · #07121f · [crop](shots/shot_001_st_06.jpg)
- S7. never moves: shape / text block · x 40%–49%, y 69%–71% · #07121f · [crop](shots/shot_001_st_07.jpg)
- S8. never moves: shape / text block · x 51%–56%, y 69%–71% · #07121f · [crop](shots/shot_001_st_08.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 22% of the frame moves through the whole shot (x 0%–98%, y 8%–74%), e.g. drifting gradients, particle flow, breathing glow

**Motion #2 2.2–3.9s · 1 events**

- Ground #be6650; other main colours #d98969 #ca775a #b73c5e #5b1b2d; drawn layer #571d2b #a32b52 #f9f0df
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 33%–68%, y 76%–81% · #d48061 · [crop](shots/shot_002_st_01.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 13%–78%, y 41%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 2.30–2.63s · middle (x 31%–60%, y 36%–41%) · changes, moves rightward, linear · #611b2d · [crop](shots/shot_002_el_01.jpg)

**Motion #3 3.9–8.4s · 3 events**

- Ground #0b3348; other main colours #174959 #235f68 #327c7e #24192a; drawn layer #c16c3f #5f9f73 #09121e #edd592
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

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

**Motion #4 8.4–21.5s · 1 events**

- Ground #5f202c; other main colours #753331 #8b4636 #a15a3b #bb6e3c; drawn layer #d07f3f #f6c070 #fcf2c3
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 3%–11%, y 39%–60% · #813c32 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 49%–53%, y 57%–59% · #291122 · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 25%–77%, y 75%–84% · #894335 · [crop](shots/shot_004_st_03.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 26% of the frame moves through the whole shot (x 4%–91%, y 22%–74%), e.g. drifting gradients, particle flow, breathing glow
1. 20.83–21.17s · bottom (x 18%–78%, y 68%–76%) · changes, moves leftward, ease-in · #914936 · [crop](shots/shot_004_el_01.jpg)

**Motion #5 21.5–24.0s · 3 events**

- Ground #0b3348; other main colours #225c68 #194858 #2f787c #251828; drawn layer #ac5c3b #3a7d81 #08121e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 4%–100%, y 0%–58% · #286b71 · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 91%–96%, y 21%–22% · #2b4f58 · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 9%–18%, y 39%–53% · #215461 · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: shape / text block · x 0%–6%, y 42%–47% · #2b4d57 · [crop](shots/shot_005_st_04.jpg)
- S5. never moves: shape / text block · x 0%–20%, y 54%–58% · #7abebd · [crop](shots/shot_005_st_05.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 18% of the frame moves through the whole shot (x 0%–100%, y 8%–74%), e.g. drifting gradients, particle flow, breathing glow
1. 23.07–24.00s · middle (x 20%–82%, y 48%–64%) · changes, moves rightward, linear · #622922 · [crop](shots/shot_005_el_01.jpg)
2. 24.00–24.07s · bottom (x 47%–71%, y 69%–74%) · appears, instant · #08121f · [crop](shots/shot_005_el_02.jpg)
3. 24.00–24.07s · bottom left (x 24%–40%, y 70%–75%) · appears, instant · #091320 · [crop](shots/shot_005_el_03.jpg)

**Motion #6 24.0–26.7s · 0 events**

- Ground #bf6950; other main colours #cf7c5e #e39473 #5c202e #9e384a; drawn layer #631e2d #431b28 #a73155 #f4ddc7
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 32%–68%, y 76%–81% · #d48061 · [crop](shots/shot_006_st_01.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 16%–76%, y 38%–76%), e.g. drifting gradients, particle flow, breathing glow

**Motion #7 26.7–31.1s · 2 events**

- Ground #0b3348; other main colours #184a5a #25616a #398185 #682822; drawn layer #508c92 #bcd5d7 #a45535 #09121e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 91%–100%, y 13%–18% · #8098a5 · [crop](shots/shot_007_st_01.jpg)
- S2. never moves: shape / text block · x 89%–96%, y 21%–24% · #385b61 · [crop](shots/shot_007_st_02.jpg)
- S3. never moves: shape / text block · x 0%–6%, y 42%–46% · #2b4d57 · [crop](shots/shot_007_st_03.jpg)
- [crop L1](shots/shot_007_ly_01.jpg) [crop L2](shots/shot_007_ly_02.jpg) · Continuous layer: 9% of the frame moves through the whole shot (x 0%–96%, y 8%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 26.73–27.33s · middle (x 33%–64%, y 52%–58%) · changes, moves downward, linear · #61221f · [crop](shots/shot_007_el_01.jpg)
2. 28.20–31.00s · bottom (x 36%–60%, y 69%–76%) · changes, ease-in-out · #0f2e43 · [crop](shots/shot_007_el_02.jpg)

**Motion #8 31.1–38.0s · 2 events**

- Ground #0d3146; other main colours #1d4f5d #2e6e75 #f5f4f2 #eec7c4; drawn layer #f6d7d4 #e59654 #6c9e9f #0c141f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 0%–58% · #276b72 · [crop](shots/shot_008_st_01.jpg)
- S2. never moves: shape / text block · x 89%–96%, y 20%–24% · #2e515a · [crop](shots/shot_008_st_02.jpg)
- S3. never moves: shape / text block · x 33%–38%, y 30%–36% · #fec4c0 · [crop](shots/shot_008_st_03.jpg)
- S4. never moves: shape / text block · x 27%–31%, y 38%–40% · #fdb5b9 · [crop](shots/shot_008_st_04.jpg)
- S5. never moves: shape / text block · x 0%–6%, y 42%–46% · #2b4d57 · [crop](shots/shot_008_st_05.jpg)
- [crop L1](shots/shot_008_ly_01.jpg) [crop L2](shots/shot_008_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 0%–100%, y 8%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 31.13–31.93s · middle (x 24%–69%, y 19%–63%) · changes, moves downward, linear · #e8959d · [crop](shots/shot_008_el_01.jpg)
2. 35.47–35.67s · bottom (x 11%–78%, y 62%–78%) · appears, slides leftward, linear · #f9f7f4 · [crop](shots/shot_008_el_02.jpg)
