# How this video was made: VID_20261215_055032_408.mp4

**How it was made**: Mixed production: 2D animation 100% (100% of the duration rests on the visual check, with no AIGC label or frame-rate evidence behind it)

- 0:14 · vertical 9:16 · 7 shots, 2.1s each on average
- Confidence 70%, based on: tool measurements + AI assistant reviewed 7 shots
- ⚠️ 8 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | 2D animation 7 shots (100%) | AI in 2 generations |
| **Packaging** | Possible SFX hits (unconfirmed signal candidates) on: cut ×1 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice（TTS voice-over）, 9 sound effects | voice: TTS voice-over; effects: add from a library at the listed times |

## Content and structure

- The whole video's content was not analysed this time (needs AI image reading); subtitle text is under “Packaging layer”

- No narrative line this time (what each shot is doing in the story needs AI image reading); the “Picture” column of the shot list is a start

## Shot list

| # | Frame | Time | Picture | Camera |
|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 1.2s | Violet quiz board pulls back to smiling host | smooth move |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:01.2 · 0.8s | Bricks descend toward empty pan | smooth move |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:02.0 · 0.6s | White flash, impact strokes and loaded pan | smooth move |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:02.6 · 4.1s | Feathers accumulate beside helmeted worker, beam levels | smooth move |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:06.7 · 1.6s | Podium return and smile fades | smooth move |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:08.3 · 1.3s | Dark iris closes on face | static |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:09.7 · 5.0s | Rain, bag, tears and lit cafe reveal | smooth move |

## Cast, scenes and props

- No cast extracted this time (needs AI image reading); shots where the face detector saw a face (person or character): #6

## Sound

**Voice**

- male-leaning
- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Sound effects** (9)

| Time | Listen | Type | Description | On screen |
|---|---|---|---|---|
| 0.12s | [listen](sfx/sfx_01.wav) | pop | — | — |
| 3.08s | [listen](sfx/sfx_02.wav) | whoosh | — | — |
| 3.62s | [listen](sfx/sfx_03.wav) | hit | — | — |
| 4.19s | [listen](sfx/sfx_04.wav) | ding | — | — |
| 4.67s | [listen](sfx/sfx_05.wav) | hit | — | — |
| 5.42s | [listen](sfx/sfx_06.wav) | ding | — | — |
| 9.59s | [listen](sfx/sfx_07.wav) | whoosh | — | cut |
| 9.88s | [listen](sfx/sfx_08.wav) | whoosh | — | — |
| 13.05s | [listen](sfx/sfx_09.wav) | hit | — | — |

- Remake: take a similar effect from your editor's library and place it at that time

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -15.2 dBFS, peak -1.7 dBFS
- sound runs across cuts, laid in post as one bed (background changes 6.5dB at cuts vs 7.0dB within shots)
- Voice on 34% of the duration, pitch about 133.6Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- Effects source: added in post from an SFX library / editor (added in post from an SFX library / editor 57%, generated with the picture by the video model (native audio) 29%, location sound 14%)

</details>

## Open questions

- Shot #1 (0.0–1.2s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #2 (1.2–2.0s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #3 (2.0–2.6s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #4 (2.6–6.7s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #5 (6.7–8.3s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #6 (8.3–9.7s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Shot #7 (9.7–14.7s): 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were picked off the mix where the sound jumps, so plosives and drum hits can be counted too. Play the stems and each effect under “Sound” to check

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a 3D / animation. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: one picture of your own for each of the 7 shots in the shot list
2. **Generate**: 2 calls (15 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
3. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
4. **Voice**: the original is TTS voice-over; record it yourself or use TTS
5. **Edit**: follow the order and lengths in the shot list; the original has 7 shots at 2.1s each; 3 transitions under “Edit”
6. **Subtitles and styled text**: timing and style under “Packaging layer”
7. **Sound effects**: 9; place similar ones from a library at the times under “Sound”
8. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### AI generation

**2 generations, 15 s in total**

> ⚠️ G1, G2: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json` and have the agent check the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1–#4 | 0.0–6.7s | 6.7s | reference images |
| G2 | #5–#7 | 6.7–14.7s | 8.0s | reference images |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable

</details>

<details><summary>Frames to make first (7)</summary>

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #1 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_001_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot001.png` |
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |
| #3 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_003_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot003.png` |
| #4 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_004_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot004.png` |
| #5 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_005_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot005.png` |
| #6 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_006_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot006.png` |
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |

- **#1 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject centred in frame, camera push-in. Violet quiz board pulls back to smiling host
- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject centred in frame, camera push-in. Bricks descend toward empty pan
- **#3 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the lower middle of the frame, camera push-in. White flash, impact strokes and loaded pan
- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject centred in frame, camera push-in. Feathers accumulate beside helmeted worker, beam levels
- **#5 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject in the upper middle of the frame, camera push-in. Podium return and smile fades
- **#6 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject centred in frame, camera push-in. Dark iris closes on face
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. subject centred in frame, camera push-in. Rain, bag, tears and lit cafe reveal

</details>

<details><summary>G1 · shots #1–#4 · 6.7s</summary>

- reference images: source frames of shots #1, #2, #3, #4 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Violet quiz board pulls back to smiling host (composition: <Picture 1>)
[Shot 2] At 00:01.200, the camera cuts to: Bricks descend toward empty pan (composition: <Picture 2>)
[Shot 3] At 00:02.000, the camera cuts to: White flash, impact strokes and loaded pan (composition: <Picture 3>)
[Shot 4] At 00:02.567, the camera cuts to: Feathers accumulate beside helmeted worker, beam levels (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G2 · shots #5–#7 · 8.0s</summary>

- reference images: source frames of shots #5, #6, #7 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16.
[Shot 1] Podium return and smile fades (composition: <Picture 1>)
[Shot 2] At 00:01.633, the camera cuts to: Dark iris closes on face (composition: <Picture 2>)
[Shot 3] At 00:02.966, the camera cuts to: Rain, bag, tears and lit cafe reveal (composition: <Picture 3>)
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

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 2.1s per shot; transitions cut×3, dissolve×2, flash cut×1

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 2.0–2.1s | #3 | flash cut, 0.1s |
| 2.3–2.8s | #4 | dissolve, 0.5s |
| 8.9–10.6s | #7 | dissolve, 1.7s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:01.200 · 2D animation</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Violet quiz board pulls back to smiling host
- [AI assistant review] Stable dark outlines, simplified limbs and drawn sets with layer changes

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 2D animation 71%, code / template render 11%, 3D render 9% (fused_agent)
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 37% flat colour blocks, 95% of pixels use only 83 colours, 41% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.13) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 2D animation: make a character sheet to lock the style, then generate with a video model (see the generation units); for precise lip sync and motion, build an AE / Live2D / Spine project

</details>

<details class="ref"><summary>#2 00:01.200–00:02.000 · 2D animation</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Bricks descend toward empty pan
- [AI assistant review] Stable dark outlines, simplified limbs and drawn sets with layer changes

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 2D animation 74%, code / template render 7%, AI-generated video 5% (fused_agent)
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.23, 170 colours, 8% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence

- Remake: 2D animation: make a character sheet to lock the style, then generate with a video model (see the generation units); for precise lip sync and motion, build an AE / Live2D / Spine project

</details>

<details class="ref"><summary>#3 00:02.000–00:02.567 · 2D animation + code / editor overlays (static graphics)</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: White flash, impact strokes and loaded pan
- [AI assistant review] Stable dark outlines, simplified limbs and drawn sets with layer changes

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 2D animation 74%, code / template render 7%, AI-generated video 5% (fused_agent)
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.27, 226 colours, 7% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence

- Remake: 2D animation: make a character sheet to lock the style, then generate with a video model (see the generation units); for precise lip sync and motion, build an AE / Live2D / Spine project

</details>

<details class="ref"><summary>#4 00:02.567–00:06.700 · 2D animation</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Feathers accumulate beside helmeted worker, beam levels
- [AI assistant review] Stable dark outlines, simplified limbs and drawn sets with layer changes

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 2D animation 75%, code / template render 7%, AI-generated video 5% (fused_agent)
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.29, 254 colours, 6% flat blocks
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.25) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 2D animation: make a character sheet to lock the style, then generate with a video model (see the generation units); for precise lip sync and motion, build an AE / Live2D / Spine project

</details>

<details class="ref"><summary>#5 00:06.700–00:08.333 · 2D animation</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Podium return and smile fades
- [AI assistant review] Stable dark outlines, simplified limbs and drawn sets with layer changes

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 2D animation 71%, code / template render 11%, 3D render 8% (fused_agent)
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 35% flat colour blocks, 95% of pixels use only 115 colours, 53% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.12) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 2D animation: make a character sheet to lock the style, then generate with a video model (see the generation units); for precise lip sync and motion, build an AE / Live2D / Spine project

</details>

<details class="ref"><summary>#6 00:08.333–00:09.667 · 2D animation + code / editor overlays (static graphics)</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Picture: Dark iris closes on face
- [AI assistant review] Stable dark outlines, simplified limbs and drawn sets with layer changes

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 2D animation 71%, code / template render 13%, 3D render 9% (fused_agent)
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 63% flat colour blocks, 95% of pixels use only 25 colours, 40% axis-aligned edges
  - Per-frame sharpness oscillates periodically (period 2 frames, correlation 0.71) with no duplicate frames: frame interpolation / rate conversion, or just the rhythm of a re-encode (transcodes whose platform tags were stripped show it too); not enough on its own to call AI

- Remake: 2D animation: make a character sheet to lock the style, then generate with a video model (see the generation units); for precise lip sync and motion, build an AE / Live2D / Spine project

</details>

<details class="ref"><summary>#7 00:09.667–00:14.667 · 2D animation</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Picture: Rain, bag, tears and lit cafe reveal
- [AI assistant review] Stable dark outlines, simplified limbs and drawn sets with layer changes

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 2D animation 73%, code / template render 7%, AI-generated video 5% (fused_agent)
- ⚠️ To confirm: 2D animation rests on a single image reader (the tools cannot measure this class): 2D animation is easily confused with code-driven motion graphics and AI video, take another look
- Material: to confirm
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.18, 232 colours, 16% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence

- Remake: 2D animation: make a character sheet to lock the style, then generate with a video model (see the generation units); for precise lip sync and motion, build an AE / Live2D / Spine project

</details>

### Metadata clues

- Encoder: `Lavf62.3.103`

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
