---
videomd: 1
part: remake
tokens: 3396
---

## Remake plan

### Step by step

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS; delivery per “Acting and emotion”
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 122 BPM, F major)
6. **Sound effects**: 5; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

**code render / screen capture 6 shots → 1 code project**

### Code composition

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#6 (0.0–37.0s)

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
| #1 | 0.0–4.7s | vector shapes | Boy in orange shirt inside an ice-cream shop watches a silver spoon holding a pink sprinkled scoop rise smoothly toward his mouth (00:00-01:03s), bites and retracts the empty spoon while chewing calmly (01:90-02:40s), then abruptly winces as eyebrows tilt sharply inward, eyes shut tight, mouth frowns downward, and amber forehead lightning bolts flash at upper-left hairline (03:16-04:70s). | static frame, elements move inside it | red | — |
| #2 | 4.7–8.9s | vector shapes | Holds in the same ice-cream parlor as forehead bolts fade out (04:73-06:30s) and the boy's eyes open wide again, holding the intact pink ice-cream spoon down away from his mouth while looking puzzled toward the viewer/forehead ('But the ice cream never touched your forehead. So what happened?'). | static frame, elements move inside it | red | — |
| #3 | 8.9–12.3s | gradients / colour fields | Inside-mouth cutaway framing an upper arch of white teeth and a ribbed pink hard palate. A pink ice-cream scoop rises onto the roof of the mouth and melts away into three concentric cyan-white cold ripple rings ('That icy bite chilled the roof of your mouth.'). | static frame, elements move inside it | ground #174361 · #c86050 #e88a63 #a53e4c #b5afa9 · drawn #3e263e #bbb1a3 #fbefd8 #f48f76 | — |
| #4 | 12.3–26.4s | gradients / colour fields | Medical cutaway side-profile head outlined in electric cyan over concentric dark-navy rings. An initial zoom highlights the glowing blue mouth branch sending pulses toward a bright relay node, which joins with the amber forehead branch feeding into the skull; finally amber sparks ignite both forehead temple and lightning flash ('Scientists think a nerve may explain the rest... That's called referred pain.'). | static | ground #123054 · #174568 #121939 #265b83 #995862 · drawn #e0997e #a6e2e5 #599daf #131822 | — |
| #5 | 26.4–31.4s | vector shapes | Cuts back to the boy inside the same ice-cream shop. He blinks playfully while his left mouth cools/pulses, winces briefly again as a crisp amber bolt flashes at his forehead temple (29:10-29:33s), then recovers with wide smiling eyes to punch home 'So your mouth gets cold, and your forehead gets the blame.' | static | red, blue | — |
| #6 | 31.4–37.0s | gradients / colour fields | Next-episode continuity bridge on the same ice-cream shop counter: a clear vector glass bowl holding pale raw dough smoothly inflates upward into a tall golden airy loaf dome as the narration asks 'Next, what makes bread rise?' alongside the white UnknownEnergy Like/Subscribe/Bell card. | static | ground #124461 · #b7b0a2 #487478 #a0464e #978f79 · drawn #b6ae9e #def3e6 #fbc882 #0b1d2f | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #3 | 8.9–12.3s | #a34561 | #c0bdbb, centre (0.46, 0.22), radius 0.39 | #d4a48e #3c253a #f5f0da | 73 | 0.02 0.01 0.94 0.73 | near still |
| scene_02 | #4 | 12.3–15.0s | #163354 | #885c71, centre (0.52, 0.36), radius 0.35 | #9adde3 #e09787 #101b28 | 33 | 0.17 0.14 0.81 0.74 | near still |
| scene_03 | #4 | 15.0–18.3s | #173558 | #599eb3, centre (0.60, 0.27), radius 0.30 | #8fd8e0 #e7a88f #101c29 | 29 | 0.18 0.02 0.97 0.74 | morphs in from the last scene, zoom in 5%/s, pans (+1.5%, -1.5%)/s |
| scene_04 | #4 | 18.3–20.5s | #163254 | #5594a7, centre (0.56, 0.43), radius 0.35 | #78ced8 #d39479 #efdfd2 | 36 | 0.17 0.14 0.97 0.79 | morphs in from the last scene, pans (-0.3%, +1.6%)/s |
| scene_05 | #4 | 20.5–26.4s | #163254 | #bc8e5f, centre (0.48, 0.33), radius 0.32 | #e4a175 #99dadd | 35 | 0.15 0.14 0.96 0.73 | morphs in from the last scene |
| scene_06 | #6 | 31.4–37.0s | #164561 | #efc577, centre (0.50, 0.27), radius 0.48 | #b6bca9 #fbd28c | 75 | 0.01 0.01 0.94 0.58 | near still |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #1 0.0–4.7s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #2 4.7–8.9s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #3 8.9–12.3s · 2 events**

- Ground #174361; other main colours #c86050 #e88a63 #a53e4c #b5afa9; drawn layer #3e263e #bbb1a3 #fbefd8 #f48f76
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 53%–58%, y 57%–59% · #ab2d48 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 39%–44%, y 59%–60% · #af3048 · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 47%–52%, y 59%–60% · #af3048 · [crop](shots/shot_003_st_03.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 24%–71%, y 24%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 8.93–9.20s · middle (x 31%–60%, y 48%–69%) · changes, moves upward, ease-out · #861e3a · [crop](shots/shot_003_el_01.jpg)
2. 9.13–11.27s · middle (x 31%–60%, y 38%–46%) · changes, ease-in-out · #5a2940 · [crop](shots/shot_003_el_02.jpg)

**Motion #4 12.3–26.4s · 5 events**

- Ground #123054; other main colours #174568 #121939 #265b83 #995862; drawn layer #e0997e #a6e2e5 #599daf #131822
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: shape / text block · x 8%–27%, y 13%–15% · #b09b54 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 0%–18%, y 22%–73% · #205c8b · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 0%–100%, y 85%–100% · #141333 · [crop](shots/shot_004_st_03.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 16% of the frame moves through the whole shot (x 13%–98%, y 18%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 17.60–25.67s · middle (x 29%–64%, y 42%–60%) · changes, moves leftward, ease-out · #184565 · [crop](shots/shot_004_el_01.jpg)
2. 21.73–26.33s · top left (x 11%–53%, y 15%–34%) · changes, moves leftward, linear · #a2695a · [crop](shots/shot_004_el_02.jpg)
3. 24.20–26.33s · top (x 9%–87%, y 15%–35%) · changes, moves leftward, linear · #955665 · [crop](shots/shot_004_el_03.jpg)
4. 24.87–26.20s · middle right (x 53%–89%, y 25%–68%) · changes, moves downward, ease-in · #1f527c · [crop](shots/shot_004_el_04.jpg)
5. 24.87–26.20s · middle left (x 9%–47%, y 36%–64%) · changes, moves rightward, linear · #205c83 · [crop](shots/shot_004_el_05.jpg)

**Motion #5 26.4–31.4s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #6 31.4–37.0s · 2 events**

- Ground #124461; other main colours #b7b0a2 #487478 #a0464e #978f79; drawn layer #b6ae9e #def3e6 #fbc882 #0b1d2f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- Continuous layer: 2% of the frame moves through the whole shot (x 22%–76%, y 69%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 31.70–33.97s · middle (x 16%–76%, y 25%–56%) · changes, unfolds upward (draw-on / grow / wipe), linear · #f2b17a · [crop](shots/shot_006_el_01.jpg)
2. 34.43–34.63s · bottom (x 11%–78%, y 62%–78%) · appears, linear · #f9f7f4 · [crop](shots/shot_006_el_02.jpg)

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #1 | A | Surprise turning to (strong) ★key | Pupils follow spoon into open mouth, relaxes calmly as spoon leaves, then brows snap sharply down, eyelids squeeze shut, downturned mouth, forehead lights up wi | Right hand brings spoon to mouth and pulls back down-left; mild head jolt on brain freeze strike.; 0.0s Open cheerful gaze watching incoming pink ice-cream spoon; 1.0s Mouth open biting scoop off spoon; 2.4s Calm chewing pause before pain onset; 3.2s Peak wince: clamped lids, angled brows, frown mouth, forehead lightning flare | — | first frame + performance transfer |
| #2 | A | Curiosity / bewilder (medium) ★key | Eyelids open from tight wince into wide almond curiosity as hairline glow disappears. | Right hand holds pink scoop steady below chin level showing distance from forehead.; 0.0s Finishing wince squeeze with forehead lightning active; 2.0s Eyes open wide, relaxed mouth, spoon held below mouth | — | expression in the first frame |
| #5 | A | Amused recognition (medium) | Natural blink, sharp brief squint wince synchronized with forehead flash, recovering into bright friendly open-eyed smile. | Chest-up seated pose centered in parlor.; 0.0s Calm friendly open-eyed smile with gentle blink; 2.7s Brief forehead wince and temple lightning flash; 3.8s Recovered wide-eyed smile | — | expression in the first frame |

- **first frame + performance transfer**: The emotion is the point of the shot: get the expression right in the first frame; if that is not enough, act it once on camera and transfer the performance to the character (Runway Act-Two, Kling Motion Control, Wan Animate)
- **expression in the first frame**: Get the expression right in the first frame; the prompt only describes the motion and the change
