---
videomd: 1
part: remake
tokens: 2479
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 4 steps as the original (narrative line under “Content and structure”)
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 167 BPM, F major)
6. **Sound effects**: 10; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**code render / screen capture 4 shots → 1 code project**

### Code composition

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#4 (0.0–34.0s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- procedural colour field: GLSL fragment shader (fractal / noise / plasma) via Three.js ShaderMaterial or a WebGL canvas, time passed as a uniform each frame
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–3.4s | procedural colour field | Introduce crisp whole red apple resting under warm window glow on wooden counter. | static | ground #662b38 · #1c5e5e #803a39 #123f4a #dcbf81 · drawn #f3d7a1 #dea66a #9ec44e #b25741 | — |
| #2 | 3.4–24.6s | vector shapes | Blade breaks cell barrier so cyan enzymes combine hexagons and incoming airborne O2 into brown pigments. | static | ground #a54530 · #d6894a #1b354c #f6e7b4 #d4b88c · drawn #de924c #213144 #f9ecb9 #7bbfb5 | — |
| #3 | 24.6–28.0s | procedural colour field | Split open apple cross-section turns warm tan-brown across exposed cut flesh. | static | ground #5a2436 · #1c5e5e #723238 #8c413b #123f4a · drawn #f3d7a1 #dfa56a #9ec54d #ad6346 | — |
| #4 | 28.0–34.0s | gradients / colour fields | Transition cleanly to glass soda bottle bubbling ('Next, why does soda fizz?') + Subscribe card. | picture drifts up | ground #0d475b · #a1431f #eef3ef #8ecfc8 #6b8683 · drawn #d9f4eb #79c8c2 #eaaf66 #a64b1f | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #1 | 0.0–3.4s | #282f3d | #dcb883, centre (0.43, 0.39), radius 0.31 | #d2ab5f #f1d59e #a25e47 | 200 | 0.16 0.20 0.76 0.73 | near still |
| scene_02 | #2 | 3.4–24.6s | #a5452d | #c98857, centre (0.52, 0.54), radius 0.59 | #de944e #e6ecbb #233444 | 147 | 0.01 0.06 0.97 0.97 | zoom in 2%/s |
| scene_03 | #3 | 24.6–28.0s | #282f3d | #d8b37c, centre (0.43, 0.39), radius 0.31 | #cfaa5d #efd49e #a05c49 | 201 | 0.16 0.20 0.76 0.73 | near still |
| scene_04 | #4 | 28.0–34.0s | #0f485b | #709085, centre (0.42, 0.51), radius 0.31 | #8eddd2 #ebb96a #a1491e | 72 | 0.16 0.14 0.74 0.98 | near still |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–3.4s · 3 events**

- Ground #662b38; other main colours #1c5e5e #803a39 #123f4a #dcbf81; drawn layer #f3d7a1 #dea66a #9ec44e #b25741
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 88%–100%, y 0%–23% · #0e2d3e · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 71%–76%, y 47%–49% · #174850 · [crop](shots/shot_001_st_02.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 14% of the frame moves through the whole shot (x 16%–73%, y 25%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 0.13–0.53s · middle (x 11%–78%, y 19%–59%) · changes, ease-out · #f3d496 · [crop](shots/shot_001_el_01.jpg)
2. 0.20–2.80s · bottom (x 20%–76%, y 69%–76%) · changes, moves rightward, ease-out · #755730 · [crop](shots/shot_001_el_02.jpg)
3. 2.27–2.80s · bottom (x 31%–62%, y 69%–76%) · changes, ease-in-out · #9c8641 · [crop](shots/shot_001_el_03.jpg)

**Motion #2 3.4–24.6s · 3 events**

- Ground #a54530; other main colours #d6894a #1b354c #f6e7b4 #d4b88c; drawn layer #de924c #213144 #f9ecb9 #7bbfb5
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 18%–73%, y 32%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 16.63–17.70s · top left (x 0%–58%, y 4%–53%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #a2d6c9 · [crop](shots/shot_002_el_01.jpg)
2. 18.17–19.77s · middle (x 31%–60%, y 31%–59%) · changes, moves rightward, linear · #a5442d · [crop](shots/shot_002_el_02.jpg)
3. 20.37–24.50s · middle (x 11%–82%, y 31%–76%) · changes, unfolds downward (draw-on / grow / wipe), linear · #74342a · [crop](shots/shot_002_el_03.jpg)

**Motion #3 24.6–28.0s · 1 events**

- Ground #5a2436; other main colours #1c5e5e #723238 #8c413b #123f4a; drawn layer #f3d7a1 #dfa56a #9ec54d #ad6346
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 88%–100%, y 0%–23% · #0e2d3e · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 47%–51%, y 40%–44% · #603620 · [crop](shots/shot_003_st_02.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 12% of the frame moves through the whole shot (x 16%–73%, y 26%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 27.43–27.90s · bottom (x 27%–67%, y 74%–76%) · changes, ease-in-out · #662f29 · [crop](shots/shot_003_el_01.jpg)

**Motion #4 28.0–34.0s · 3 events**

- Ground #0d475b; other main colours #a1431f #eef3ef #8ecfc8 #6b8683; drawn layer #d9f4eb #79c8c2 #eaaf66 #a64b1f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: horizontal line · x 8%–40%, y 13%–15% · #ae9e81 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 15%–36%, y 36%–62% · #a4411b · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 56%–76%, y 36%–62% · #a4411b · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: shape / text block · x 15%–76%, y 79%–100% · #a4411b · [crop](shots/shot_004_st_04.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 8% of the frame moves through the whole shot (x 22%–71%, y 20%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 28.43–28.97s · top (x 53%–76%, y 12%–36%) · changes, moves upward, ease-in · #e09f3e · [crop](shots/shot_004_el_01.jpg)
2. 31.43–31.63s · bottom (x 11%–78%, y 62%–78%) · changes, moves upward, linear · #f9f6f4 · [crop](shots/shot_004_el_02.jpg)
3. 32.03–33.43s · middle (x 31%–64%, y 56%–75%) · changes, moves rightward, ease-in-out · #0d182c · [crop](shots/shot_004_el_03.jpg)
