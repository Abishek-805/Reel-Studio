---
videomd: 1
part: remake
tokens: 1817
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 2 steps as the original (narrative line under “Content and structure”)
2. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
3. **Subtitles and styled text**: timing and style under “Packaging layer”
4. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**code render / screen capture 2 shots → 1 code project**

### Code composition

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1, #2 (0.0–5.0s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- gradients / colour fields: CSS linear / radial gradients, or a few large circles with filter: blur() drifting slowly; glass cards with backdrop-filter
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–1.9s | gradients / colour fields | Red chilli rests on three ice cubes under pointer callout 'Chilled pepper' as thin forearm pinches stem and lifts. | static | ground #133b4c · #2b5a62 #6b3b24 #552c1d #864c32 · drawn #82a6b1 #d3e9f3 #bd5439 #ee9d6c | — |
| #2 | 1.9–5.0s | vector shapes | Full-torso puppet boy in polo shirt & navy pants stands rigidly centered with hands akimbo, moving small right arm to touch tiny pepper to mouth with minimal facial displacement (classified 75% still_motion). | static frame, elements move inside it | ground #19253d · #143b4d #26545e #5e3222 #864b33 · drawn #f18a56 #db4d3e #f6c596 #87664e | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #1 | 0.0–1.9s | #403634 | #848f91, centre (0.34, 0.47), radius 0.30 | #c6e0e9 #d5714b #70918f | 56 | 0.02 0.12 0.95 0.59 | near still |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–1.9s · 2 events**

- Ground #133b4c; other main colours #2b5a62 #6b3b24 #552c1d #864c32; drawn layer #82a6b1 #d3e9f3 #bd5439 #ee9d6c
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 33%–42%, y 46%–49% · #224e5a · [crop](shots/shot_001_st_01.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 0%–76%, y 39%–55%), e.g. drifting gradients, particle flow, breathing glow
1. 1.07–1.73s · middle (x 31%–69%, y 48%–56%) · changes, moves rightward, ease-in · #8fc6db · [crop](shots/shot_001_el_01.jpg)
2. 1.47–1.87s · middle (x 0%–71%, y 31%–42%) · changes, moves rightward, ease-in · #cf574a · [crop](shots/shot_001_el_02.jpg)

**Motion #2 1.9–5.0s · 1 events**

- Ground #19253d; other main colours #143b4d #26545e #5e3222 #864b33; drawn layer #f18a56 #db4d3e #f6c596 #87664e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 44%–64%, y 22%–31% · #f8ad76 · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 36%–40%, y 24%–30% · #f7a770 · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 76%–84%, y 50%–57% · #de7555 · [crop](shots/shot_002_st_03.jpg)
- S4. never moves: shape / text block · x 31%–56%, y 71%–82% · #213553 · [crop](shots/shot_002_st_04.jpg)
- S5. never moves: shape / text block · x 49%–51%, y 95%–100% · #0e1a30 · [crop](shots/shot_002_st_05.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 10% of the frame moves through the whole shot (x 11%–87%, y 12%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 1.97–3.90s · middle (x 11%–58%, y 20%–48%) · changes, moves downward, ease-in-out · #e2855c · [crop](shots/shot_002_el_01.jpg)

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #2 | A | Mild squeeze (light) ★key | Full-torso puppet boy in polo shirt & navy pants stands rigidly centered with hands akimbo, moving small right arm to touch tiny pepper to mouth with minimal fa | Character visible in scene. | — | expression in the first frame |

- **expression in the first frame**: Get the expression right in the first frame; the prompt only describes the motion and the change
