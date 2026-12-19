---
videomd: 1
part: remake
tokens: 4796
---

## Remake plan

### Step by step

This is a 3D / animation. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: one picture of your own for each of the 14 shots in the shot list
2. **Generate**: 8 calls (59 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
3. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
4. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
5. **Voice**: the original is TTS voice-over; record it yourself or use TTS
6. **Edit**: follow the order and lengths in the shot list; the original has 14 shots at 4.9s each; 7 transitions under “Edit”
7. **Subtitles and styled text**: timing and style under “Packaging layer”
8. **Sound effects**: 14; place similar ones from a library at the times under “Sound”
9. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**10 2D animation shots → 8 generation units, 8 MiniMax H3 / H3 Max calls; code render / screen capture 4 shots → 1 code project (2 parts)**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1, #2 | 0.0–6.2s | generate 7s, trim to 6.2s | reference images |
| G2 | #6 | 12.0–16.3s | generate 5s, trim to 4.3s | reference images |
| G3 | #7 | 16.3–24.6s | generate 9s, trim to 8.2s | reference images |
| G4 | #8 | 24.6–35.8s | generate 12s, trim to 11.2s | reference images |
| G5 | #9, #10 | 35.8–43.5s | 7.7s | reference images |
| G6 | #11 | 43.5–52.5s | 8.9s | reference images |
| G7 | #12 | 52.5–54.7s | generate 4s, trim to 2.3s | reference images |
| G8 | #13 | 54.7–64.5s | 9.7s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable

**Frames to make first (10)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #1 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_001_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot001.png` |
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |
| #6 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_006_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot006.png` |
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |
| #8 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_008_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot008.png` |
| #9 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_009_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot009.png` |
| #10 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_010_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot010.png` |
| #11 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_011_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot011.png` |
| #12 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_012_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot012.png` |
| #13 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_013_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot013.png` |

- **#1 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases
- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases
- **#6 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases
- **#8 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases
- **#9 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases
- **#10 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases
- **#11 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases
- **#12 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases
- **#13 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower right of the frame. Presenter-led motion design with inset media and highlighted phrases

**G1 · shots #1, #2 · 6.2s**

- reference images: source frames of shots #1, #2 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 1>)
[Shot 2] At 00:02.233, the camera cuts to: Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G2 · shots #6 · 4.3s**

- reference images: source frames of shots #6 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G3 · shots #7 · 8.2s**

- reference images: source frames of shots #7 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G4 · shots #8 · 11.2s**

- reference images: source frames of shots #8 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G5 · shots #9, #10 · 7.7s**

- reference images: source frames of shots #9, #10 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 1>)
[Shot 2] At 00:01.033, the camera cuts to: Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G6 · shots #11 · 8.9s**

- reference images: source frames of shots #11 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G7 · shots #12 · 2.3s**

- reference images: source frames of shots #12 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

**G8 · shots #13 · 9.7s**

- reference images: source frames of shots #13 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Presenter-led motion design with inset media and highlighted phrases (composition: <Picture 1>)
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

- Part 1: shots #3–#5 (6.2–12.0s)
- Part 2: shots #14 (64.5–68.4s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #3 | 6.2–9.0s | vector shapes | Presenter-led motion design with inset media and highlighted phrases | static frame, elements move inside it | white | — |
| #4 | 9.0–10.8s | vector shapes | Presenter-led motion design with inset media and highlighted phrases | static frame, elements move inside it | white | — |
| #5 | 10.8–12.0s | vector shapes | Presenter-led motion design with inset media and highlighted phrases | static frame, elements move inside it | ground #131312 · #585946 #3b2624 #752f3a #9e5351 · drawn #128798 #a42529 #675356 #bb9b8c | — |
| #14 | 64.5–68.4s | vector shapes | Presenter-led motion design with inset media and highlighted phrases | static | ground #3b393a · #3a3535 #171715 #31221f #080506 · drawn #0d0a0a #301613 #cbc7c9 #b23281 | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #14 | 64.5–68.4s | #3b3a36 | #1f1f19, centre (0.69, 0.87), radius 0.19 | #160d0a #ad1595 | 93 | 0.11 0.17 0.86 0.88 | near still |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #3 6.2–9.0s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #4 9.0–10.8s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #5 10.8–12.0s (wipe in) · 5 events**

- Ground #131312; other main colours #585946 #3b2624 #752f3a #9e5351; drawn layer #128798 #a42529 #675356 #bb9b8c
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 64% of the frame moves through the whole shot (x 0%–100%, y 2%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 11.57–11.97s · middle (x 0%–100%, y 51%–82%) · changes, moves rightward, ease-in · #595557 · [crop](shots/shot_005_el_01.jpg)
2. 11.83–11.97s · top (x 0%–100%, y 0%–6%) · changes, instant · #575557 · [crop](shots/shot_005_el_02.jpg)
3. 11.83–11.97s · top (x 0%–100%, y 8%–40%) · changes, moves leftward, instant · #595557 · [crop](shots/shot_005_el_03.jpg)
4. 11.83–11.97s · middle left (x 0%–20%, y 51%–67%) · changes, moves leftward, instant · #595557 · [crop](shots/shot_005_el_04.jpg)
5. 11.97–12.03s · bottom left (x 0%–58%, y 92%–100%) · changes, instant · #595557 · [crop](shots/shot_005_el_05.jpg)

**Motion #14 64.5–68.4s · 1 events**

- Ground #3b393a; other main colours #3a3535 #171715 #31221f #080506; drawn layer #0d0a0a #301613 #cbc7c9 #b23281
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 6%–28%, y 16%–22% · #17120e · [crop](shots/shot_014_st_01.jpg)
- S2. never moves: shape / text block · x 32%–42%, y 16%–19% · #0b0909 · [crop](shots/shot_014_st_02.jpg)
- S3. never moves: shape / text block · x 76%–87%, y 16%–19% · #0c0908 · [crop](shots/shot_014_st_03.jpg)
- S4. never moves: shape / text block · x 54%–75%, y 17%–19% · #34140f · [crop](shots/shot_014_st_04.jpg)
- S5. never moves: shape / text block · x 14%–84%, y 44%–64% · #151314 · [crop](shots/shot_014_st_05.jpg)
- S6. never moves: shape / text block · x 18%–30%, y 46%–53% · #3c0e05 · [crop](shots/shot_014_st_06.jpg)
- S7. never moves: shape / text block · x 31%–42%, y 48%–51% · #0b090b · [crop](shots/shot_014_st_07.jpg)
- S8. never moves: shape / text block · x 56%–89%, y 71%–100% · #161510 · [crop](shots/shot_014_st_08.jpg)
1. 64.67–65.07s · middle (x 36%–64%, y 55%–58%) · appears, linear · #868383 · [crop](shots/shot_014_el_01.jpg)
