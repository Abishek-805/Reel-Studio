---
videomd: 1
part: remake
tokens: 3605
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 101 BPM, F major)
6. **Sound effects**: 3; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**code render / screen capture 6 shots → 1 code project**

### Code composition

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#6 (0.0–30.0s)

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
| #1 | 0.0–3.8s | vector shapes | Inside a sunlit kitchen, a clear curved glass bowl sits on a wood-grain tabletop holding pale dough dotted with flour specks. Over 2 seconds the dough swells smoothly upward into a plump dome before camera plunges straight into the warm bubbly dough matrix ('This dough is being inflated by something alive.'). | static frame, elements move inside it | ground #f6e4bb · #e5c89d #411f1a #6d3723 #d8b182 · drawn #f5e7c4 #542c21 #e4c38f #8b7e58 | — |
| #2 | 3.8–13.4s | vector shapes | Microscopic warm amber dough matrix framed by undulating gluten ribbons. Budding oval yeast cells feed and release tiny blue-white carbon dioxide particles (07:56-08:50s) which collect inside nearby gas pockets wrapped by criss-crossing elastic gluten filaments, stretching them into large rounded bubbles (10:23-13:33s). | static frame, elements move inside it | ground #281822 · #3b1e1d #50281f #693423 #85472a · drawn #6d4130 #f7d39a #ad7041 #d7a368 | — |
| #3 | 13.4–15.7s | vector shapes | Pulls smoothly back out from the aerated internal cross-section cutaway (13:36-13:90s) to restore the sealed crust surface of the swollen dough ball sitting tall above the clear glass mixing bowl rim (14:43-15:63s). | static | ground #211f24 · #473129 #6a503a #edcd99 #936c48 · drawn #efe5c7 #eac68c #8c906d #45382a | — |
| #4 | 15.7–18.4s | gradients / colour fields | Warm glowing oven cavity with converging wire rack slats and bright upper heating filaments. Pale scored bread loaf balloons upward ('oven spring') while shifting from beige raw dough gradient (15:66s) to rich caramelized golden-brown crust with gentle rising heat steam (18:23s). | static | ground #2b1210 · #9b4a21 #421d18 #7d3a1d #5e2b1b · drawn #ea8f35 #c87935 #e2ad71 #efdec8 | — |
| #5 | 18.4–23.7s | vector shapes | Returns to the sunlit kitchen wooden table. Two articulated foreground vector hands grip a crusty dark-golden bread loaf and tear it apart down the center seam (18:93s). Elastic cream strings briefly stretch between the halves (19:46s) and snap into falling crumbs, displaying the spongy perforated inner crumb structure clearly on both sides. | push in 2%/s | ground #1e1f24 · #422c26 #f1d19f #673f2c #786248 · drawn #f0c58b #cf9362 #786f4a #f5ddb6 | — |
| #6 | 23.7–30.0s | vector shapes | Clean transition teaser on the same sunlit kitchen tabletop: torn bread clears aside as a bright glossy red chilli pepper glides in from right and comes to rest with a diagonal table shadow ('Next, how chillies trick your brain.'), joined below by the white UnknownEnergy Like/Subscribe/Bell card. | static | ground #1e1f24 · #5a584b #432e29 #986e47 #929373 · drawn #998d66 #f4cb8b #7c5739 #f8f4f4 | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #6 | 23.7–27.7s | #30282c | #e9c883, centre (0.21, 0.31), radius 0.27 | #988e66 #f4cf8e #79573a | 196 | 0.02 0.13 0.94 0.79 | near still |
| scene_02 | #6 | 27.7–30.0s | #2f282c | #e9c783, centre (0.30, 0.43), radius 0.34 | #8e8059 #f8f7f4 #edca8d | 187 | 0.03 0.14 0.94 0.76 | morphs in from the last scene |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–3.8s · 0 events**

- Ground #f6e4bb; other main colours #e5c89d #411f1a #6d3723 #d8b182; drawn layer #f5e7c4 #542c21 #e4c38f #8b7e58
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 16% of the frame moves through the whole shot (x 11%–80%, y 29%–76%), e.g. drifting gradients, particle flow, breathing glow

**Motion #2 3.8–13.4s · 4 events**

- Ground #281822; other main colours #3b1e1d #50281f #693423 #85472a; drawn layer #6d4130 #f7d39a #ad7041 #d7a368
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 4%–57%, y 8%–21% · #6d3d1f · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 20%–24%, y 19%–20% · #854824 · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 0%–4%, y 61%–64% · #622d20 · [crop](shots/shot_002_st_03.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 22% of the frame moves through the whole shot (x 0%–100%, y 16%–87%), e.g. drifting gradients, particle flow, breathing glow
1. 6.03–13.30s · top (x 0%–100%, y 12%–50%) · changes, moves rightward, ease-out · #7d4025 · [crop](shots/shot_002_el_01.jpg)
2. 6.10–6.90s · bottom right (x 44%–100%, y 91%–100%) · changes, unfolds upward (draw-on / grow / wipe), ease-in · #201627 · [crop](shots/shot_002_el_02.jpg)
3. 6.17–12.30s · top right (x 69%–100%, y 5%–15%) · changes, unfolds upward (draw-on / grow / wipe), ease-out · #331813 · [crop](shots/shot_002_el_03.jpg)
4. 6.50–7.30s · bottom left (x 0%–38%, y 88%–95%) · changes, scales up, ease-in-out · #3b2023 · [crop](shots/shot_002_el_04.jpg)

**Motion #3 13.4–15.7s · 2 events**

- Ground #211f24; other main colours #473129 #6a503a #edcd99 #936c48; drawn layer #efe5c7 #eac68c #8c906d #45382a
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 18%–29%, y 9%–10% · #6a583c · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 31%–36%, y 24%–26% · #fad28b · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 20%–29%, y 25%–28% · #fbd794 · [crop](shots/shot_003_st_03.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 34% of the frame moves through the whole shot (x 0%–100%, y 0%–86%), e.g. drifting gradients, particle flow, breathing glow
1. 13.43–14.23s · top (x 0%–100%, y 0%–42%) · changes, moves leftward, linear · #4f5d50 · [crop](shots/shot_003_el_01.jpg)
2. 13.43–14.23s · middle (x 38%–78%, y 32%–46%) · changes, scales up, linear · #bd935f · [crop](shots/shot_003_el_02.jpg)

**Motion #4 15.7–18.4s · 1 events**

- Ground #2b1210; other main colours #9b4a21 #421d18 #7d3a1d #5e2b1b; drawn layer #ea8f35 #c87935 #e2ad71 #efdec8
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 0%–12% · #210e0b · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: horizontal line · x 9%–40%, y 13%–15% · #cea581 · [crop](shots/shot_004_st_02.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 19% of the frame moves through the whole shot (x 9%–84%, y 20%–74%), e.g. drifting gradients, particle flow, breathing glow
1. 18.33–18.40s · bottom (x 29%–67%, y 72%–76%) · changes, instant · #b36a2b · [crop](shots/shot_004_el_01.jpg)

**Motion #5 18.4–23.7s · 3 events**

- Ground #1e1f24; other main colours #422c26 #f1d19f #673f2c #786248; drawn layer #f0c58b #cf9362 #786f4a #f5ddb6
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 0%–45% · #908d5f · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 20%–38%, y 56%–59% · #966741 · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 0%–36%, y 60%–77% · #6b4630 · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: shape / text block · x 56%–96%, y 62%–73% · #63402e · [crop](shots/shot_005_st_04.jpg)
- S5. never moves: horizontal line · x 73%–100%, y 74%–76% · #563b2d · [crop](shots/shot_005_st_05.jpg)
- S6. never moves: horizontal line · x 0%–31%, y 78%–79% · #5d402f · [crop](shots/shot_005_st_06.jpg)
- S7. never moves: horizontal line · x 60%–100%, y 78%–80% · #594032 · [crop](shots/shot_005_st_07.jpg)
- S8. never moves: shape / text block · x 0%–100%, y 92%–100% · #10212c · [crop](shots/shot_005_st_08.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 22% of the frame moves through the whole shot (x 0%–100%, y 29%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 18.63–20.57s · middle (x 29%–100%, y 29%–51%) · changes, moves downward, ease-in-out · #aa846b · [crop](shots/shot_005_el_01.jpg)
2. 20.50–21.90s · bottom (x 20%–76%, y 59%–81%) · changes, unfolds downward (draw-on / grow / wipe), ease-in-out · #2d1b18 · [crop](shots/shot_005_el_02.jpg)
3. 21.23–22.97s · middle (x 0%–100%, y 26%–57%) · changes, moves rightward, ease-in-out · #d7a06d · [crop](shots/shot_005_el_03.jpg)

**Motion #6 23.7–30.0s · 2 events**

- Ground #1e1f24; other main colours #5a584b #432e29 #986e47 #929373; drawn layer #998d66 #f4cb8b #7c5739 #f8f4f4
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 69%–100%, y 57%–73% · #6e4931 · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 60%–76%, y 59%–61% · #493227 · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: horizontal line · x 78%–100%, y 74%–76% · #563a2d · [crop](shots/shot_006_st_03.jpg)
- S4. never moves: shape / text block · x 0%–18%, y 78%–79% · #5f4532 · [crop](shots/shot_006_st_04.jpg)
- S5. never moves: horizontal line · x 53%–100%, y 78%–80% · #593f32 · [crop](shots/shot_006_st_05.jpg)
- S6. never moves: horizontal line · x 68%–92%, y 82%–82% · #4c3930 · [crop](shots/shot_006_st_06.jpg)
- S7. never moves: horizontal line · x 11%–37%, y 82%–83% · #4e3930 · [crop](shots/shot_006_st_07.jpg)
- S8. never moves: shape / text block · x 0%–100%, y 92%–100% · #10212c · [crop](shots/shot_006_st_08.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 24%–69%, y 69%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 23.77–25.30s · middle (x 7%–100%, y 28%–60%) · changes, moves leftward, linear · #824332 · [crop](shots/shot_006_el_01.jpg)
2. 27.43–27.63s · bottom (x 11%–78%, y 62%–78%) · appears, slides upward, linear · #f9f7f4 · [crop](shots/shot_006_el_02.jpg)
