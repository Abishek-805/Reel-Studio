---
videomd: 1
part: remake
tokens: 2991
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below. 28% of the time is a AI visual short / montage; its steps are included.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Generate**: 1 call (10 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
3. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
4. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
5. **Voice**: the original is TTS voice-over; record it yourself or use TTS
6. **Edit**: follow the order and lengths in the shot list; the original has 7 shots at 5.0s each
7. **Subtitles and styled text**: timing and style under “Packaging layer”
8. **Music**: find a track at the same tempo and mood (source: to confirm, about 92 BPM, F major)
9. **Sound effects**: 14; place similar ones from a library at the times under “Sound”
10. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**1 AI video shot → 1 generation unit, 1 MiniMax H3 / H3 Max call; code render / screen capture 6 shots → 1 code project (2 parts)**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #4 | 7.4–17.4s | 9.9s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable

**Frames to make first (1)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #4 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_004_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot004.png` |

- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper middle of the frame, camera push-in. Inside onion brick tissue, cell fracture mixes cyan pac-man enzymes with reactive dots into rising gas

**G1 · shots #4 · 9.9s**

- reference images: source frames of shots #4 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; night / low-light ambient, no dedicated fill, soft light, cool tones, background slightly soft.
[Shot 1] Inside onion brick tissue, cell fracture mixes cyan pac-man enzymes with reactive dots into rising gas. (composition: <Picture 1>)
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

- Part 1: shots #1–#3 (0.0–7.4s)
- Part 2: shots #5–#7 (17.4–35.0s)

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
| #1 | 0.0–1.4s | vector shapes | Introduce slicing knife meeting layered purple onion bulb on wooden cutting board. | static frame, elements move inside it | orange, red, purple | — |
| #2 | 1.4–5.1s | gradients / colour fields | Cut immediately to an extreme close-up blinking eye reacting with irritation. | static | ground #352534 · #d2855e #7d564c #eca775 #a77059 · drawn #dfa173 #301d2f #e5dddd #6dbbc6 | — |
| #3 | 5.1–7.4s | vector shapes | Knife presses deeper through the whole purple onion. | static frame, elements move inside it | purple, white | — |
| #5 | 17.4–19.5s | vector shapes | Halved purple onion emits golden gas wisps upward. | static frame, elements move inside it | ground #0f1f38 · #383749 #ac7555 #844941 #c8a286 · drawn #fae1d1 #d09566 #e2aeba #9d7159 | — |
| #6 | 19.5–31.6s | gradients / colour fields | Rising gas wisps sweep across the nose and sting the close-up eye surface. | static | ground #644242 · #d98860 #885b4e #b0755b #382837 · drawn #e09f72 #311e30 #e5d9da | — |
| #7 | 31.6–35.0s | vector shapes | Reveal how tears flush reactive gas away, ending with Subscribe engagement overlay. | static frame, elements move inside it | orange, red, blue | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #2 | 1.4–5.1s | #6f544b | #f0b685, centre (0.41, 0.46), radius 0.43 | #dda272 #2f2030 #c1dbde | 71 | 0.08 0.15 0.78 0.73 | near still |
| scene_02 | #5 | 17.4–19.5s | #182b3b | #e0cda3, centre (0.26, 0.35), radius 0.41 | #f7dace #a67759 #d59f7a | 121 | 0.04 0.11 0.97 0.80 | near still |
| scene_03 | #6 | 19.5–21.0s | #684c45 | #ddacaf, centre (0.41, 0.39), radius 0.47 | #d6a077 #f0d8d9 #251c1f | 146 | 0.03 0.14 0.79 0.74 | zoom out 1%/s |
| scene_04 | #6 | 21.0–31.6s | #76584c | #eab488, centre (0.40, 0.47), radius 0.42 | #e0a272 #341f31 #bddde0 | 62 | 0.03 0.14 0.85 0.73 | morphs in from the last scene |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–1.4s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #2 1.4–5.1s · 2 events**

- Ground #352534; other main colours #d2855e #7d564c #eca775 #a77059; drawn layer #dfa173 #301d2f #e5dddd #6dbbc6
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 83%–100% · #362734 · [crop](shots/shot_002_st_01.jpg)
- [crop L1](shots/shot_002_ly_01.jpg) [crop L2](shots/shot_002_ly_02.jpg) · Continuous layer: 4% of the frame moves through the whole shot (x 22%–73%, y 30%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 2.03–3.43s · middle (x 11%–78%, y 30%–44%) · changes, moves leftward, ease-in-out · #65b2c3 · [crop](shots/shot_002_el_01.jpg)
2. 4.97–5.03s · bottom (x 27%–69%, y 69%–71%) · changes, instant · #ab6c52 · [crop](shots/shot_002_el_02.jpg)

**Motion #3 5.1–7.4s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #5 17.4–19.5s · 0 events**

- Ground #0f1f38; other main colours #383749 #ac7555 #844941 #c8a286; drawn layer #fae1d1 #d09566 #e2aeba #9d7159
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 5% of the frame moves through the whole shot (x 24%–78%, y 16%–76%), e.g. drifting gradients, particle flow, breathing glow

**Motion #6 19.5–31.6s · 3 events**

- Ground #644242; other main colours #d98860 #885b4e #b0755b #382837; drawn layer #e09f72 #311e30 #e5d9da
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 40%–100%, y 6%–55% · #d9805a · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 48%–60%, y 49%–54% · #ed9665 · [crop](shots/shot_006_st_02.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 4%–87%, y 24%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 21.93–22.53s · top (x 0%–82%, y 2%–62%) · changes, moves rightward, linear · #8c6b61 · [crop](shots/shot_006_el_01.jpg)
2. 23.40–23.47s · bottom (x 31%–62%, y 69%–76%) · changes, instant · #47332d · [crop](shots/shot_006_el_02.jpg)
3. 30.73–31.13s · middle (x 13%–78%, y 29%–41%) · changes, moves leftward, ease-in-out · #ad8c76 · [crop](shots/shot_006_el_03.jpg)

**Motion #7 31.6–35.0s · 0 events**

- No element motion measured (still picture or only slight changes)
