---
videomd: 1
part: remake
tokens: 3031
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Voice**: where the original voice comes from is to confirm; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 94 BPM, F major)
6. **Sound effects**: 5; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**code render / screen capture 6 shots → 1 code project**

### Code composition

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#6 (0.0–35.0s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- procedural colour field: GLSL fragment shader (fractal / noise / plasma) via Three.js ShaderMaterial or a WebGL canvas, time passed as a uniform each frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–2.4s | vector shapes | Tilted glass soda bottle filled with warm amber carbonated liquid on a dark teal grid backdrop. Gold ribbed bottle cap pops upward off the glass neck while fizzing bubbles stream inside and out of the opening during the hook question 'Why does soda fizz the second you open it?' | pull out 1%/s | cyan, blue, orange | — |
| #2 | 2.4–15.2s | vector shapes | Upright sealed soda bottle scales up symmetrically as linear triatomic carbon dioxide molecules tumble and circulate inside the liquid under pressure, then settles back to normal scale as the cap flies off again to bridge into the microscopic wall cutaway. | static frame, elements move inside it | cyan, blue, orange | — |
| #3 | 15.2–23.9s | procedural colour field | Microscopic side view of the cyan glass bottle inner wall showing a tiny triangular surface scratch on the left. Surrounding carbon dioxide molecules stream toward the pocket and diffuse across its interface, steadily inflating a translucent golden gas bubble until a pinched neck forms as it breaks free. | static | ground #8f301b · #b15723 #d17c2e #6fbabb #9bdfdb · drawn #2f8994 #cb752b #983e1f #36241c | — |
| #4 | 23.9–26.7s | procedural colour field | Detached amber gas bubble pinches away cleanly from the wall scratch, floats upward through the amber column toward the gently undulating liquid surface meniscus, and pops upon reaching the top into a burst of golden micro-droplets. | pull out 1%/s | ground #842218 · #0d445c #98391d #bd6526 #aa5021 #d57f2c · drawn #e5e2b3 #12445c #432116 #c37634 | — |
| #5 | 26.7–29.8s | vector shapes | Cuts back out to the upright opened soda bottle with hundreds of vector bubbles scaling upward from dozens of wall nucleation points simultaneously and spraying above the open rim to explain 'Multiply that by thousands, and you get your fizz.' | pull out 1%/s | cyan, orange, blue | — |
| #6 | 29.8–35.0s | vector shapes | Transition teaser to the next episode showing a tilted six-square milk chocolate bar melting smoothly at its lower edge over an elliptical puddle while the white UnknownEnergy Like/Subscribe/Bell engagement pill animates in below during 'Next, why does chocolate melt in your mouth?' | static | ground #0f3147 · #15505e #256c74 #823d29 #4f1d21 · drawn #f7f4f3 #a85b39 #5a8e92 #0d131f | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #3 | 15.2–23.9s | #c5f4ae | #7d1a15, centre (0.70, 0.57), radius 0.57 | #2e8a93 #b15a24 #36251c | 59 | 0.01 0.02 0.64 0.98 | near still |
| scene_02 | #4 | 23.9–26.7s | #98391b | #f2be65, centre (0.45, 0.41), radius 0.30 | #fbf3c0 #21353c #ddbd7c | 48 | 0.00 0.00 0.99 0.74 | near still |
| scene_03 | #6 | 29.8–32.5s | #143548 | #316f6f, centre (0.35, 0.27), radius 0.42 | #ac643a #152b33 #b6dddc | 136 | 0.13 0.14 0.91 0.74 | near still |
| scene_04 | #6 | 32.5–35.0s | #143548 | #acb3b6, centre (0.48, 0.69), radius 0.22 | #f8f7f4 #a2613e #a5c3c0 | 146 | 0.14 0.23 0.82 0.76 | morphs in from the last scene |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–2.4s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #2 2.4–15.2s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #3 15.2–23.9s · 1 events**

- Ground #8f301b; other main colours #b15723 #d17c2e #6fbabb #9bdfdb; drawn layer #2f8994 #cb752b #983e1f #36241c
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 27%–67%, y 5%–34% · #c76f28 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 64%–96%, y 5%–41% · #a0411e · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 62%–69%, y 30%–39% · #cf782b · [crop](shots/shot_003_st_03.jpg)
- S4. never moves: shape / text block · x 71%–98%, y 36%–65% · #9e3f1d · [crop](shots/shot_003_st_04.jpg)
- S5. never moves: shape / text block · x 60%–67%, y 54%–60% · #c87027 · [crop](shots/shot_003_st_05.jpg)
- S6. never moves: shape / text block · x 29%–100%, y 57%–100% · #882718 · [crop](shots/shot_003_st_06.jpg)
- S7. never moves: shape / text block · x 31%–40%, y 59%–65% · #d27b2b · [crop](shots/shot_003_st_07.jpg)
- S8. never moves: shape / text block · x 44%–58%, y 60%–69% · #c76f27 · [crop](shots/shot_003_st_08.jpg)
- Continuous layer: 3% of the frame moves through the whole shot (x 24%–89%, y 24%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 19.43–21.70s · middle (x 29%–73%, y 28%–69%) · changes, moves leftward, linear · #f2c16d · [crop](shots/shot_003_el_01.jpg)

**Motion #4 23.9–26.7s (wipe in) · 4 events**

- Ground #842218; other main colours #0d445c #98391d #bd6526 #aa5021 #d57f2c; drawn layer #e5e2b3 #12445c #432116 #c37634
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 0%–10% · #11445b · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 11%–87%, y 26%–79% · #d0792b · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 11%–24%, y 29%–44% · #d27b2b · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: shape / text block · x 66%–100%, y 74%–100% · #7d1915 · [crop](shots/shot_004_st_04.jpg)
- S5. never moves: shape / text block · x 29%–64%, y 76%–82% · #b35823 · [crop](shots/shot_004_st_05.jpg)
- S6. never moves: shape / text block · x 11%–20%, y 95%–100% · #7f1d15 · [crop](shots/shot_004_st_06.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 0%–100%, y 19%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 23.93–24.53s · top (x 0%–100%, y 8%–26%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #11445b · [crop](shots/shot_004_el_01.jpg)
2. 23.93–25.33s · middle (x 0%–69%, y 28%–100%) · changes, moves leftward, ease-out · #d07d2b · [crop](shots/shot_004_el_02.jpg)
3. 25.33–26.33s · top (x 13%–89%, y 18%–26%) · changes, moves leftward, ease-in · #11445b · [crop](shots/shot_004_el_03.jpg)
4. 26.33–26.40s · bottom (x 27%–67%, y 68%–76%) · changes, instant · #bc6225 · [crop](shots/shot_004_el_04.jpg)

**Motion #5 26.7–29.8s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #6 29.8–35.0s · 3 events**

- Ground #0f3147; other main colours #15505e #256c74 #823d29 #4f1d21; drawn layer #f7f4f3 #a85b39 #5a8e92 #0d131f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–89%, y 0%–59% · #86432b · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 94%–100%, y 0%–8% · #071833 · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: shape / text block · x 91%–100%, y 29%–36% · #3c575d · [crop](shots/shot_006_st_03.jpg)
- S4. never moves: shape / text block · x 90%–96%, y 41%–45% · #2c515b · [crop](shots/shot_006_st_04.jpg)
- S5. never moves: shape / text block · x 82%–92%, y 52%–57% · #2b5760 · [crop](shots/shot_006_st_05.jpg)
- S6. never moves: shape / text block · x 49%–69%, y 52%–59% · #4f1c18 · [crop](shots/shot_006_st_06.jpg)
- S7. never moves: shape / text block · x 67%–100%, y 55%–59% · #336d73 · [crop](shots/shot_006_st_07.jpg)
- S8. never moves: shape / text block · x 31%–36%, y 59%–60% · #541c20 · [crop](shots/shot_006_st_08.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 0%–100%, y 8%–74%), e.g. drifting gradients, particle flow, breathing glow
1. 30.50–31.43s · middle (x 20%–87%, y 46%–62%) · changes, moves rightward, linear · #5b2221 · [crop](shots/shot_006_el_01.jpg)
2. 32.37–32.70s · bottom (x 11%–78%, y 62%–78%) · appears, slides upward, ease-in-out · #f9f7f4 · [crop](shots/shot_006_el_02.jpg)
3. 33.70–33.83s · bottom (x 31%–60%, y 69%–75%) · changes, instant · #0a182c · [crop](shots/shot_006_el_03.jpg)
