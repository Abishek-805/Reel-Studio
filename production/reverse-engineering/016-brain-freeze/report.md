# How this video was made: YouTube.mp4

**In one line**: Explains brain freeze as referred pain: freezing cold hits nerves in the roof of the mouth that share wiring with forehead sensation, so your brain misattributes where it hurts.
**How it was made**: Mixed production: code / template render 100%

- 0:37 · vertical 9:16 · 6 shots, 6.2s each on average
- Confidence 87%, based on: tool measurements + antigravity reviewed 6 shots
- ⚠️ 2 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **The hook**: 0.0-4.7s opens with a relatable human reaction: boy eats one big spoonful of strawberry ice cream and immediately winces as lightning bolts strike his forehead before learning 'the ice cream never tou
- Original stylized Boy character (`Kid`) carries both the opening problem, physical ice-cream bite, forehead pain lightning, and ending visual symmetry without complex UI labels.
- Spatial continuity counter teaser (31.4-37.0s): swaps out the boy cleanly on the exact same striped shop counter for the clear dough bowl bridging into episode 017 (Bread Rising).

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 6 shots (100%) | screen recording / motion graphics in code |
| **Packaging** | Stickers / GIFs: static sticker / image ×4, animated sticker / GIF ×1 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice（TTS voice-over）, music (122 BPM, to confirm), 3 distinct effects (5 hits) | voice: TTS voice-over; music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

- The narrative line below comes from reading each shot; the lines were not transcribed separately, subtitle text is under “Packaging layer”

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–4.7s | #1 | grab attention | Open with an immediate human cause-and-effect paradox: taking a single cold bite of ice cream unexpectedly makes your forehead hurt. |
| 4.7–8.9s | #2 | set the scene | Emphasize the spatial mismatch: the cold ice cream stays in the mouth while the pain registers on the forehead. |
| 8.9–12.3s | #3 | add information | Locate the actual physical trigger inside the upper palate where extreme cold hits oral nerves. |
| 12.3–26.4s | #4 | show evidence | Demonstrate shared trigeminal/palate nerve junction so a cold signal from the mouth registers visually as pain in the forehead. |
| 26.4–31.4s | #5 | deliver the conclusion | Bring back the human boy to reinforce mouth-cold vs forehead-blame symmetry in one quick beat. |
| 31.4–37.0s | #6 | call to action | Prompt subscription and seamlessly tease the very next film (017 Bread Rising) on the same counter. |

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 4.7s | grab attention: Open with an immediate human cause-and-effec… | Boy in orange shirt inside an ice-cream shop watches a silve… | smooth move |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:04.7 · 4.1s | set the scene: Emphasize the spatial mismatch: the cold ice … | Holds in the same ice-cream parlor as forehead bolts fade ou… | whole-frame zoom / pan |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:08.9 · 3.4s | add information: Locate the actual physical trigger inside t… | Inside-mouth cutaway framing an upper arch of white teeth an… | static (subject moves) |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:12.3 · 14.1s | show evidence: Demonstrate shared trigeminal/palate nerve ju… | Medical cutaway side-profile head outlined in electric cyan … | static |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:26.4 · 5.1s | deliver the conclusion: Bring back the human boy to reinforc… | Cuts back to the boy inside the same ice-cream shop. He blin… | static |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:31.4 · 5.6s | call to action: Prompt subscription and seamlessly tease the… | Next-episode continuity bridge on the same ice-cream shop co… | static |

## Cast, scenes and props

- **Visual style**: Dimensional 2D SVG vector illustration matching UnknownEnergy house style: crisp rounded silhouettes without dark borders, multi-stop warm radial facial gradients, big expressive eyebrows/eyelashes, a

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Boy (Ice Cream Eater) | cartoon character | Same canonical round-headed young boy (~610px head width, dark curly pompadour puffs, coral orange sweater with cream collar, freckles, teal eyes) later reused in 020-chilli-codex. | Primary human protagonist demonstrating cause (mouth cold) vs perceived symptom  | Off-screen Aiden narrator (~133 WPM with purposeful visual breathing pauses) | #1, #2, #5 |

- Character consistency: Boy (Ice Cream Eater) appear across multiple shots; lock an anchor image first and feed it as reference in later shots

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Ice-cream parlor counter | Hook, bewilderment, payoff & bread bridg | Cream-and-red striped parlor awning, pendant lamps, pastel ice-cream cones on dark teal backdrop. | #1, #2, #5, #6 |
| S2 | Oral palate & cranial nerve cutaway | Mechanism explanation | Macro hard-palate teeth arch transitioning to cyan-outlined side profile over dark radial navy grids. | #3, #4 |

**Props / products / logos**

- Chrome spoon & strawberry sprinkle scoop (shots #1–#3): Identical spoon arc geometry later adapted cleanly into 020-chilli-codex.
- Clear glass bowl with rising dough (shots #6): Bridge teaser leading directly into 017-bread-rising.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- Stickers / GIFs: static sticker / image ×4, animated sticker / GIF ×1

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 7.60–8.50s | static sticker / image | x20% y69% w55% h9% | static | confirmed (appears and disappears mid-shot) | ![sticker_01](packaging/sticker_01.jpg) |
| 13.60–23.70s | animated sticker / GIF | x20% y71% w55% h6% | animated | confirmed (appears and disappears mid-shot) | ![sticker_03](packaging/sticker_03.jpg) |
| 30.50–31.30s | static sticker / image | x25% y69% w45% h9% | static | confirmed | ![sticker_04](packaging/sticker_04.jpg) |
| 32.10–33.60s | static sticker / image | x15% y71% w65% h6% | static | confirmed (appears and disappears mid-shot) | ![sticker_05](packaging/sticker_05.jpg) |
| 35.80–36.90s | static sticker / image | x30% y69% w30% h9% | static | confirmed | ![sticker_06](packaging/sticker_06.jpg) |
- 1 more things that pop up in the picture were not counted as stickers (elements appear on their own in 3D / animation / layout shots)

- Remake: find matching stickers and GIFs in an asset library

## Sound

**Voice**

- male-leaning
- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Music**

- Tempo: 122 BPM; F major; ending: ends_with_video
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (5 hits, 3 distinct sounds)

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | pop | 1 | 2.8s | — |
| F2 | [listen](sfx/sfx_02.wav) | pop | 3 | 10.3s, 19.7s, 27.5s | — |
| F3 | [listen](sfx/sfx_03.wav) | pop | 1 | 16.8s | — |

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)
- music: [stems/music.wav](stems/music.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -18.4 dBFS, peak -3.1 dBFS
- sound runs across cuts, laid in post as one bed (background changes 12.6dB at cuts vs 10.8dB within shots)
- Voice on 46% of the duration, pitch about 139.6Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)
- tempo may also be 60.8/243.2 BPM; music on 98% of the duration (0.0–36.44s); section changes at 4.0s, 10.0s, 18.0s, 22.5s, 30.5s; 20% of cuts land on a beat (chance: about 28%)
- Music source: to confirm (stock library music 52%, AI-generated music 30%, well-known song 17%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.08): a regular "voice-over + music bed" video
  - Music and video end together: edited to length or custom-made (either source possible, weak evidence)
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song

</details>

## Open questions

- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (52%); how to check is under “Sound”

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Voice**: the original is TTS voice-over; record it yourself or use TTS; delivery per “Acting and emotion”
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 122 BPM, F major)
6. **Sound effects**: 5; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Code build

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

<details class="ref"><summary>Motion #1 0.0–4.7s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #2 4.7–8.9s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #3 8.9–12.3s · 2 events</summary>

![#3 8.9–12.3s](shots/shot_003_strip.jpg)

- Ground #174361; other main colours #c86050 #e88a63 #a53e4c #b5afa9; drawn layer #3e263e #bbb1a3 #fbefd8 #f48f76
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 8.9–12.3s](shots/shot_003_elements.jpg)

- S1. never moves: shape / text block · x 53%–58%, y 57%–59% · #ab2d48 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 39%–44%, y 59%–60% · #af3048 · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 47%–52%, y 59%–60% · #af3048 · [crop](shots/shot_003_st_03.jpg)
- [crop L1](shots/shot_003_ly_01.jpg) [crop L2](shots/shot_003_ly_02.jpg) · Continuous layer: 7% of the frame moves through the whole shot (x 24%–71%, y 24%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 8.93–9.20s · middle (x 31%–60%, y 48%–69%) · changes, moves upward, ease-out · #861e3a · [crop](shots/shot_003_el_01.jpg)
2. 9.13–11.27s · middle (x 31%–60%, y 38%–46%) · changes, ease-in-out · #5a2940 · [crop](shots/shot_003_el_02.jpg)

</details>

<details class="ref"><summary>Motion #4 12.3–26.4s · 5 events</summary>

![#4 12.3–26.4s](shots/shot_004_strip.jpg)

- Ground #123054; other main colours #174568 #121939 #265b83 #995862; drawn layer #e0997e #a6e2e5 #599daf #131822
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 12.3–26.4s](shots/shot_004_elements.jpg)

- S1. never moves: shape / text block · x 8%–27%, y 13%–15% · #b09b54 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 0%–18%, y 22%–73% · #205c8b · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 0%–100%, y 85%–100% · #141333 · [crop](shots/shot_004_st_03.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 16% of the frame moves through the whole shot (x 13%–98%, y 18%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 17.60–25.67s · middle (x 29%–64%, y 42%–60%) · changes, moves leftward, ease-out · #184565 · [crop](shots/shot_004_el_01.jpg)
2. 21.73–26.33s · top left (x 11%–53%, y 15%–34%) · changes, moves leftward, linear · #a2695a · [crop](shots/shot_004_el_02.jpg)
3. 24.20–26.33s · top (x 9%–87%, y 15%–35%) · changes, moves leftward, linear · #955665 · [crop](shots/shot_004_el_03.jpg)
4. 24.87–26.20s · middle right (x 53%–89%, y 25%–68%) · changes, moves downward, ease-in · #1f527c · [crop](shots/shot_004_el_04.jpg)
5. 24.87–26.20s · middle left (x 9%–47%, y 36%–64%) · changes, moves rightward, linear · #205c83 · [crop](shots/shot_004_el_05.jpg)

</details>

<details class="ref"><summary>Motion #5 26.4–31.4s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #6 31.4–37.0s · 2 events</summary>

![#6 31.4–37.0s](shots/shot_006_strip.jpg)

- Ground #124461; other main colours #b7b0a2 #487478 #a0464e #978f79; drawn layer #b6ae9e #def3e6 #fbc882 #0b1d2f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 31.4–37.0s](shots/shot_006_elements.jpg)

- Continuous layer: 2% of the frame moves through the whole shot (x 22%–76%, y 69%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 31.70–33.97s · middle (x 16%–76%, y 25%–56%) · changes, unfolds upward (draw-on / grow / wipe), linear · #f2b17a · [crop](shots/shot_006_el_01.jpg)
2. 34.43–34.63s · bottom (x 11%–78%, y 62%–78%) · appears, linear · #f9f7f4 · [crop](shots/shot_006_el_02.jpg)

</details>

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #1 | A | Surprise turning to (strong) ★key | Pupils follow spoon into open mouth, relaxes calmly as spoon leaves, then brows snap sharply down, eyelids squeeze shut, downturned mouth, forehead lights up wi | Right hand brings spoon to mouth and pulls back down-left; mild head jolt on brain freeze strike.; 0.0s Open cheerful gaze watching incoming pink ice-cream spoon; 1.0s Mouth open biting scoop off spoon; 2.4s Calm chewing pause before pain onset; 3.2s Peak wince: clamped lids, angled brows, frown mouth, forehead lightning flare | — | first frame + performance transfer |
| #2 | A | Curiosity / bewilder (medium) ★key | Eyelids open from tight wince into wide almond curiosity as hairline glow disappears. | Right hand holds pink scoop steady below chin level showing distance from forehead.; 0.0s Finishing wince squeeze with forehead lightning active; 2.0s Eyes open wide, relaxed mouth, spoon held below mouth | — | expression in the first frame |
| #5 | A | Amused recognition (medium) | Natural blink, sharp brief squint wince synchronized with forehead flash, recovering into bright friendly open-eyed smile. | Chest-up seated pose centered in parlor.; 0.0s Calm friendly open-eyed smile with gentle blink; 2.7s Brief forehead wince and temple lightning flash; 3.8s Recovered wide-eyed smile | — | expression in the first frame |

- **first frame + performance transfer**: The emotion is the point of the shot: get the expression right in the first frame; if that is not enough, act it once on camera and transfer the performance to the character (Runway Act-Two, Kling Motion Control, Wan Animate)
- **expression in the first frame**: Get the expression right in the first frame; the prompt only describes the motion and the change

### Edit

- Cut in the order and lengths of the shot list
- Approach: 6-shot progression in 37.00s: Ice-cream bite & forehead jolt (0-4.7s) -> Never-touched-forehead bewilderment (4.7-8.9s) -> Mouth palate chilling (8.9-12.3s) -> Shared nerve wiring & referred pain (12.3-26.4s) -> Boy symmetry payoff (26.4-31.4s) -> Bread rising bridge + Subscribe CTA (31.4-37.0s).
- Rhythm: 6.2s per shot; transitions cut×4, jump cut×1

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:04.733 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Boy in orange shirt inside an ice-cream shop watches a silver spoon holding a pink sprinkled scoop rise smoothly toward his mouth (00:00-01:03s), bites and retracts the empty spoon while chewing calmly (01:90-02:40s), then abruptly winces as eyebrows tilt sharply inward, eyes shut tight, mouth frowns downward, and amber forehead lightning bolts flash at upper-left hairline (03:16-04:70s).
- Acting: Surprise turning to (strong) · Pupils follow spoon into open mouth, relaxes calmly as spoon leaves, then brows snap sharply down, eyelids squeeze shut, downturned mouth, forehead lights up wi
- Motion beats within the shot: 2.37s
- [antigravity review] Inspected shots/shot_001.jpg: 2D vector cartoon boy in orange shirt inside striped ice-cream parlor lifting a pink ice-cream scoop to his open mouth, pausing briefly, then snapping brows inward, clamping lids shut, and flashing amber forehead lightning bolts.
- [antigravity review] Confirmed directly in video-engine/src/projects/016-brain-freeze-v2/Film.tsx: 100% deterministic Remotion TSX + SVG procedural shapes and radial gradients (tools misclassified smooth skin shading as ai_video 61%).

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 82%, AI-generated video 6%, AI avatar (talking head) 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - A face covers 14% of the frame and appears in 67% of sampled frames: a close-up of a person, flat colour blocks mostly come from walls / clothing, rendered-texture cues down-weighted
  - Photographic texture: noise σ=0.07, 145 colours, 33% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Stylized 2D vector boy in bright orange shirt inside ice-cream parlor lifting a spoon with pink sprinkle ice-cream scoop toward his smiling mouth.
  - Image-to-video motion prompt: Spoon enters mouth, pulls away empty; after calm swallow, eyebrows slam down, lids shut tight, amber temple glow and jagged bolts flash.
  - Full video prompt: Boy tracks spoon toward open mouth, eats ice cream, pauses briefly, then winces painfully with flashing amber pain bolts on his forehead.

</details>

<details class="ref"><summary>#2 00:04.733–00:08.867 · code / template render + code / editor overlays (static sticker)</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Holds in the same ice-cream parlor as forehead bolts fade out (04:73-06:30s) and the boy's eyes open wide again, holding the intact pink ice-cream spoon down away from his mouth while looking puzzled toward the viewer/forehead ('But the ice cream never touched your forehead. So what happened?').
- Acting: Curiosity / bewilder (medium) · Eyelids open from tight wince into wide almond curiosity as hairline glow disappears.
- Motion beats within the shot: 5.47s
- [antigravity review] Inspected shots/shot_002.jpg: same procedural SVG Boy and spoon rig opening out of the wince back into wide curious eyes as spoon sits held at chest height during 'But the ice cream never touched your forehead.'
- [antigravity review] Tool misclassified low-change recovery hold as still_motion(75%); source code Film.tsx proves live Remotion JSX animation.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 72%, still image + pan/zoom 10%, AI-generated video 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Whole frame moves as one rigid transform (100% inliers, 0.12px residual, no local motion) → pan/zoom on a still image: zoom +0.1%/s, pan 2px/s

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Same 2D vector cartoon boy in orange shirt recovering from brain-freeze wince while holding full pink sprinkle scoop lower-left.
  - Image-to-video motion prompt: Forehead bolts fade, brows lift back, eyes open smoothly, spoon remains poised near chest.
  - Full video prompt: Boy recovers from forehead pain squeeze back to wide open eyes glancing up and holding spoon away from face.

</details>

<details class="ref"><summary>#3 00:08.867–00:12.267 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Inside-mouth cutaway framing an upper arch of white teeth and a ribbed pink hard palate. A pink ice-cream scoop rises onto the roof of the mouth and melts away into three concentric cyan-white cold ripple rings ('That icy bite chilled the roof of your mouth.').
- [antigravity review] Inspected shots/shot_003.jpg: clean procedural SVG cutaway inside an open mouth with uniform rounded rectangle tooth crowns, corrugated pink palate ridges, pink ice scoop touching roof of mouth, and expanding icy cyan ellipse rings.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 85%, AI-generated video 3%, 3D render 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (11% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 43% flat colour blocks, 95% of pixels use only 81 colours, 23% axis-aligned edges
  - 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector open-mouth cutaway looking up at arched white teeth and pink ribbed hard palate with glowing cyan cold rings where strawberry scoop touched.
  - Image-to-video motion prompt: Scoop ascends to palate, fades smaller, icy cyan ripple ovals expand outward on hard palate.
  - Full video prompt: Pink scoop touches hard palate ribs and shrinks as expanding luminous blue cold rings pulse across roof of mouth.

</details>

<details class="ref"><summary>#4 00:12.267–00:26.367 · code / template render + code / editor overlays (animated sticker / GIF)</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Medical cutaway side-profile head outlined in electric cyan over concentric dark-navy rings. An initial zoom highlights the glowing blue mouth branch sending pulses toward a bright relay node, which joins with the amber forehead branch feeding into the skull; finally amber sparks ignite both forehead temple and lightning flash ('Scientists think a nerve may explain the rest... That's called referred pain.').
- Motion beats within the shot: 16.77s, 19.60s
- [antigravity review] Inspected shots/shot_004.jpg: vector cyan-outlined human profile silhouette over deep blue radial grid containing coral brain folds and branching cranial nerve tracts illuminated in icy blue (mouth branch) vs amber-gold (forehead branch).

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 83%, 3D render 4%, 2D animation 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (7% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 54% flat colour blocks, 95% of pixels use only 51 colours, 14% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector medical cutaway of human head side profile outlined in luminous cyan over deep navy radial gradient, showing dual branching cyan mouth and amber forehead nerves converging inside the brain.
  - Image-to-video motion prompt: Blue cold glow pulses at roof of mouth, signal travels up branching nerve into bright node and up amber forehead branch triggering forehead burst.
  - Full video prompt: Blue palate impulse lights lower branch toward relay node, camera shifts to whole head as amber signal races up upper branch and flashes warning lightning on forehead.

</details>

<details class="ref"><summary>#5 00:26.367–00:31.433 · code / template render + code / editor overlays (static sticker)</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Cuts back to the boy inside the same ice-cream shop. He blinks playfully while his left mouth cools/pulses, winces briefly again as a crisp amber bolt flashes at his forehead temple (29:10-29:33s), then recovers with wide smiling eyes to punch home 'So your mouth gets cold, and your forehead gets the blame.'
- Acting: Amused recognition (medium) · Natural blink, sharp brief squint wince synchronized with forehead flash, recovering into bright friendly open-eyed smile.
- Motion beats within the shot: 28.40s, 29.77s
- [antigravity review] Inspected shots/shot_005.jpg: direct return to the exact SVG Boy character inside striped ice-cream parlor blinking, rubbing/reacting to brief second forehead lightning wince, and smiling straight at camera ('So your mouth gets cold, and your forehead gets the blame.').

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 81%, AI-generated video 6%, AI avatar (talking head) 5% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - A face covers 14% of the frame and appears in 67% of sampled frames: a close-up of a person, flat colour blocks mostly come from walls / clothing, rendered-texture cues down-weighted
  - Photographic texture: noise σ=0.07, 126 colours, 34% flat blocks
  - 67% of sampled frames show a frontal face on a fixed camera, voice on the audio track

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Same 2D vector boy in orange shirt inside striped ice-cream parlor alternating calm smile and quick forehead lightning wince.
  - Image-to-video motion prompt: Quick blink, timed wince + forehead flash, recover back to open eyes and warm smile.
  - Full video prompt: Boy blinks softly, briefly winces with forehead temple bolt, and opens back into a friendly knowing smile.

</details>

<details class="ref"><summary>#6 00:31.433–00:37.000 · code / template render + code / editor overlays (static sticker)</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Picture: Next-episode continuity bridge on the same ice-cream shop counter: a clear vector glass bowl holding pale raw dough smoothly inflates upward into a tall golden airy loaf dome as the narration asks 'Next, what makes bread rise?' alongside the white UnknownEnergy Like/Subscribe/Bell card.
- [antigravity review] Inspected shots/shot_006.jpg: procedural vector transparent cyan glass bowl on the exact striped parlor counter showing raw dough expanding smoothly into tall golden porous bread dough ('Next, what makes bread rise?') with end-screen Subscribe card.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 88%, 3D render 2%, 2D animation 2% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 57% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - The picture is large saturated colour fields with almost no material texture (11% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 59% flat colour blocks, 95% of pixels use only 72 colours, 40% axis-aligned edges
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector transparent cyan-rimmed glass mixing bowl on parlor counter holding rising golden dough dome studded with bubbles below white Subscribe pill.
  - Image-to-video motion prompt: Dough inflates upward with tiny pore spots as white CTA card enters below.
  - Full video prompt: Pale flat dough inflates rapidly into a tall golden domed loaf inside clear glass bowl as Subscribe engagement pill fades in.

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
