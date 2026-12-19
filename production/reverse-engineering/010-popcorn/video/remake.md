---
videomd: 1
part: remake
tokens: 1909
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 3 steps as the original (narrative line under “Content and structure”)
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 131 BPM, F major)
6. **Sound effects**: 10; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**code render / screen capture 3 shots → 1 code project**

### Code composition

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

**Motion #1 0.0–5.2s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #2 5.2–28.7s (wipe in) · 8 events**

- Ground #021a2f; other main colours #1e3443 #0a243b #fdfae8 #f9e2b1; drawn layer #f3a344 #f8cc8c #f9f4e1 #a06132
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 19% of the frame moves through the whole shot (x 13%–78%, y 18%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 5.23–5.37s · top (x 0%–96%, y 0%–29%) · changes, moves leftward, instant · #60665f · [crop](shots/shot_002_el_01.jpg)
2. 18.97–24.57s · middle (x 24%–69%, y 59%–63%) · disappears, moves leftward, ease-in-out · #041b33 · [crop](shots/shot_002_el_02.jpg)
3. 21.03–21.10s · bottom (x 9%–84%, y 68%–78%) · disappears, instant · #040d19 · [crop](shots/shot_002_el_03.jpg)
4. 22.57–24.57s · middle (x 27%–84%, y 55%–65%) · disappears, unfolds downward (draw-on / grow / wipe), ease-in-out · #041b33 · [crop](shots/shot_002_el_04.jpg)
5. 23.10–23.17s · bottom (x 13%–82%, y 69%–75%) · disappears, instant · #050e1a · [crop](shots/shot_002_el_05.jpg)
6. 26.03–26.10s · bottom (x 16%–80%, y 69%–75%) · changes, instant · #041b31 · [crop](shots/shot_002_el_06.jpg)
7. 27.10–27.30s · bottom (x 31%–62%, y 69%–75%) · changes, ease-in-out · #554f30 · [crop](shots/shot_002_el_07.jpg)
8. 28.37–28.63s · bottom (x 0%–100%, y 69%–75%) · changes, moves leftward, ease-in · #2a323a · [crop](shots/shot_002_el_08.jpg)

**Motion #3 28.7–34.6s (dissolve in) · 2 events**

- Ground #0e1d2d; other main colours #cbb990 #f8eeda #213746 #c07a4e; drawn layer #faf6eb #f7e4bb #8b623f #bf9f6a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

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
