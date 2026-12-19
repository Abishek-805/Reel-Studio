# How this video was made: ChilliV4-Test-01-ChilliAndBite.mp4

**In one line**: Rejected Antigravity V4 targeted bite motion study featuring tabletop ice pick-up and full-torso 2-link IK puppet boy.
**How it was made**: Mixed production: code / template render 100%

- 0:05 · vertical 9:16 · 2 shots, 2.5s each on average
- Confidence 82%, based on: tool measurements + antigravity reviewed 2 shots

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **The hook**: 0.0-1.9s holds chilled chilli on ice dish with floating leader label 'Chilled pepper' while thin IK arm reaches in.
- Severe regression from house style (rea-video flagged bite shot as 75% still_motion!): small high-perched circle head, stiff geometric 2-link paper-cutout elbows akimbo on pants-to-shirt body, undersi

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 2 shots (100%) | screen recording / motion graphics in code |
| **Packaging** | Stickers / GIFs: static sticker / image ×1 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | silent | — |

## Content and structure

- The narrative line below comes from reading each shot; the lines were not transcribed separately, subtitle text is under “Packaging layer”

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–1.9s | #1 | grab attention | Red chilli rests on three ice cubes under pointer callout 'Chilled pepper' as thin forearm pinches stem and lifts. |
| 1.9–5.0s | #2 | set the scene | Full-torso puppet boy in polo shirt & navy pants stands rigidly centered with hands akimbo, moving small right arm to touch tiny pepper to mouth with minimal facial displacement (classified 75% still_ |

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 1.9s | grab attention: Red chilli rests on three ice cubes under po… | Red chilli rests on three ice cubes under pointer callout 'C… | static |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:01.9 · 3.1s | set the scene: Full-torso puppet boy in polo shirt & navy pa… | Full-torso puppet boy in polo shirt & navy pants stands rigi… | whole-frame zoom / pan |

## Cast, scenes and props

- **Visual style**: Procedural 2D SVG/Canvas illustration.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Boy / Figure | cartoon character | Illustrated character where present. | Subject | Aiden VO | #2 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Teal kitchen wall & counter | Rejected V4 study | Clean teal tiles with rigid full-torso BoyV4 puppet and white text pointer label. | #1, #2 |

**Props / products / logos**

- Tiny 0.44x Red Chilli (shots #1, #2): Tiny red prop moved between 2-link IK puppet hand and small mouth.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- Stickers / GIFs: static sticker / image ×1

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 0.30–1.80s | static sticker / image | x60% y26% w30% h6% | static | confirmed | ![sticker_01](packaging/sticker_01.jpg) |

- Remake: find matching stickers and GIFs in an asset library

## Sound

- No audio track

## Open questions

- Nothing needs a second look

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 2 steps as the original (narrative line under “Content and structure”)
2. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
3. **Subtitles and styled text**: timing and style under “Packaging layer”
4. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Code build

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

<details class="ref"><summary>Motion #1 0.0–1.9s · 2 events</summary>

![#1 0.0–1.9s](shots/shot_001_strip.jpg)

- Ground #133b4c; other main colours #2b5a62 #6b3b24 #552c1d #864c32; drawn layer #82a6b1 #d3e9f3 #bd5439 #ee9d6c
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–1.9s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 33%–42%, y 46%–49% · #224e5a · [crop](shots/shot_001_st_01.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 0%–76%, y 39%–55%), e.g. drifting gradients, particle flow, breathing glow
1. 1.07–1.73s · middle (x 31%–69%, y 48%–56%) · changes, moves rightward, ease-in · #8fc6db · [crop](shots/shot_001_el_01.jpg)
2. 1.47–1.87s · middle (x 0%–71%, y 31%–42%) · changes, moves rightward, ease-in · #cf574a · [crop](shots/shot_001_el_02.jpg)

</details>

<details class="ref"><summary>Motion #2 1.9–5.0s · 1 events</summary>

![#2 1.9–5.0s](shots/shot_002_strip.jpg)

- Ground #19253d; other main colours #143b4d #26545e #5e3222 #864b33; drawn layer #f18a56 #db4d3e #f6c596 #87664e
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#2 1.9–5.0s](shots/shot_002_elements.jpg)

- S1. never moves: shape / text block · x 44%–64%, y 22%–31% · #f8ad76 · [crop](shots/shot_002_st_01.jpg)
- S2. never moves: shape / text block · x 36%–40%, y 24%–30% · #f7a770 · [crop](shots/shot_002_st_02.jpg)
- S3. never moves: shape / text block · x 76%–84%, y 50%–57% · #de7555 · [crop](shots/shot_002_st_03.jpg)
- S4. never moves: shape / text block · x 31%–56%, y 71%–82% · #213553 · [crop](shots/shot_002_st_04.jpg)
- S5. never moves: shape / text block · x 49%–51%, y 95%–100% · #0e1a30 · [crop](shots/shot_002_st_05.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 10% of the frame moves through the whole shot (x 11%–87%, y 12%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 1.97–3.90s · middle (x 11%–58%, y 20%–48%) · changes, moves downward, ease-in-out · #e2855c · [crop](shots/shot_002_el_01.jpg)

</details>

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #2 | A | Mild squeeze (light) ★key | Full-torso puppet boy in polo shirt & navy pants stands rigidly centered with hands akimbo, moving small right arm to touch tiny pepper to mouth with minimal fa | Character visible in scene. | — | expression in the first frame |

- **expression in the first frame**: Get the expression right in the first frame; the prompt only describes the motion and the change

### Edit

- Cut in the order and lengths of the shot list
- Approach: Rejected Antigravity V4 targeted bite motion study featuring tabletop ice pick-up and full-torso 2-link IK puppet boy.
- Rhythm: 2.5s per shot; transitions jump cut×1

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:01.900 · code / template render + code / editor overlays (static sticker)</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Red chilli rests on three ice cubes under pointer callout 'Chilled pepper' as thin forearm pinches stem and lifts.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 019-rejected-v4 shot_001: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/019-chilli-illusion/v4/ProofEntry.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 87%, 3D render 2%, 2D animation 2% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 54% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - The picture is large saturated colour fields with almost no material texture (11% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 47% flat colour blocks, 95% of pixels use only 58 colours, 30% axis-aligned edges
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 019-rejected-v4: Red chilli rests on three ice cubes under pointer callout 'Chilled pepper' as thin forearm pinches stem and lifts.
  - Image-to-video motion prompt: Red chilli rests on three ice cubes under pointer callout 'Chilled pepper' as thin forearm pinches stem and lifts.
  - Full video prompt: Red chilli rests on three ice cubes under pointer callout 'Chilled pepper' as thin forearm pinches stem and lifts.

</details>

<details class="ref"><summary>#2 00:01.900–00:05.000 · code / template render</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Full-torso puppet boy in polo shirt & navy pants stands rigidly centered with hands akimbo, moving small right arm to touch tiny pepper to mouth with minimal facial displacement (classified 75% still_motion).
- Acting: Mild squeeze (light) · Full-torso puppet boy in polo shirt & navy pants stands rigidly centered with hands akimbo, moving small right arm to touch tiny pepper to mouth with minimal fa
- [antigravity review] Inspected storyboard.jpg / shot sheet for 019-rejected-v4 shot_002: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/019-chilli-illusion/v4/ProofEntry.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 74%, still image + pan/zoom 10%, AI-generated video 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Whole frame moves as one rigid transform (94% inliers, 0.17px residual, no local motion) → pan/zoom on a still image: zoom +0.6%/s, pan 6px/s
  - Rendered texture: 38% flat colour blocks, 95% of pixels use only 80 colours, 30% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 019-rejected-v4: Full-torso puppet boy in polo shirt & navy pants stands rigidly centered with hands akimbo, moving small right arm to touch tiny pepper to mouth with minimal facial displacement (classified 75% still_motion).
  - Image-to-video motion prompt: Full-torso puppet boy in polo shirt & navy pants stands rigidly centered with hands akimbo, moving small right arm to touch tiny pepper to mouth with minimal facial displacement (classified 75% still_motion).
  - Full video prompt: Full-torso puppet boy in polo shirt & navy pants stands rigidly centered with hands akimbo, moving small right arm to touch tiny pepper to mouth with minimal facial displacement (classified 75% still_motion).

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
