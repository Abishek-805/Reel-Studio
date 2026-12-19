---
videomd: 1
part: remake
tokens: 3228
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 4 steps as the original (narrative line under “Content and structure”)
2. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
3. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**code render / screen capture 5 shots → 1 code project**

### Code composition

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#5 (0.0–17.2s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–1.9s | vector shapes | Pinched disembodied fingertips lift condensation-beaded red chilli off blue ice cubes. | push in 2%/s, picture drifts left, rotates | ground #133143 · #0a172b #548084 #98a19d #acd2d4 · drawn #a8d0d4 #648b8f #d92028 #f3a784 | — |
| #2 | 1.9–4.2s | vector shapes | Profile figure opens jaw toward hovering pepper without connected arm/hand articulation. | push in 3%/s, picture drifts left, rotates | ground #12182b · #cb6a51 #283846 #a7c2b7 #848479 · drawn #e6a374 #a5c7be #a53736 #8a8176 | — |
| #3 | 4.2–9.8s | vector shapes | Canvas bilayer diagram renders zig-zag polymer membrane and static yellow text CAPSAICIN / TRPV1 / SAME SENSOR · HEAT. | static frame, elements move inside it | red, purple | — |
| #4 | 9.8–13.0s | vector shapes | Stylized nerve spline traces glow dot toward tiny schematic brain. | pull out 20%/s, picture drifts down | ground #171026 · #36172e #4e2033 #652839 #7e333f · drawn #a05857 #ed9b80 #c97c6d #703f46 | — |
| #5 | 13.0–17.2s | vector shapes | Profile face stares flatly while jagged bitten pepper sits over ice cubes; slight mouth opening. | push in 2%/s, picture drifts left | ground #20172a · #223647 #e3a877 #a9c6bc #c96751 · drawn #e6a777 #a6c8c1 #a23936 #768488 | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #2 | 1.9–4.2s | #182c3e | #a9c6b8, centre (0.38, 0.36), radius 0.41 | #eaaf7d #99b1a7 #ae4239 | 52 | 0.03 0.05 0.98 0.82 | zoom in 4%/s, pans (-1.1%, +0.2%)/s, points wander |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–1.9s · 3 events**

- Ground #133143; other main colours #0a172b #548084 #98a19d #acd2d4; drawn layer #a8d0d4 #648b8f #d92028 #f3a784
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–11%, y 4%–21% · #979c93 · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 22%–36%, y 4%–28% · #a5afa3 · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 44%–57%, y 17%–30% · #314d56 · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 56%–100%, y 32%–45% · #428780 · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 91%–100%, y 52%–68% · #4c767d · [crop](shots/shot_001_st_05.jpg)
- S6. never moves: shape / text block · x 33%–58%, y 66%–77% · #9cc8d6 · [crop](shots/shot_001_st_06.jpg)
- S7. never moves: shape / text block · x 62%–71%, y 69%–72% · #42819b · [crop](shots/shot_001_st_07.jpg)
- S8. never moves: shape / text block · x 0%–100%, y 92%–100% · #081024 · [crop](shots/shot_001_st_08.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 34% of the frame moves through the whole shot (x 0%–100%, y 2%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 0.07–0.67s · top (x 20%–100%, y 4%–56%) · changes, moves rightward, ease-out · #a9262f · [crop](shots/shot_001_el_01.jpg)
2. 1.20–1.87s · top (x 20%–100%, y 4%–54%) · changes, moves leftward, ease-in · #803d43 · [crop](shots/shot_001_el_02.jpg)
3. 1.33–1.87s · top left (x 0%–13%, y 4%–30%) · changes, moves upward, ease-in-out · #874d42 · [crop](shots/shot_001_el_03.jpg)

**Motion #2 1.9–4.2s · 4 events**

- Ground #12182b; other main colours #cb6a51 #283846 #a7c2b7 #848479; drawn layer #e6a374 #a5c7be #a53736 #8a8176
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–47%, y 0%–51% · #a7c9bb · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 96%–98%, y 31%–33% · #df7e5a · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 73%–91%, y 35%–42% · #e58e62 · [crop](shots/shot_002_st_03.jpg)
- S4. never moves: shape / text block · x 22%–24%, y 36%–41% · #add2c7 · [crop](shots/shot_002_st_04.jpg)
- S5. never moves: shape / text block · x 61%–73%, y 41%–45% · #e99665 · [crop](shots/shot_002_st_05.jpg)
- S6. never moves: shape / text block · x 22%–38%, y 46%–54% · #8ac6c5 · [crop](shots/shot_002_st_06.jpg)
- S7. never moves: shape / text block · x 0%–62%, y 61%–100% · #0a1327 · [crop](shots/shot_002_st_07.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 14% of the frame moves through the whole shot (x 0%–82%, y 1%–72%), e.g. drifting gradients, particle flow, breathing glow
1. 1.97–2.77s · top left (x 11%–16%, y 4%–50%) · changes, linear · #a1bdaf · [crop](shots/shot_002_el_01.jpg)
2. 3.43–3.83s · bottom left (x 0%–42%, y 64%–88%) · changes, unfolds downward (draw-on / grow / wipe), ease-in · #385e68 · [crop](shots/shot_002_el_02.jpg)
3. 3.57–4.17s · top left (x 16%–18%, y 4%–50%) · changes, linear · #486568 · [crop](shots/shot_002_el_03.jpg)
4. 3.97–4.17s · top left (x 16%–33%, y 12%–51%) · changes, moves upward, ease-in · #b46b5a · [crop](shots/shot_002_el_04.jpg)

**Motion #3 4.2–9.8s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #4 9.8–13.0s · 6 events**

- Ground #171026; other main colours #36172e #4e2033 #652839 #7e333f; drawn layer #a05857 #ed9b80 #c97c6d #703f46
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 42% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
- In sequence: 4 same-size elements, 0.49s apart, about 1.43s each (items 1, 3, 4, 6 below)
1. 10.13–12.53s · top (x 33%–60%, y 14%–36%) · changes, moves downward, ease-in-out · #7c343f · [crop](shots/shot_004_el_01.jpg)
2. 10.47–12.47s · middle left (x 0%–31%, y 59%–69%) · changes, moves leftward, ease-in · #4d1b31 · [crop](shots/shot_004_el_02.jpg)
3. 10.60–11.80s · top left (x 4%–38%, y 19%–34%) · changes, moves downward, ease-out · #80333e · [crop](shots/shot_004_el_03.jpg)
4. 11.27–12.87s · middle left (x 0%–38%, y 38%–61%) · changes, unfolds rightward (draw-on / grow / wipe), ease-in-out · #813b42 · [crop](shots/shot_004_el_04.jpg)
5. 11.33–12.13s · bottom right (x 73%–100%, y 62%–75%) · changes, moves leftward, linear · #2a0f28 · [crop](shots/shot_004_el_05.jpg)
6. 11.60–12.87s · bottom left (x 0%–24%, y 68%–91%) · changes, moves downward, linear · #5a2e3d · [crop](shots/shot_004_el_06.jpg)

**Motion #5 13.0–17.2s · 2 events**

- Ground #20172a; other main colours #223647 #e3a877 #a9c6bc #c96751; drawn layer #e6a777 #a6c8c1 #a23936 #768488
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: vertical line · x 0%–7%, y 4%–52% · #aed1c6 · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 22%–31%, y 4%–41% · #b5cdbd · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 44%–55%, y 19%–30% · #334e58 · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: shape / text block · x 60%–78%, y 25%–29% · #e1c18b · [crop](shots/shot_005_st_04.jpg)
- S5. never moves: shape / text block · x 33%–53%, y 34%–48% · #569288 · [crop](shots/shot_005_st_05.jpg)
- S6. never moves: shape / text block · x 11%–36%, y 52%–55% · #5e8588 · [crop](shots/shot_005_st_06.jpg)
- S7. never moves: shape / text block · x 78%–87%, y 75%–81% · #8a453e · [crop](shots/shot_005_st_07.jpg)
- S8. never moves: shape / text block · x 44%–53%, y 79%–90% · #0e1d2f · [crop](shots/shot_005_st_08.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 24% of the frame moves through the whole shot (x 0%–100%, y 4%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 15.27–16.53s · bottom left (x 0%–47%, y 81%–86%) · disappears, moves rightward, linear · #34576f · [crop](shots/shot_005_el_01.jpg)
2. 15.60–15.80s · top left (x 7%–9%, y 4%–50%) · changes, linear · #a1bbae · [crop](shots/shot_005_el_02.jpg)

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #2 | A | Neutral profile (light) ★key | Profile figure opens jaw toward hovering pepper without connected arm/hand articulation. | Character visible in scene. | — | expression in the first frame |
| #5 | A | Mild mild exclamatio (light) ★key | Profile face stares flatly while jagged bitten pepper sits over ice cubes; slight mouth opening. | Character visible in scene. | — | expression in the first frame |

- **expression in the first frame**: Get the expression right in the first frame; the prompt only describes the motion and the change
