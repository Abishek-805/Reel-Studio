# How this video was made: proof.mp4

**In one line**: Rejected Antigravity V3 silent proof attempting 016/017 house style with YoungBoyCharacter holding tiny pepper, annotated TRPV1 comparison, and head profile.
**How it was made**: Mixed production: code / template render 80% + AI-generated video 20%

- 0:25 · vertical 9:16 · 6 shots, 4.2s each on average
- Confidence 84%, based on: tool measurements + antigravity reviewed 6 shots
- ⚠️ 1 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **The hook**: 0.0-3.5s drips condensation bead off a red chilli on an ice saucer before hand lifts stem.
- Reveals exact failure causes despite reusing 016 Boy contour: dark stroke borders on face/fingers, tiny 0.36x chilli tucked rigidly at collarbone height, dull dim window lighting, textbook label leade

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 5 shots (80%), AI-generated video 1 shot (20%), to confirm | AI in 1 generation; screen recording / motion graphics in code |
| **Packaging** | no overlaid subtitles, styled text or stickers | none needed |
| **Sound** | silent | — |

## Content and structure

- The narrative line below comes from reading each shot; no spoken dialogue or overlaid subtitles

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–3.5s | #1 | grab attention | Red chilli sits on ice-cube saucer as condensation drops and outlined fingertips lift stem. |
| 3.5–8.5s | #2 | set the scene | Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear. |
| 8.5–13.5s | #3 | add information | Annotated TRPV1 channel diagram displays white pointer callouts ('TRPV1 heat receptor', 'Capsaicin', 'Positive ions rush in') over straight vertical lipid columns. |
| 13.5–17.5s | #4 | show evidence | Split side-by-side cards titled CAPSAICIN and HIGH HEAT contrast double channels inside thin labeled borders. |
| 17.5–21.0s | #5 | add information | Cyan head profile displays tiny label 'Trigeminal nerve relay (simplified)' as pulse travels brainward. |
| 21.0–25.0s | #6 | deliver the conclusion | Returns to boy squinting then smiling beside unmelted ice plate at lower right with circular yellow temple badge. |

## Shot list

| # | Frame | Time | What it says | Picture | Camera | Made with |
|---|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 3.5s | grab attention: Red chilli sits on ice-cube saucer as conden… | Red chilli sits on ice-cube saucer as condensation drops and… | static | code / template render |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:03.5 · 5.0s | set the scene: Boy lifts tiny pepper to mouth in dim wood ki… | Boy lifts tiny pepper to mouth in dim wood kitchen, bites ti… | smooth move | AI-generated video |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:08.5 · 5.0s | add information: Annotated TRPV1 channel diagram displays wh… | Annotated TRPV1 channel diagram displays white pointer callo… | smooth move | code / template render |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:13.5 · 4.0s | show evidence: Split side-by-side cards titled CAPSAICIN and… | Split side-by-side cards titled CAPSAICIN and HIGH HEAT cont… | static (subject moves) | code / template render |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:17.5 · 3.5s | add information: Cyan head profile displays tiny label 'Trig… | Cyan head profile displays tiny label 'Trigeminal nerve rela… | smooth move | code / template render |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:21.0 · 4.0s | deliver the conclusion: Returns to boy squinting then smilin… | Returns to boy squinting then smiling beside unmelted ice pl… | smooth move | code / template render |

## Cast, scenes and props

- **Visual style**: Procedural 2D SVG/Canvas illustration.

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Boy / Figure | cartoon character | Illustrated character where present. | Subject | Aiden VO | #2, #6 |

- Character consistency: Boy / Figure appear across multiple shots; lock an anchor image first and feed it as reference in later shots

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Dim sunlit kitchen & labeled biological slides | Rejected V3 proof | Outlined YoungBoyCharacter on wood kitchen + textbook callout labels over membranes. | #1–#6 |

**Props / products / logos**

- 0.36x Red Chilli & ice saucer (shots #1, #2, #6): Underscaled chilli gripped near collar with visible outlines.

## Sound

- No audio track

## Open questions

- Shot #2 (3.5–8.5s): Tools say AI-generated video, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
3. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### AI generation

**1 generation, 5 s in total**

> ⚠️ G1: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json` and have the agent check the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #2 | 3.5–8.5s | 5.0s | reference images |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture

</details>

<details><summary>Frames to make first (1)</summary>

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |

- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. close-up, subject centred in frame, camera pan / track. Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear

</details>

<details><summary>G1 · shots #2 · 5.0s</summary>

- reference images: source frames of shots #2 (subtitles erased)
- Acting #2 (key): Discomfort squint (medium) · Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear. (expression in the first frame, see “Acting and emotion”)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; coloured ambient light, soft light, warm tones, background clearly blurred.
[Shot 1] Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear.Acting (moderate, not exaggerated): Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear.; Character visible in scene. (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>Prompt guides for MiniMax H3 / H3 Max</summary>

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md
- https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md
- https://fuser.studio/articles/minimax-h3-prompt-guide
- https://fal.ai/learn/devs/minimax-h3-prompting-guide

</details>

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1 (0.0–3.5s)
- Part 2: shots #3–#6 (8.5–25.0s)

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
| #1 | 0.0–3.5s | vector shapes | Red chilli sits on ice-cube saucer as condensation drops and outlined fingertips lift stem. | static | ground #242128 · #453632 #576359 #9f7f56 #e9c78e · drawn #eecd95 #8c8657 #7ea0a4 #ea4e2f | — |
| #3 | 8.5–13.5s | vector shapes | Annotated TRPV1 channel diagram displays white pointer callouts ('TRPV1 heat receptor', 'Capsaicin', 'Positive ions rush in') over straight vertical lipid columns. | push in 2%/s | ground #081c35 · #162b42 #283c4b #425a5d #479395 · drawn #9ae0dc #53aca9 #e9c083 #986e50 | — |
| #4 | 13.5–17.5s | gradients / colour fields | Split side-by-side cards titled CAPSAICIN and HIGH HEAT contrast double channels inside thin labeled borders. | static frame, elements move inside it | ground #0b1e37 · #102741 #16344a #384e57 #4d7a7c · drawn #459a9b #90d9d7 #deb57d #876c50 | — |
| #5 | 17.5–21.0s | gradients / colour fields | Cyan head profile displays tiny label 'Trigeminal nerve relay (simplified)' as pulse travels brainward. | static frame, elements move inside it | ground #0e1735 · #114467 #0d3357 #0f2647 #205479 · drawn #d48371 #85d6e2 #f1cdbd #588697 | — |
| #6 | 21.0–25.0s | vector shapes | Returns to boy squinting then smiling beside unmelted ice plate at lower right with circular yellow temple badge. | pull out 1%/s | red, orange | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #1 | 0.0–3.5s | #36332d | #efcb88, centre (0.22, 0.27), radius 0.30 | #868d6c #eccd95 #ea5230 | 161 | 0.03 0.07 0.96 0.71 | zoom in 2%/s |
| scene_02 | #4 | 13.5–17.5s | #0b1d35 | #4d7f80, centre (0.49, 0.43), radius 0.27 | #468f8c #91dcd6 #d4a569 | 112 | 0.08 0.20 0.92 0.52 | near still |
| scene_03 | #5 | 17.5–21.0s | #122e4c | #7b556b, centre (0.53, 0.36), radius 0.41 | #cf8776 #7cccd8 #f4d1bd | 40 | 0.19 0.14 0.87 0.64 | turns clockwise 0.8°/s |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–3.5s · 3 events</summary>

![#1 0.0–3.5s](shots/shot_001_strip.jpg)

- Ground #242128; other main colours #453632 #576359 #9f7f56 #e9c78e; drawn layer #eecd95 #8c8657 #7ea0a4 #ea4e2f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–3.5s](shots/shot_001_elements.jpg)

- S1. never moves: shape / text block · x 61%–100%, y 0%–36% · #0e212e · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 0%–13%, y 6%–17% · #d4bb85 · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: shape / text block · x 20%–69%, y 6%–36% · #f2ca89 · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 0%–13%, y 22%–32% · #fcd68e · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 0%–29%, y 45%–64% · #b37c4c · [crop](shots/shot_001_st_05.jpg)
- S6. never moves: shape / text block · x 76%–100%, y 45%–64% · #a27046 · [crop](shots/shot_001_st_06.jpg)
- S7. never moves: horizontal line · x 0%–100%, y 65%–71% · #65412e · [crop](shots/shot_001_st_07.jpg)
- S8. never moves: shape / text block · x 0%–100%, y 89%–100% · #16212a · [crop](shots/shot_001_st_08.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 3% of the frame moves through the whole shot (x 0%–96%, y 11%–82%), e.g. drifting gradients, particle flow, breathing glow
1. 2.07–2.60s · bottom (x 0%–100%, y 71%–75%) · changes, moves leftward, linear · #59392b · [crop](shots/shot_001_el_01.jpg)
2. 2.07–2.80s · bottom (x 0%–100%, y 75%–88%) · changes, moves leftward, linear · #452d27 · [crop](shots/shot_001_el_02.jpg)
3. 2.60–2.80s · bottom right (x 64%–98%, y 89%–90%) · appears, slides rightward, linear · #352d2d · [crop](shots/shot_001_el_03.jpg)

</details>

<details class="ref"><summary>Motion #3 8.5–13.5s · 2 events</summary>

![#3 8.5–13.5s](shots/shot_003_strip.jpg)

- Ground #081c35; other main colours #162b42 #283c4b #425a5d #479395; drawn layer #9ae0dc #53aca9 #e9c083 #986e50
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 8.5–13.5s](shots/shot_003_elements.jpg)

- S1. never moves: shape / text block · x 18%–23%, y 31%–32% · #253848 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 53%–61%, y 48%–52% · #399e9e · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 34%–47%, y 49%–53% · #2b848b · [crop](shots/shot_003_st_03.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 18% of the frame moves through the whole shot (x 0%–100%, y 21%–91%), e.g. drifting gradients, particle flow, breathing glow
1. 9.23–11.03s · middle (x 11%–71%, y 52%–60%) · changes, moves leftward, ease-out · #296367 · [crop](shots/shot_003_el_01.jpg)
2. 9.97–11.03s · top (x 38%–62%, y 22%–28%) · disappears, linear · #14374d · [crop](shots/shot_003_el_02.jpg)

</details>

<details class="ref"><summary>Motion #4 13.5–17.5s · 0 events</summary>

![#4 13.5–17.5s](shots/shot_004_strip.jpg)

- Ground #0b1e37; other main colours #102741 #16344a #384e57 #4d7a7c; drawn layer #459a9b #90d9d7 #deb57d #876c50
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 13.5–17.5s](shots/shot_004_elements.jpg)

- S1. never moves: shape / text block · x 48%–52%, y 18%–25% · #1a3b55 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 17%–34%, y 19%–22% · #8adbd8 · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 65%–84%, y 19%–22% · #caa26c · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: shape / text block · x 17%–34%, y 22%–24% · #7399a6 · [crop](shots/shot_004_st_04.jpg)
- S5. never moves: shape / text block · x 29%–68%, y 29%–70% · #1e4b5d · [crop](shots/shot_004_st_05.jpg)
- S6. never moves: shape / text block · x 8%–22%, y 37%–54% · #96d5cf · [crop](shots/shot_004_st_06.jpg)
- S7. never moves: shape / text block · x 78%–84%, y 44%–50% · #3ca2a3 · [crop](shots/shot_004_st_07.jpg)
- S8. never moves: shape / text block · x 64%–71%, y 44%–51% · #369799 · [crop](shots/shot_004_st_08.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 2%–98%, y 26%–54%), e.g. drifting gradients, particle flow, breathing glow

</details>

<details class="ref"><summary>Motion #5 17.5–21.0s · 1 events</summary>

![#5 17.5–21.0s](shots/shot_005_strip.jpg)

- Ground #0e1735; other main colours #114467 #0d3357 #0f2647 #205479; drawn layer #d48371 #85d6e2 #f1cdbd #588697
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 17.5–21.0s](shots/shot_005_elements.jpg)

- S1. never moves: shape / text block · x 73%–100%, y 14%–66% · #1b517a · [crop](shots/shot_005_st_01.jpg)
- S2. never moves: shape / text block · x 27%–38%, y 19%–33% · #174565 · [crop](shots/shot_005_st_02.jpg)
- S3. never moves: shape / text block · x 0%–52%, y 21%–73% · #1b527b · [crop](shots/shot_005_st_03.jpg)
- S4. never moves: shape / text block · x 36%–48%, y 32%–38% · #174565 · [crop](shots/shot_005_st_04.jpg)
- S5. never moves: shape / text block · x 51%–58%, y 34%–36% · #174565 · [crop](shots/shot_005_st_05.jpg)
- S6. never moves: shape / text block · x 44%–80%, y 36%–67% · #174565 · [crop](shots/shot_005_st_06.jpg)
- S7. never moves: shape / text block · x 20%–40%, y 38%–45% · #174565 · [crop](shots/shot_005_st_07.jpg)
- S8. never moves: shape / text block · x 0%–100%, y 88%–100% · #0f122e · [crop](shots/shot_005_st_08.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 15% of the frame moves through the whole shot (x 13%–91%, y 14%–65%), e.g. drifting gradients, particle flow, breathing glow
1. 18.63–20.30s · middle right (x 69%–91%, y 32%–59%) · changes, moves downward, linear · #174565 · [crop](shots/shot_005_el_01.jpg)

</details>

<details class="ref"><summary>Motion #6 21.0–25.0s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #2 | A | Discomfort squint (medium) ★key | Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear. | Character visible in scene. | — | expression in the first frame |
| #6 | A | Recovery curiosity (medium) ★key | Returns to boy squinting then smiling beside unmelted ice plate at lower right with circular yellow temple badge. | Character visible in scene. | — | expression in the first frame |

- **expression in the first frame**: Get the expression right in the first frame; the prompt only describes the motion and the change

### Edit

- Cut in the order and lengths of the shot list
- Approach: Rejected Antigravity V3 silent proof attempting 016/017 house style with YoungBoyCharacter holding tiny pepper, annotated TRPV1 comparison, and head profile.
- Rhythm: 4.2s per shot; transitions cut×5

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:03.500 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Red chilli sits on ice-cube saucer as condensation drops and outlined fingertips lift stem.
- Motion beats within the shot: 2.20s
- [antigravity review] Inspected storyboard.jpg / shot sheet for 019-rejected-v3 shot_001: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/019-chilli-illusion/v3/ProofEntry.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 82%, AI-generated video 4%, 3D render 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 96% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 019-rejected-v3: Red chilli sits on ice-cube saucer as condensation drops and outlined fingertips lift stem.
  - Image-to-video motion prompt: Red chilli sits on ice-cube saucer as condensation drops and outlined fingertips lift stem.
  - Full video prompt: Red chilli sits on ice-cube saucer as condensation drops and outlined fingertips lift stem.

</details>

<details class="ref"><summary>#2 00:03.500–00:08.500 · AI-generated video</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear.
- Acting: Discomfort squint (medium) · Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear.
- Framing / light: close-up; centred; camera pan / track; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); warm tone
- [antigravity review] Inspected storyboard.jpg / shot sheet for 019-rejected-v3 shot_002: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/019-chilli-illusion/v3/ProofEntry.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: AI-generated video 69%, 3D render 11%, live action 8% (fused_agent)
- ⚠️ To confirm: Tools say AI-generated video, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- ⚠️ Disputed: Tools say AI-generated video, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: AI-generated
- Basis (tool measurements, not necessarily visible to the eye):
  - A face covers 14% of the frame and appears in 100% of sampled frames: a close-up of a person, flat colour blocks mostly come from walls / clothing, rendered-texture cues down-weighted
  - Photographic texture: noise σ=0.08, 150 colours, 19% flat blocks

- Remake: Source is AI-generated: remake it with a video model; which shots share a call and what it is fed (the source clip, keyframes or first / last frames) depend on the chosen model, see the generation units in the remake plan
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 019-rejected-v3: Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear.
  - Image-to-video motion prompt: Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear.
  - Full video prompt: Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear.

</details>

<details class="ref"><summary>#3 00:08.500–00:13.500 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Annotated TRPV1 channel diagram displays white pointer callouts ('TRPV1 heat receptor', 'Capsaicin', 'Positive ions rush in') over straight vertical lipid columns.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 019-rejected-v3 shot_003: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/019-chilli-illusion/v3/ProofEntry.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 74%, 3D render 10%, 2D animation 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 54% flat colour blocks, 95% of pixels use only 81 colours, 31% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 019-rejected-v3: Annotated TRPV1 channel diagram displays white pointer callouts ('TRPV1 heat receptor', 'Capsaicin', 'Positive ions rush in') over straight vertical lipid columns.
  - Image-to-video motion prompt: Annotated TRPV1 channel diagram displays white pointer callouts ('TRPV1 heat receptor', 'Capsaicin', 'Positive ions rush in') over straight vertical lipid columns.
  - Full video prompt: Annotated TRPV1 channel diagram displays white pointer callouts ('TRPV1 heat receptor', 'Capsaicin', 'Positive ions rush in') over straight vertical lipid columns.

</details>

<details class="ref"><summary>#4 00:13.500–00:17.500 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Split side-by-side cards titled CAPSAICIN and HIGH HEAT contrast double channels inside thin labeled borders.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 019-rejected-v3 shot_004: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/019-chilli-illusion/v3/ProofEntry.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 86%, 3D render 3%, 2D animation 2% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (8% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 76% flat colour blocks, 95% of pixels use only 44 colours, 26% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 019-rejected-v3: Split side-by-side cards titled CAPSAICIN and HIGH HEAT contrast double channels inside thin labeled borders.
  - Image-to-video motion prompt: Split side-by-side cards titled CAPSAICIN and HIGH HEAT contrast double channels inside thin labeled borders.
  - Full video prompt: Split side-by-side cards titled CAPSAICIN and HIGH HEAT contrast double channels inside thin labeled borders.

</details>

<details class="ref"><summary>#5 00:17.500–00:21.000 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Cyan head profile displays tiny label 'Trigeminal nerve relay (simplified)' as pulse travels brainward.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 019-rejected-v3 shot_005: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/019-chilli-illusion/v3/ProofEntry.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 83%, 3D render 4%, 2D animation 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (5% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 63% flat colour blocks, 95% of pixels use only 21 colours, 13% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 4 frames, correlation 0.62) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 019-rejected-v3: Cyan head profile displays tiny label 'Trigeminal nerve relay (simplified)' as pulse travels brainward.
  - Image-to-video motion prompt: Cyan head profile displays tiny label 'Trigeminal nerve relay (simplified)' as pulse travels brainward.
  - Full video prompt: Cyan head profile displays tiny label 'Trigeminal nerve relay (simplified)' as pulse travels brainward.

</details>

<details class="ref"><summary>#6 00:21.000–00:25.000 · code / template render</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Picture: Returns to boy squinting then smiling beside unmelted ice plate at lower right with circular yellow temple badge.
- Acting: Recovery curiosity (medium) · Returns to boy squinting then smiling beside unmelted ice plate at lower right with circular yellow temple badge.
- [antigravity review] Inspected storyboard.jpg / shot sheet for 019-rejected-v3 shot_006: deterministic 2D SVG/Canvas programmatic vector art.
- [antigravity review] Confirmed directly in workspace source: video-engine/src/projects/019-chilli-illusion/v3/ProofEntry.tsx.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 80%, AI-generated video 7%, AI avatar (talking head) 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.07, 178 colours, 17% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Procedural 2D vector frame from UnknownEnergy 019-rejected-v3: Returns to boy squinting then smiling beside unmelted ice plate at lower right with circular yellow temple badge.
  - Image-to-video motion prompt: Returns to boy squinting then smiling beside unmelted ice plate at lower right with circular yellow temple badge.
  - Full video prompt: Returns to boy squinting then smiling beside unmelted ice plate at lower right with circular yellow temple badge.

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
