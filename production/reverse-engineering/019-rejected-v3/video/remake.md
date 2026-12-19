---
videomd: 1
part: remake
tokens: 3935
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
3. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**1 AI video shot → 1 generation unit, 1 MiniMax H3 / H3 Max call; code render / screen capture 5 shots → 1 code project (2 parts)**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #2 | 3.5–8.5s | 5.0s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture

**Frames to make first (1)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |

- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. close-up, subject centred in frame, camera pan / track. Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear

**G1 · shots #2 · 5.0s**

- reference images: source frames of shots #2 (subtitles erased)
- Acting #2 (key): Discomfort squint (medium) · Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear. (expression in the first frame, see “Acting and emotion”)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; coloured ambient light, soft light, warm tones, background clearly blurred.
[Shot 1] Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear.Acting (moderate, not exaggerated): Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear.; Character visible in scene. (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**Prompt guides for MiniMax H3 / H3 Max**

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md
- https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md
- https://fuser.studio/articles/minimax-h3-prompt-guide
- https://fal.ai/learn/devs/minimax-h3-prompting-guide

### Code composition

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

**Motion #1 0.0–3.5s · 3 events**

- Ground #242128; other main colours #453632 #576359 #9f7f56 #e9c78e; drawn layer #eecd95 #8c8657 #7ea0a4 #ea4e2f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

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

**Motion #3 8.5–13.5s · 2 events**

- Ground #081c35; other main colours #162b42 #283c4b #425a5d #479395; drawn layer #9ae0dc #53aca9 #e9c083 #986e50
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 18%–23%, y 31%–32% · #253848 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 53%–61%, y 48%–52% · #399e9e · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 34%–47%, y 49%–53% · #2b848b · [crop](shots/shot_003_st_03.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 18% of the frame moves through the whole shot (x 0%–100%, y 21%–91%), e.g. drifting gradients, particle flow, breathing glow
1. 9.23–11.03s · middle (x 11%–71%, y 52%–60%) · changes, moves leftward, ease-out · #296367 · [crop](shots/shot_003_el_01.jpg)
2. 9.97–11.03s · top (x 38%–62%, y 22%–28%) · disappears, linear · #14374d · [crop](shots/shot_003_el_02.jpg)

**Motion #4 13.5–17.5s · 0 events**

- Ground #0b1e37; other main colours #102741 #16344a #384e57 #4d7a7c; drawn layer #459a9b #90d9d7 #deb57d #876c50
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 48%–52%, y 18%–25% · #1a3b55 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 17%–34%, y 19%–22% · #8adbd8 · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 65%–84%, y 19%–22% · #caa26c · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: shape / text block · x 17%–34%, y 22%–24% · #7399a6 · [crop](shots/shot_004_st_04.jpg)
- S5. never moves: shape / text block · x 29%–68%, y 29%–70% · #1e4b5d · [crop](shots/shot_004_st_05.jpg)
- S6. never moves: shape / text block · x 8%–22%, y 37%–54% · #96d5cf · [crop](shots/shot_004_st_06.jpg)
- S7. never moves: shape / text block · x 78%–84%, y 44%–50% · #3ca2a3 · [crop](shots/shot_004_st_07.jpg)
- S8. never moves: shape / text block · x 64%–71%, y 44%–51% · #369799 · [crop](shots/shot_004_st_08.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 6% of the frame moves through the whole shot (x 2%–98%, y 26%–54%), e.g. drifting gradients, particle flow, breathing glow

**Motion #5 17.5–21.0s · 1 events**

- Ground #0e1735; other main colours #114467 #0d3357 #0f2647 #205479; drawn layer #d48371 #85d6e2 #f1cdbd #588697
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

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

**Motion #6 21.0–25.0s · 0 events**

- No element motion measured (still picture or only slight changes)

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #2 | A | Discomfort squint (medium) ★key | Boy lifts tiny pepper to mouth in dim wood kitchen, bites tip awkwardly, then squints without orange mouth-heat halo or tear. | Character visible in scene. | — | expression in the first frame |
| #6 | A | Recovery curiosity (medium) ★key | Returns to boy squinting then smiling beside unmelted ice plate at lower right with circular yellow temple badge. | Character visible in scene. | — | expression in the first frame |

- **expression in the first frame**: Get the expression right in the first frame; the prompt only describes the motion and the change
