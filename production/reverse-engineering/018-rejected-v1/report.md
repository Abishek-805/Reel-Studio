# How this video was made: motion-study-v1-rejected.mp4

**In one line**: Rejected early HTML5 Canvas visual study exploring cold chilled chilli bite, TRPV1 binding, and trigeminal signal.
**How it was made**: code / template render 100%

- 0:17 · vertical 9:16 · 5 shots, 3.4s each on average
- Confidence 90%, based on: tool measurements + antigravity reviewed 5 shots

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **The hook**: 0.0-1.9s places glossy red chilli atop glass ice cubes on a kitchen table while pinched fingers lift it.
- Rejected benchmark weaknesses captured visually: disembodied finger tips holding jagged bitten pepper, stiff profile face with zero brow/cheek acting, zig-zag bilayer membrane, and flat textbook caps 

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 5 shots (100%) | screen recording / motion graphics in code |
| **Packaging** | no overlaid subtitles, styled text or stickers | none needed |
| **Sound** | silent | — |

## Content and structure

- The narrative line below comes from reading each shot; no spoken dialogue or overlaid subtitles

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–1.9s | #1 | grab attention | Pinched disembodied fingertips lift condensation-beaded red chilli off blue ice cubes. |
| 1.9–4.2s | #2 | set the scene | Profile figure opens jaw toward hovering pepper without connected arm/hand articulation. |
| 4.2–13.0s | #3, #4 | add information | Canvas bilayer diagram renders zig-zag polymer membrane and static yellow text CAPSAICIN / TRPV1 / SAME SENSOR · HEAT. → Stylized nerve spline traces glow dot toward tiny schematic brain. |
| 13.0–17.2s | #5 | deliver the conclusion | Profile face stares flatly while jagged bitten pepper sits over ice cubes; slight mouth opening. |

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 1.9s | grab attention: Pinched disembodied fingertips lift condensa… | Pinched disembodied fingertips lift condensation-beaded red … | smooth move |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:01.9 · 2.3s | set the scene: Profile figure opens jaw toward hovering pepp… | Profile figure opens jaw toward hovering pepper without conn… | smooth move |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:04.2 · 5.6s | add information: Canvas bilayer diagram renders zig-zag poly… | Canvas bilayer diagram renders zig-zag polymer membrane and … | smooth move |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:09.8 · 3.2s | add information: Stylized nerve spline traces glow dot towar… | Stylized nerve spline traces glow dot toward tiny schematic … | smooth move |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:13.0 · 4.2s | deliver the conclusion: Profile face stares flatly while jag… | Profile face stares flatly while jagged bitten pepper sits o… | smooth move |

## Cast, scenes and props

- **Visual style**: Procedural 2D SVG/Canvas illustration.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Boy / Figure | cartoon character | Illustrated character where present. | Subject | Aiden VO | #2, #5 |

- Character consistency: Boy / Figure appear across multiple shots; lock an anchor image first and feed it as reference in later shots

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Dark Canvas 2D kitchen & schematic membrane | Rejected proof | 540x960 Canvas 2D flat fills with hard angular face profile and zig-zag receptor membrane. | #1–#5 |

**Props / products / logos**

- Jagged bitten pepper & ice cubes (shots #1, #2, #5): Held by unattached disembodied thumb/finger ovals in shot 1.

## Sound

- No audio track

## Open questions

- Nothing needs a second look

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 4 steps as the original (narrative line under “Content and structure”)
2. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
3. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Code build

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

<details class="ref"><summary>Motion #1 0.0–1.9s · 3 events</summary>

![#1 0.0–1.9s](shots/shot_001_strip.jpg)

- Ground #133143; other main colours #0a172b #548084 #98a19d #acd2d4; drawn layer #a8d0d4 #648b8f #d92028 #f3a784
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–1.9s](shots/shot_001_elements.jpg)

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

</details>

<details class="ref"><summary>Motion #2 1.9–4.2s · 4 events</summary>

![#2 1.9–4.2s](shots/shot_002_strip.jpg)

- Ground #12182b; other main colours #cb6a51 #283846 #a7c2b7 #848479; drawn layer #e6a374 #a5c7be #a53736 #8a8176
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 1.9–4.2s](shots/shot_002_elements.jpg)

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

</details>

<details class="ref"><summary>Motion #3 4.2–9.8s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #4 9.8–13.0s · 6 events</summary>

![#4 9.8–13.0s](shots/shot_004_strip.jpg)

- Ground #171026; other main colours #36172e #4e2033 #652839 #7e333f; drawn layer #a05857 #ed9b80 #c97c6d #703f46
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 9.8–13.0s](shots/shot_004_elements.jpg)

- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 42% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
- In sequence: 4 same-size elements, 0.49s apart, about 1.43s each (items 1, 3, 4, 6 below)
1. 10.13–12.53s · top (x 33%–60%, y 14%–36%) · changes, moves downward, ease-in-out · #7c343f · [crop](shots/shot_004_el_01.jpg)
2. 10.47–12.47s · middle left (x 0%–31%, y 59%–69%) · changes, moves leftward, ease-in · #4d1b31 · [crop](shots/shot_004_el_02.jpg)
3. 10.60–11.80s · top left (x 4%–38%, y 19%–34%) · changes, moves downward, ease-out · #80333e · [crop](shots/shot_004_el_03.jpg)
4. 11.27–12.87s · middle left (x 0%–38%, y 38%–61%) · changes, unfolds rightward (draw-on / grow / wipe), ease-in-out · #813b42 · [crop](shots/shot_004_el_04.jpg)
5. 11.33–12.13s · bottom right (x 73%–100%, y 62%–75%) · changes, moves leftward, linear · #2a0f28 · [crop](shots/shot_004_el_05.jpg)
6. 11.60–12.87s · bottom left (x 0%–24%, y 68%–91%) · changes, moves downward, linear · #5a2e3d · [crop](shots/shot_004_el_06.jpg)

</details>

<details class="ref"><summary>Motion #5 13.0–17.2s · 2 events</summary>

![#5 13.0–17.2s](shots/shot_005_strip.jpg)

- Ground #20172a; other main colours #223647 #e3a877 #a9c6bc #c96751; drawn layer #e6a777 #a6c8c1 #a23936 #768488
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 13.0–17.2s](shots/shot_005_elements.jpg)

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

</details>

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #2 | A | Neutral profile (light) ★key | Profile figure opens jaw toward hovering pepper without connected arm/hand articulation. | Character visible in scene. | — | expression in the first frame |
| #5 | A | Mild mild exclamatio (light) ★key | Profile face stares flatly while jagged bitten pepper sits over ice cubes; slight mouth opening. | Character visible in scene. | — | expression in the first frame |

- **expression in the first frame**: Get the expression right in the first frame; the prompt only describes the motion and the change

### Edit

- Cut in the order and lengths of the shot list
- Approach: Rejected early HTML5 Canvas visual study exploring cold chilled chilli bite, TRPV1 binding, and trigeminal signal.
- Rhythm: 3.4s per shot; transitions cut×4

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:01.900 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Pinched disembodied fingertips lift condensation-beaded red chilli off blue ice cubes.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 018-rejected-v1 shot_001: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: projects/018-spicy-food/board-v2/index.html.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 76%, 3D render 8%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 3 frames, correlation 0.28) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 018-rejected-v1: Pinched disembodied fingertips lift condensation-beaded red chilli off blue ice cubes.
  - Image-to-video motion prompt: Pinched disembodied fingertips lift condensation-beaded red chilli off blue ice cubes.
  - Full video prompt: Pinched disembodied fingertips lift condensation-beaded red chilli off blue ice cubes.

</details>

<details class="ref"><summary>#2 00:01.900–00:04.200 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Profile figure opens jaw toward hovering pepper without connected arm/hand articulation.
- Acting: Neutral profile (light) · Profile figure opens jaw toward hovering pepper without connected arm/hand articulation.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 018-rejected-v1 shot_002: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: projects/018-spicy-food/board-v2/index.html.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 81%, 3D render 6%, AI-generated video 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 32% flat colour blocks, 95% of pixels use only 105 colours, 47% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 3 frames, correlation 0.39) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 018-rejected-v1: Profile figure opens jaw toward hovering pepper without connected arm/hand articulation.
  - Image-to-video motion prompt: Profile figure opens jaw toward hovering pepper without connected arm/hand articulation.
  - Full video prompt: Profile figure opens jaw toward hovering pepper without connected arm/hand articulation.

</details>

<details class="ref"><summary>#3 00:04.200–00:09.800 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Canvas bilayer diagram renders zig-zag polymer membrane and static yellow text CAPSAICIN / TRPV1 / SAME SENSOR · HEAT.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 018-rejected-v1 shot_003: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: projects/018-spicy-food/board-v2/index.html.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 75%, 3D render 8%, 2D animation 5% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 018-rejected-v1: Canvas bilayer diagram renders zig-zag polymer membrane and static yellow text CAPSAICIN / TRPV1 / SAME SENSOR · HEAT.
  - Image-to-video motion prompt: Canvas bilayer diagram renders zig-zag polymer membrane and static yellow text CAPSAICIN / TRPV1 / SAME SENSOR · HEAT.
  - Full video prompt: Canvas bilayer diagram renders zig-zag polymer membrane and static yellow text CAPSAICIN / TRPV1 / SAME SENSOR · HEAT.

</details>

<details class="ref"><summary>#4 00:09.800–00:13.000 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Stylized nerve spline traces glow dot toward tiny schematic brain.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 018-rejected-v1 shot_004: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: projects/018-spicy-food/board-v2/index.html.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 73%, 3D render 12%, 2D animation 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 38% flat colour blocks, 95% of pixels use only 35 colours, 9% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 3 frames, correlation 0.04) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 018-rejected-v1: Stylized nerve spline traces glow dot toward tiny schematic brain.
  - Image-to-video motion prompt: Stylized nerve spline traces glow dot toward tiny schematic brain.
  - Full video prompt: Stylized nerve spline traces glow dot toward tiny schematic brain.

</details>

<details class="ref"><summary>#5 00:13.000–00:17.200 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Profile face stares flatly while jagged bitten pepper sits over ice cubes; slight mouth opening.
- Acting: Mild mild exclamatio (light) · Profile face stares flatly while jagged bitten pepper sits over ice cubes; slight mouth opening.
- Motion beats within the shot: 14.77s
- [antigravity review] Inspected storyboard.jpg / shot sheet for 018-rejected-v1 shot_005: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: projects/018-spicy-food/board-v2/index.html.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 78%, 3D render 8%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Per-frame sharpness oscillates periodically (period 3 frames, correlation 0.28) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 018-rejected-v1: Profile face stares flatly while jagged bitten pepper sits over ice cubes; slight mouth opening.
  - Image-to-video motion prompt: Profile face stares flatly while jagged bitten pepper sits over ice cubes; slight mouth opening.
  - Full video prompt: Profile face stares flatly while jagged bitten pepper sits over ice cubes; slight mouth opening.

</details>

### Metadata clues

- Encoder: `Lavf63.1.102`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
