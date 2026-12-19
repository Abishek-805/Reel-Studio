---
videomd: 1
part: remake
tokens: 5599
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Voice**: where the original voice comes from is to confirm; record it yourself or use TTS; delivery per “Acting and emotion”
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 78 BPM, F major)
6. **Sound effects**: 5; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**1 AI video shot → 1 generation unit, 1 MiniMax H3 / H3 Max call; code render / screen capture 6 shots → 1 code project (2 parts)**

### Generation units

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #2 | 5.3–9.8s | generate 5s, trim to 4.5s | reference images |

**Why it is split this way**

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; the voice was recorded by a person: record it separately and mix it in rather than having the video model speak, so copy and timing stay editable

**Frames to make first (1)**

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |

- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. close-up, subject centred in frame. Boy tracks spoon with pupils toward lower-left, opens mouth for spoon contact, retracts spoon empty, holds brief swallow, then sharply winces with angled brows, squeezed-shut eyelids, downturned mouth, cheek heat bloom, tear drop, and rapid 4.5x zoom into mouth

**G1 · shots #2 · 4.5s**

- reference images: source frames of shots #2 (subtitles erased)
- Acting #2 (key): Surprise turning to (strong) · Pupils follow incoming spoon toward mouth, mouth opens round for contact, swallows calmly, then brows snap sharply inward, eyelids clamp shut, lower face flushe (first frame + performance transfer, see “Acting and emotion”)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; coloured ambient light, soft light, warm tones, background clearly blurred.
[Shot 1] Boy tracks spoon with pupils toward lower-left, opens mouth for spoon contact, retracts spoon empty, holds brief swallow, then sharply winces with angled brows, squeezed-shut eyelids, downturned mouth, cheek heat bloom, tear drop, and rapid 4.5x zoom into mouth.Acting (openly expressed, features stay natural): Pupils follow incoming spoon toward mouth, mouth opens round for contact, swallows calmly, then brows snap sharply inward, eyelids clamp shut, lower face flushe; Right hand brings silver spoon to mouth and pulls back down-left; subtle head/hair bounce on sting impact.; at the start Eyes open watching spoon enter from lower-left with relaxed smile; at 0.8s Mouth open receiving chilli ice-cream bite on spoon; at 1.9s Spoon retracted; calm neutral chew just before sting; at 2.6s Peak wince: brows sharply angled, eyes clamped shut, downturned mouth, fiery ora; at 4.4s 4.5x camera push straight into mouth (composition: <Picture 1>)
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

- Part 1: shots #1 (0.0–5.3s)
- Part 2: shots #3–#7 (9.8–30.6s)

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
| #1 | 0.0–5.3s | vector shapes | Opening hook showing a vanilla ice cream scoop resting in a metallic silver spoon over a dark blue radial backdrop with drifting vector snowflakes. Around 01:33s heat shimmer paths briefly pulse behind the scoop, then a red chilli arcs down onto the top of the scoop (03:13s) and red-orange chilli flecks settle across its surface. | static | ground #06192d · #0f2840 #163b50 #f7cf8f #dbecea · drawn #fcd798 #e2f1f2 #8ba8b1 #943931 | — |
| #3 | 9.8–14.5s | vector shapes | Microscopic membrane cross-section zooms from nerve forks into a symmetrical teal transmembrane TRPV1 channel sitting inside a curved peach phospholipid bilayer. As wavy orange heat lines appear above (12:00s), the channel halves separate outward (13:00s), opening a bright central pore through which plus-charged orange ions rush downward into an intracellular orange glow. | static frame, elements move inside it | ground #642f48 · #133b52 #7c4b53 #0d1f34 #eb8e6c · drawn #ef8968 #231721 #48bdc2 #f3d7ad | — |
| #4 | 14.5–16.7s | gradients / colour fields | Large red chilli on deep navy particle backdrop slices open cleanly via animated cross-section mask to reveal light cream pith and pale oval seeds. Above the slice, a stylized gold-and-red ring molecule with label 'Capsaicin' rises into focus. | static | ground #04192f · #0f3b52 #0f2840 #931b2c #e26f48 · drawn #b11a27 #e97f4d #ecd3a2 #4d6a4b | — |
| #5 | 16.7–20.4s | vector shapes | Returns to the transmembrane receptor in the lipid bilayer, this time without any heat waves. Instead, the gold-and-red capsaicin molecule flies in from top-left and docks onto the left receptor subunit (17:26-17:76s), mechanically pulling the channel open (18:26s+) so glowing orange + ions flood downward in a chemical false-alarm firing. | static frame, elements move inside it | ground #622e46 · #133b52 #764351 #0d1f34 #e98c6a · drawn #ef8868 #48c2c7 #f6d59d #25171f | — |
| #6 | 20.4–23.0s | gradients / colour fields | Cyan-outlined human head profile containing a pink-crimson folded brain. A white-gold electrical pulse races from the glowing tongue/lip area along a curved golden nerve fiber up the jaw and into the brain (20:36-22:13s), igniting an expanding warm orange starburst warning inside the somatosensory area (22:76s). | static | ground #071c32 · #0b2e46 #113d54 #e57d5a #5b4e57 · drawn #d66964 #78b6c6 #f4d8c1 #435d68 | — |
| #7 | 23.0–30.6s | vector shapes | Returns cleanly to the exact hero silver spoon and chilli-flecked scoop from shot 1, now visually synthesizing both contradictory stimuli at once: snowflakes drift around the scoop while warm orange radial heat bloom and rising wavy heat lines radiate from the resting chilli (26:66s+), followed by the UnknownEnergy white Like/Subscribe/Bell engagement card appearing cleanly below (28:26s+). | static frame, elements move inside it | ground #061b31 · #182e43 #453a40 #6b4f42 #edf0ef · drawn #fbd595 #e5f0f1 #6c7f80 | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #1 | 0.0–5.3s | #091c31 | #f6d393, centre (0.42, 0.44), radius 0.28 | #fcda9c #dbefee #899085 | 45 | 0.04 0.14 0.75 0.55 | near still |
| scene_02 | #4 | 14.5–16.7s | #091c31 | #9f5549, centre (0.35, 0.45), radius 0.22 | #ec804a #6c4940 #f2e0af | 88 | 0.11 0.14 0.82 0.73 | near still |
| scene_03 | #6 | 20.4–23.0s | #091c31 | #945363, centre (0.52, 0.28), radius 0.23 | #d36864 #609dab #f4d8bc | 60 | 0.15 0.14 0.79 0.74 | near still |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–5.3s · 9 events**

- Ground #06192d; other main colours #0f2840 #163b50 #f7cf8f #dbecea; drawn layer #fcd798 #e2f1f2 #8ba8b1 #943931
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 64%–69%, y 10%–12% · #16354a · [crop](shots/shot_001_st_01.jpg)
- S2. never moves: shape / text block · x 42%–100%, y 12%–19% · #13394d · [crop](shots/shot_001_st_02.jpg)
- S3. never moves: horizontal line · x 8%–40%, y 13%–15% · #b49f80 · [crop](shots/shot_001_st_03.jpg)
- S4. never moves: shape / text block · x 0%–24%, y 18%–35% · #143e52 · [crop](shots/shot_001_st_04.jpg)
- S5. never moves: shape / text block · x 84%–100%, y 29%–33% · #11354b · [crop](shots/shot_001_st_05.jpg)
- S6. never moves: shape / text block · x 94%–100%, y 53%–55% · #153449 · [crop](shots/shot_001_st_06.jpg)
- [crop L1](shots/shot_001_ly_01.jpg) [crop L2](shots/shot_001_ly_02.jpg) · Continuous layer: 23% of the frame moves through the whole shot (x 0%–100%, y 18%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 0.07–4.07s · middle right (x 40%–100%, y 18%–60%) · appears, slides downward, ease-in-out · #f0c587 · [crop](shots/shot_001_el_01.jpg)
2. 0.07–0.53s · middle (x 22%–67%, y 31%–47%) · changes, moves rightward, linear · #fed997 · [crop](shots/shot_001_el_02.jpg)
3. 0.07–0.13s · middle left (x 0%–16%, y 57%–62%) · disappears, instant · #5d92a9 · [crop](shots/shot_001_el_03.jpg)
4. 1.53–3.27s · middle (x 24%–91%, y 18%–66%) · changes, moves upward, ease-in-out · #b79575 · [crop](shots/shot_001_el_04.jpg)
5. 1.53–3.93s · top left (x 4%–38%, y 20%–32%) · changes, unfolds leftward (draw-on / grow / wipe), ease-out · #4c5f3a · [crop](shots/shot_001_el_05.jpg)
6. 1.60–4.60s · bottom right (x 51%–84%, y 68%–78%) · changes, ease-in-out · #6f7177 · [crop](shots/shot_001_el_06.jpg)
7. 1.60–4.60s · bottom left (x 9%–22%, y 68%–78%) · changes, ease-in-out · #060f1c · [crop](shots/shot_001_el_07.jpg)
8. 2.60–2.73s · middle left (x 0%–18%, y 32%–49%) · changes, instant · #264350 · [crop](shots/shot_001_el_08.jpg)
9. 2.67–3.33s · top right (x 51%–100%, y 18%–30%) · changes, moves rightward, ease-in-out · #153b50 · [crop](shots/shot_001_el_09.jpg)

**Motion #3 9.8–14.5s · 6 events**

- Ground #642f48; other main colours #133b52 #7c4b53 #0d1f34 #eb8e6c; drawn layer #ef8968 #231721 #48bdc2 #f3d7ad
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 0%–36% · #0a1e34 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 0%–22%, y 50%–57% · #816363 · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 2%–7%, y 58%–61% · #7d565c · [crop](shots/shot_003_st_03.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 21% of the frame moves through the whole shot (x 0%–98%, y 12%–79%), e.g. drifting gradients, particle flow, breathing glow
1. 10.37–11.63s · middle left (x 0%–22%, y 31%–51%) · changes, moves downward, linear · #f48071 · [crop](shots/shot_003_el_01.jpg)
2. 10.37–11.63s · middle right (x 69%–100%, y 32%–54%) · changes, moves rightward, linear · #f27d6b · [crop](shots/shot_003_el_02.jpg)
3. 10.37–10.63s · bottom (x 0%–100%, y 85%–100%) · changes, moves rightward, linear · #481e40 · [crop](shots/shot_003_el_03.jpg)
4. 12.90–12.97s · bottom (x 9%–87%, y 68%–78%) · changes, instant · #72394a · [crop](shots/shot_003_el_04.jpg)
5. 13.97–14.03s · bottom (x 24%–71%, y 69%–76%) · disappears, instant · #36212c · [crop](shots/shot_003_el_05.jpg)
6. 14.17–14.43s · top (x 49%–56%, y 22%–31%) · appears, ease-in-out · #cf7f58 · [crop](shots/shot_003_el_06.jpg)

**Motion #4 14.5–16.7s · 3 events**

- Ground #04192f; other main colours #0f3b52 #0f2840 #931b2c #e26f48; drawn layer #b11a27 #e97f4d #ecd3a2 #4d6a4b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 12%–41% · #154054 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: horizontal line · x 8%–40%, y 13%–15% · #b29f81 · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 0%–20%, y 38%–56% · #143e52 · [crop](shots/shot_004_st_03.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 10% of the frame moves through the whole shot (x 0%–100%, y 14%–79%), e.g. drifting gradients, particle flow, breathing glow
1. 14.57–15.10s · middle (x 24%–82%, y 35%–51%) · changes, moves leftward, ease-out · #952f44 · [crop](shots/shot_004_el_01.jpg)
2. 15.17–15.23s · bottom right (x 69%–80%, y 69%–75%) · appears, instant · #060d1c · [crop](shots/shot_004_el_02.jpg)
3. 15.90–16.63s · top (x 36%–51%, y 26%–32%) · appears, slides upward, ease-in · #dea467 · [crop](shots/shot_004_el_03.jpg)

**Motion #5 16.7–20.4s · 4 events**

- Ground #622e46; other main colours #133b52 #764351 #0d1f34 #e98c6a; drawn layer #ef8868 #48c2c7 #f6d59d #25171f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–54%, y 26%–82% · #f37e6e · [crop](shots/shot_005_st_01.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 13% of the frame moves through the whole shot (x 0%–98%, y 12%–78%), e.g. drifting gradients, particle flow, breathing glow
1. 16.80–18.40s · middle (x 18%–71%, y 22%–52%) · changes, unfolds downward (draw-on / grow / wipe), ease-in · #247779 · [crop](shots/shot_005_el_01.jpg)
2. 16.87–17.27s · top left (x 0%–24%, y 14%–33%) · changes, moves rightward, ease-in-out · #cc8162 · [crop](shots/shot_005_el_02.jpg)
3. 17.53–17.60s · bottom (x 13%–82%, y 69%–76%) · disappears, instant · #36212c · [crop](shots/shot_005_el_03.jpg)
4. 20.13–20.20s · bottom (x 20%–73%, y 69%–76%) · disappears, instant · #34202b · [crop](shots/shot_005_el_04.jpg)

**Motion #6 20.4–23.0s · 2 events**

- Ground #071c32; other main colours #0b2e46 #113d54 #e57d5a #5b4e57; drawn layer #d66964 #78b6c6 #f4d8c1 #435d68
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 0%–100%, y 12%–66% · #164054 · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: horizontal line · x 8%–40%, y 13%–15% · #b29f81 · [crop](shots/shot_006_st_02.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 3% of the frame moves through the whole shot (x 0%–100%, y 14%–78%), e.g. drifting gradients, particle flow, breathing glow
1. 21.63–22.57s · top (x 38%–67%, y 19%–39%) · changes, moves leftward, ease-in · #d5684d · [crop](shots/shot_006_el_01.jpg)
2. 22.10–22.97s · bottom (x 9%–84%, y 68%–78%) · changes, ease-in-out · #63666b · [crop](shots/shot_006_el_02.jpg)

**Motion #7 23.0–30.6s · 4 events**

- Ground #061b31; other main colours #182e43 #453a40 #6b4f42 #edf0ef; drawn layer #fbd595 #e5f0f1 #6c7f80
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 72%–100%, y 12%–32% · #143b50 · [crop](shots/shot_007_st_01.jpg)
- S2. never moves: shape / text block · x 8%–24%, y 13%–15% · #cb9f53 · [crop](shots/shot_007_st_02.jpg)
- S3. never moves: shape / text block · x 0%–2%, y 21%–24% · #11354b · [crop](shots/shot_007_st_03.jpg)
- S4. never moves: shape / text block · x 44%–58%, y 21%–26% · #be0f24 · [crop](shots/shot_007_st_04.jpg)
- S5. never moves: shape / text block · x 0%–5%, y 54%–56% · #11334a · [crop](shots/shot_007_st_05.jpg)
- S6. never moves: shape / text block · x 94%–98%, y 54%–56% · #153449 · [crop](shots/shot_007_st_06.jpg)
- [crop L1](shots/shot_007_ly_01.jpg) [crop L2](shots/shot_007_ly_02.jpg) · Continuous layer: 19% of the frame moves through the whole shot (x 0%–100%, y 9%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 23.10–23.57s · middle (x 0%–67%, y 26%–54%) · changes, moves rightward, linear · #d1b580 · [crop](shots/shot_007_el_01.jpg)
2. 25.63–25.90s · middle (x 0%–93%, y 12%–62%) · changes, moves rightward, ease-in-out · #5c4740 · [crop](shots/shot_007_el_02.jpg)
3. 26.50–27.03s · middle (x 2%–89%, y 20%–77%) · changes, moves leftward, ease-out · #725544 · [crop](shots/shot_007_el_03.jpg)
4. 28.03–28.23s · middle (x 11%–89%, y 19%–76%) · changes, linear · #edcea8 · [crop](shots/shot_007_el_04.jpg)

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #2 | A | Surprise turning to (strong) ★key | Pupils follow incoming spoon toward mouth, mouth opens round for contact, swallows calmly, then brows snap sharply inward, eyelids clamp shut, lower face flushe | Right hand brings silver spoon to mouth and pulls back down-left; subtle head/hair bounce on sting impact.; 0.0s Eyes open watching spoon enter from lower-left with relaxed smile; 0.8s Mouth open receiving chilli ice-cream bite on spoon; 1.9s Spoon retracted; calm neutral chew just before sting; 2.6s Peak wince: brows sharply angled, eyes clamped shut, downturned mouth, fiery ora; 4.4s 4.5x camera push straight into mouth | — | first frame + performance transfer |

- **first frame + performance transfer**: The emotion is the point of the shot: get the expression right in the first frame; if that is not enough, act it once on camera and transfer the performance to the character (Runway Act-Two, Kling Motion Control, Wan Animate)
