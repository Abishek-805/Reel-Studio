# How this video was made: YouTube.mp4

**In one line**: Explains why chilli-infused ice cream still burns your mouth even straight from the freezer: capsaicin tricks heat-sensing TRPV1 channels into firing a burning signal to your brain.
**How it was made**: Mixed production: code / template render 85% + AI-generated video 15%

- 0:30 · vertical 9:16 · 7 shots, 4.4s each on average
- Confidence 83%, based on: tool measurements + antigravity reviewed 7 shots
- ⚠️ 4 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **The hook**: 0.0-5.3s poses a physical contradiction ('How can a spoonful of ice cream burn your tongue?') while snowflakes surround a spoonful of ice cream as a red chilli lands on top.
- 4s speech-free performance beat (5.3-9.7s): spoon bites, pulls back, boy pauses briefly before snapping into an intense grimace with lower-face red glow and tear, then zooms 4.5x right into his mouth.
- Side-by-side functional proof (9.8-14.5s vs 16.7-20.4s): reuses the exact same TRPV1 channel geometry to contrast heat opening the gate vs capsaicin chemically unlocking it.
- Visual symmetry payoff (23.0-30.6s): returns to the opening scoop-and-chilli object displaying drifting snowflakes and orange heat waves together to answer the initial paradox visually.

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 6 shots (85%), AI-generated video 1 shot (15%), to confirm | AI in 1 generation; screen recording / motion graphics in code |
| **Packaging** | Stickers / GIFs: static sticker / image ×2 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice, music (78 BPM, to confirm), 4 distinct effects (5 hits) | music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

- The narrative line below comes from reading each shot; the lines were not transcribed separately, subtitle text is under “Packaging layer”

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–5.3s | #1 | grab attention | Pose an immediate sensory paradox: how can freezing cold ice cream burn your tongue once chilli flakes are added? |
| 5.3–9.8s | #2 | set the scene | Demonstrate the immediate human sting and delayed painful shock from one cold bite, physically connecting mouth reaction to internal zooming transition. |
| 9.8–16.7s | #3, #4 | add information | Establish how a heat-sensitive receptor in the mouth normally detects real high temperature by opening an ion channel. → Introduce capsaicin from inside the chilli as the hidden chemical trigger before connecting it back to the receptor. |
| 16.7–20.4s | #5 | show evidence | Prove visually that capsaicin binds the exact same heat receptor to switch it on mechanically even though nothing is physically hot. |
| 20.4–23.0s | #6 | add information | Complete the neural pathway showing the brain receiving a burning emergency warning straight from the tongue. |
| 23.0–30.6s | #7 | deliver the conclusion | Return to the opening spoon-and-chilli icon with both snowflakes and heat waves visible simultaneously to cement the paradox answer, ending with subscribe prompt. |

## Shot list

| # | Frame | Time | What it says | Picture | Camera | Made with |
|---|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 5.3s | grab attention: Pose an immediate sensory paradox: how can f… | Opening hook showing a vanilla ice cream scoop resting in a … | static | code / template render |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:05.3 · 4.5s | set the scene: Demonstrate the immediate human sting and del… | Boy character in orange shirt seated inside an ice-cream sho… | smooth move | AI-generated video |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:09.8 · 4.7s | add information: Establish how a heat-sensitive receptor in … | Microscopic membrane cross-section zooms from nerve forks in… | static (subject moves) | code / template render |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:14.5 · 2.2s | add information: Introduce capsaicin from inside the chilli … | Large red chilli on deep navy particle backdrop slices open … | static | code / template render |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:16.7 · 3.6s | show evidence: Prove visually that capsaicin binds the exact… | Returns to the transmembrane receptor in the lipid bilayer, … | static (subject moves) | code / template render |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:20.4 · 2.7s | add information: Complete the neural pathway showing the bra… | Cyan-outlined human head profile containing a pink-crimson f… | static | code / template render |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:23.0 · 7.6s | deliver the conclusion: Return to the opening spoon-and-chil… | Returns cleanly to the exact hero silver spoon and chilli-fl… | whole-frame zoom / pan | code / template render |

## Cast, scenes and props

- **Visual style**: Dimensional 2D SVG vector illustration matching UnknownEnergy house style: crisp stroke-free layered fills, multi-stop radial/linear surface gradients, soft specular rims, dark marine scientific depth

| Id | Name | Kind | Look | Role | Voice | Shots |
|---|---|---|---|---|---|---|
| A | Boy (Chilli Taster) | cartoon character | Stylized round-headed young boy (~610px head width centered at x=508, y=785) with fluffy dark scalloped hair curls, warm peach-to-terracotta radial face shading, nose freckles, bold dark arch eyebrows, wide expressive almond eyes with dark pupils, curved nose U-stroke, and coral-orange short-sleeve  | Human experiencer whose anticipation, calm swallow, and delayed painful wince gr | Off-screen Aiden narrator (~141 WPM average with 4s dramatic reaction gap) | #2 |

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Abstract cold-vs-hot void | Hook & Payoff | Deep navy vertical gradient (#04101f-#07192d) with gentle bokeh dots and drifting white vector snowflakes. | #1, #7 |
| S2 | Ice-cream parlor | Day / warm interior | Cream-and-crimson striped canopy awning above glowing pendant lamps and three pastel ice-cream cones on deep slate backdrop. | #2 |
| S3 | Cell membrane & nerve/chilli microspace | Scientific interior cutaway | Deep teal-to-plum gradient background holding curved peach phospholipid bilayer with gold beads (shots 3, 5), chilli cross-section (shot 4), or cyan head profile cutaway (shot 6). | #3–#6 |

**Props / products / logos**

- Chrome spoon & chilli ice cream scoop (shots #1, #2, #7): Recurrent anchor prop bridging Hook (shot 1), Boy bite (shot 2), and cold+hot synthesis Payoff (shot 7).
- Red chilli & capsaicin motif (shots #1, #4, #5, #7): Glossy curved crimson pepper with green stem slices open in shot 4 to release the orange-red capsaicin ring that unlocks TRPV1 in shot 5.
- TRPV1 channel complex (shots #3, #5): Symmetrical two-lobed teal protein pore embedded in lipid bilayer.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- Stickers / GIFs: static sticker / image ×2

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 22.10–22.90s | static sticker / image | x10% y69% w60% h9% | static | confirmed | ![sticker_01](packaging/sticker_01.jpg) |
| 29.40–30.50s | static sticker / image | x30% y69% w30% h9% | static | confirmed | ![sticker_02](packaging/sticker_02.jpg) |

- Remake: find matching stickers and GIFs in an asset library

## Sound

**Voice**

- Source: to confirm
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window; follow each line's delivery in the script, add tone tags only on the lines where the emotion turns, and write lines the way they are spoken (pauses, fillers), not as written copy

**Music**

- Tempo: 78 BPM; F major; ending: ends_with_video
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (5 hits, 4 distinct sounds)

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | pop | 2 | 1.6s, 10.8s | — |
| F2 | [listen](sfx/sfx_02.wav) | pop | 1 | 16.2s | — |
| F3 | [listen](sfx/sfx_03.wav) | click | 1 | 25.8s | — |
| F4 | [listen](sfx/sfx_04.wav) | pop | 1 | 28.0s | — |

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)
- music: [stems/music.wav](stems/music.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -18.5 dBFS, peak -3.0 dBFS
- each clip carries its own sound (background jumps 17.1dB at cuts vs 7.1dB within shots)
- Voice on 64% of the duration, pitch about 165.2Hz
- Voice source: to confirm (TTS voice-over 43%, human recording 43%, native dialogue from the AI video model 14%)
- tempo may also be 39.2/156.6 BPM; music on 64% of the duration (1.0–29.95s); section changes at 4.0s, 9.5s, 13.5s, 18.0s; 0% of cuts land on a beat (chance: about 11%)
- Music source: to confirm (stock library music 52%, AI-generated music 30%, well-known song 17%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.02): a regular "voice-over + music bed" video
  - Music and video end together: edited to length or custom-made (either source possible, weak evidence)
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song

</details>

## Open questions

- Shot #2 (5.3–9.8s): Tools say AI-generated video, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (52%); how to check is under “Sound”
- voice source to confirm: most likely TTS voice-over (43%); how to check is under “Sound”

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Voice**: where the original voice comes from is to confirm; record it yourself or use TTS; delivery per “Acting and emotion”
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 78 BPM, F major)
6. **Sound effects**: 5; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### AI generation

**1 generation, 4 s in total**

> ⚠️ G1: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json` and have the agent check the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #2 | 5.3–9.8s | generate 5s, trim to 4.5s | reference images |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; the voice was recorded by a person: record it separately and mix it in rather than having the video model speak, so copy and timing stay editable

</details>

<details><summary>Frames to make first (1)</summary>

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |

- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. close-up, subject centred in frame. Boy tracks spoon with pupils toward lower-left, opens mouth for spoon contact, retracts spoon empty, holds brief swallow, then sharply winces with angled brows, squeezed-shut eyelids, downturned mouth, cheek heat bloom, tear drop, and rapid 4.5x zoom into mouth

</details>

<details><summary>G1 · shots #2 · 4.5s</summary>

- reference images: source frames of shots #2 (subtitles erased)
- Acting #2 (key): Surprise turning to (strong) · Pupils follow incoming spoon toward mouth, mouth opens round for contact, swallows calmly, then brows snap sharply inward, eyelids clamp shut, lower face flushe (first frame + performance transfer, see “Acting and emotion”)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; coloured ambient light, soft light, warm tones, background clearly blurred.
[Shot 1] Boy tracks spoon with pupils toward lower-left, opens mouth for spoon contact, retracts spoon empty, holds brief swallow, then sharply winces with angled brows, squeezed-shut eyelids, downturned mouth, cheek heat bloom, tear drop, and rapid 4.5x zoom into mouth.Acting (openly expressed, features stay natural): Pupils follow incoming spoon toward mouth, mouth opens round for contact, swallows calmly, then brows snap sharply inward, eyelids clamp shut, lower face flushe; Right hand brings silver spoon to mouth and pulls back down-left; subtle head/hair bounce on sting impact.; at the start Eyes open watching spoon enter from lower-left with relaxed smile; at 0.8s Mouth open receiving chilli ice-cream bite on spoon; at 1.9s Spoon retracted; calm neutral chew just before sting; at 2.6s Peak wince: brows sharply angled, eyes clamped shut, downturned mouth, fiery ora; at 4.4s 4.5x camera push straight into mouth (composition: <Picture 1>)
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

<details class="ref"><summary>Motion #1 0.0–5.3s · 9 events</summary>

![#1 0.0–5.3s](shots/shot_001_strip.jpg)

- Ground #06192d; other main colours #0f2840 #163b50 #f7cf8f #dbecea; drawn layer #fcd798 #e2f1f2 #8ba8b1 #943931
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#1 0.0–5.3s](shots/shot_001_elements.jpg)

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

</details>

<details class="ref"><summary>Motion #3 9.8–14.5s · 6 events</summary>

![#3 9.8–14.5s](shots/shot_003_strip.jpg)

- Ground #642f48; other main colours #133b52 #7c4b53 #0d1f34 #eb8e6c; drawn layer #ef8968 #231721 #48bdc2 #f3d7ad
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 9.8–14.5s](shots/shot_003_elements.jpg)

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

</details>

<details class="ref"><summary>Motion #4 14.5–16.7s · 3 events</summary>

![#4 14.5–16.7s](shots/shot_004_strip.jpg)

- Ground #04192f; other main colours #0f3b52 #0f2840 #931b2c #e26f48; drawn layer #b11a27 #e97f4d #ecd3a2 #4d6a4b
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 14.5–16.7s](shots/shot_004_elements.jpg)

- S1. never moves: shape / text block · x 0%–100%, y 12%–41% · #154054 · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: horizontal line · x 8%–40%, y 13%–15% · #b29f81 · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 0%–20%, y 38%–56% · #143e52 · [crop](shots/shot_004_st_03.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 10% of the frame moves through the whole shot (x 0%–100%, y 14%–79%), e.g. drifting gradients, particle flow, breathing glow
1. 14.57–15.10s · middle (x 24%–82%, y 35%–51%) · changes, moves leftward, ease-out · #952f44 · [crop](shots/shot_004_el_01.jpg)
2. 15.17–15.23s · bottom right (x 69%–80%, y 69%–75%) · appears, instant · #060d1c · [crop](shots/shot_004_el_02.jpg)
3. 15.90–16.63s · top (x 36%–51%, y 26%–32%) · appears, slides upward, ease-in · #dea467 · [crop](shots/shot_004_el_03.jpg)

</details>

<details class="ref"><summary>Motion #5 16.7–20.4s · 4 events</summary>

![#5 16.7–20.4s](shots/shot_005_strip.jpg)

- Ground #622e46; other main colours #133b52 #764351 #0d1f34 #e98c6a; drawn layer #ef8868 #48c2c7 #f6d59d #25171f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#5 16.7–20.4s](shots/shot_005_elements.jpg)

- S1. never moves: shape / text block · x 0%–54%, y 26%–82% · #f37e6e · [crop](shots/shot_005_st_01.jpg)
- [crop L1](shots/shot_005_ly_01.jpg) [crop L2](shots/shot_005_ly_02.jpg) · Continuous layer: 13% of the frame moves through the whole shot (x 0%–98%, y 12%–78%), e.g. drifting gradients, particle flow, breathing glow
1. 16.80–18.40s · middle (x 18%–71%, y 22%–52%) · changes, unfolds downward (draw-on / grow / wipe), ease-in · #247779 · [crop](shots/shot_005_el_01.jpg)
2. 16.87–17.27s · top left (x 0%–24%, y 14%–33%) · changes, moves rightward, ease-in-out · #cc8162 · [crop](shots/shot_005_el_02.jpg)
3. 17.53–17.60s · bottom (x 13%–82%, y 69%–76%) · disappears, instant · #36212c · [crop](shots/shot_005_el_03.jpg)
4. 20.13–20.20s · bottom (x 20%–73%, y 69%–76%) · disappears, instant · #34202b · [crop](shots/shot_005_el_04.jpg)

</details>

<details class="ref"><summary>Motion #6 20.4–23.0s · 2 events</summary>

![#6 20.4–23.0s](shots/shot_006_strip.jpg)

- Ground #071c32; other main colours #0b2e46 #113d54 #e57d5a #5b4e57; drawn layer #d66964 #78b6c6 #f4d8c1 #435d68
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 20.4–23.0s](shots/shot_006_elements.jpg)

- S1. never moves: shape / text block · x 0%–100%, y 12%–66% · #164054 · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: horizontal line · x 8%–40%, y 13%–15% · #b29f81 · [crop](shots/shot_006_st_02.jpg)
- [crop L1](shots/shot_006_ly_01.jpg) [crop L2](shots/shot_006_ly_02.jpg) · Continuous layer: 3% of the frame moves through the whole shot (x 0%–100%, y 14%–78%), e.g. drifting gradients, particle flow, breathing glow
1. 21.63–22.57s · top (x 38%–67%, y 19%–39%) · changes, moves leftward, ease-in · #d5684d · [crop](shots/shot_006_el_01.jpg)
2. 22.10–22.97s · bottom (x 9%–84%, y 68%–78%) · changes, ease-in-out · #63666b · [crop](shots/shot_006_el_02.jpg)

</details>

<details class="ref"><summary>Motion #7 23.0–30.6s · 4 events</summary>

![#7 23.0–30.6s](shots/shot_007_strip.jpg)

- Ground #061b31; other main colours #182e43 #453a40 #6b4f42 #edf0ef; drawn layer #fbd595 #e5f0f1 #6c7f80
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#7 23.0–30.6s](shots/shot_007_elements.jpg)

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

</details>

### Acting and emotion

In a prompt, describe the visible expression and movement rather than words like “happy” or “sad”, and keep it smaller rather than bigger (strong emotion words tend to give mask faces and forced smiles); get the expression right in the first frame; for shots with lines, make the voice with its delivery first and let the picture act to it. For generated shots the Face and Movement below are already in the generation-unit prompts.

| Shot | Who | Emotion (strength) | Face | Movement / change | Delivery | How to get it |
|---|---|---|---|---|---|---|
| #2 | A | Surprise turning to (strong) ★key | Pupils follow incoming spoon toward mouth, mouth opens round for contact, swallows calmly, then brows snap sharply inward, eyelids clamp shut, lower face flushe | Right hand brings silver spoon to mouth and pulls back down-left; subtle head/hair bounce on sting impact.; 0.0s Eyes open watching spoon enter from lower-left with relaxed smile; 0.8s Mouth open receiving chilli ice-cream bite on spoon; 1.9s Spoon retracted; calm neutral chew just before sting; 2.6s Peak wince: brows sharply angled, eyes clamped shut, downturned mouth, fiery ora; 4.4s 4.5x camera push straight into mouth | — | first frame + performance transfer |

- **first frame + performance transfer**: The emotion is the point of the shot: get the expression right in the first frame; if that is not enough, act it once on camera and transfer the performance to the character (Runway Act-Two, Kling Motion Control, Wan Animate)

### Edit

- Cut in the order and lengths of the shot list
- Approach: Purpose-driven 7-shot escalation in 30.60s: Hook (0-5.3s) -> Character bite & 4.5s speech-free reaction zoom (5.3-9.8s) -> TRPV1 heat mechanism (9.8-14.5s) -> Capsaicin reveal (14.5-16.7s) -> Capsaicin false trigger (16.7-20.4s) -> Nerve signal to brain (20.4-23.0s) -> Cold+Hot visual synthesis payoff + CTA (23.0-30.6s).
- Rhythm: 4.4s per shot; transitions cut×5, jump cut×1

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:05.300 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Opening hook showing a vanilla ice cream scoop resting in a metallic silver spoon over a dark blue radial backdrop with drifting vector snowflakes. Around 01:33s heat shimmer paths briefly pulse behind the scoop, then a red chilli arcs down onto the top of the scoop (03:13s) and red-orange chilli flecks settle across its surface.
- Motion beats within the shot: 1.57s
- [antigravity review] Inspected shots/shot_001.jpg: crisp SVG vector scoop, chrome spoon gradients, rotating snowflake primitives, and curved red chilli on a flat deep-navy procedural gradient.
- [antigravity review] Confirmed directly in video-engine/src/projects/020-chilli-codex/Film.tsx (Dessert component lines 6-15): pure Remotion TSX + SVG procedural shapes, linear/radial gradients, and deterministic frame interpolation.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 80%, 3D render 6%, 2D animation 4% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 64% flat colour blocks, 95% of pixels use only 41 colours, 19% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector procedural illustration on deep navy background (#04101f), glossy cream ice cream scoop speckled with chilli flakes resting on a metallic chrome spoon, stylized drifting snowflakes, clean flat-plus-gradient dimensional vector style.
  - Image-to-video motion prompt: Spoon enters from left, wavy heat ribbons pulse upward, red chilli drops onto scoop top, flakes fade in.
  - Full video prompt: Smooth programmatic Remotion vector animation: spoon slides in from left, red chilli curves downward onto scoop top while chilli flecks appear and heat shimmer waves pulse.

</details>

<details class="ref"><summary>#2 00:05.300–00:09.767 · AI-generated video + code / editor overlays (static graphics)</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Boy character in orange shirt seated inside an ice-cream shop (striped awning, pendant lights, pastel scoops behind). The silver spoon loaded with chilli ice cream moves right to his open mouth (06:06s), empties into the bite and pulls away (06:56s). After a brief chew/pause (~0.7s), his eyebrows snap downward, eyes squeeze shut into curved lids, warm red-orange radial glow blooms over his lower face, mouth pulls into an arched grimace, and a glossy cyan tear swells on his cheek before camera zooms 4.5x toward his mouth.
- Acting: Surprise turning to (strong) · Pupils follow incoming spoon toward mouth, mouth opens round for contact, swallows calmly, then brows snap sharply inward, eyelids clamp shut, lower face flushe
- Framing / light: close-up; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); neutral tone
- [antigravity review] Inspected shots/shot_002.jpg: stylized 2D vector cartoon boy with smooth multi-stop radial skin gradients, uniform stroke lashes/brows, geometric ice-cream shop background, and clean clip-masked spoon interaction.
- [antigravity review] Detectors misread radial face shading + motion as ai_video(73%), but source code (Film.tsx Shop lines 16-31 & Kid lines 32-60) confirms 100% deterministic Remotion TSX + SVG vector geometry with native 30fps easing.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: AI-generated video 73%, 3D render 12%, code / template render 4% (fused_agent)
- ⚠️ To confirm: Tools say AI-generated video, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- ⚠️ Disputed: Tools say AI-generated video, the image review says code / template render; on the AI / live-action axis the fusion follows the tools (eval-calibrated): check the frames to see whether the review's evidence is really visible
- Material: AI-generated
- Basis (tool measurements, not necessarily visible to the eye):
  - A face covers 14% of the frame and appears in 50% of sampled frames: a close-up of a person, flat colour blocks mostly come from walls / clothing, rendered-texture cues down-weighted
  - Photographic texture: noise σ=0.07, 148 colours, 21% flat blocks

- Remake: Source is AI-generated: remake it with a video model; which shots share a call and what it is fed (the source clip, keyframes or first / last frames) depend on the chosen model, see the generation units in the remake plan
  - First-frame image prompt: Stylized 2D vector cartoon young boy in bright orange shirt inside cozy ice-cream shop, soft radial warm skin shading, freckles, curly brown hair, raising a spoon of ice cream.
  - Image-to-video motion prompt: Spoon approaches mouth, unloads scoop and pulls away; after brief hold, brows drop inward, eyes squeeze shut, mouth frowns, orange heat halo and tear scale up, followed by fast 4.5x mouth zoom.
  - Full video prompt: Boy tracks spoon with pupils toward lower-left, opens mouth for spoon contact, retracts spoon empty, holds brief swallow, then sharply winces with angled brows, squeezed-shut eyelids, downturned mouth, cheek heat bloom, tear drop, and rapid 4.5x zoom into mouth.

</details>

<details class="ref"><summary>#3 00:09.767–00:14.500 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Microscopic membrane cross-section zooms from nerve forks into a symmetrical teal transmembrane TRPV1 channel sitting inside a curved peach phospholipid bilayer. As wavy orange heat lines appear above (12:00s), the channel halves separate outward (13:00s), opening a bright central pore through which plus-charged orange ions rush downward into an intracellular orange glow.
- [antigravity review] Inspected shots/shot_003.jpg: clean stylized vector phospholipid bilayer curve dotted with golden heads, teal transmembrane TRPV1 channel halves sliding apart smoothly, wavy orange heat-wave paths, and orange radial glow beneath.
- [antigravity review] Detectors gave cg_3d(33%) / ai_video(32%) due to smooth cylindrical shading, but Film.tsx Sensor component (lines 61-99) proves 100% programmatic SVG vector layers.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 78%, 3D render 7%, 2D animation 4% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Clean dimensional 2D SVG biology illustration: curved peach lipid bilayer dotted with gold spheres embedding a symmetrical teal protein channel receptor on dark teal-to-plum background.
  - Image-to-video motion prompt: Heat waves draw above channel, left and right channel subunits slide apart, positive ions stream down through the open pore and diffuse below membrane.
  - Full video prompt: Camera settles onto transmembrane receptor; wavy orange heat ribbons appear above as protein halves glide open and glowing gold + ions flow downward through the pore into a warm intracellular glow.

</details>

<details class="ref"><summary>#4 00:14.500–00:16.733 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Large red chilli on deep navy particle backdrop slices open cleanly via animated cross-section mask to reveal light cream pith and pale oval seeds. Above the slice, a stylized gold-and-red ring molecule with label 'Capsaicin' rises into focus.
- [antigravity review] Inspected shots/shot_004.jpg: vector red chilli pepper splits open along a clean SVG clipPath cutaway ellipse revealing seeds, while a ball-and-stick vector molecule ring and label 'Capsaicin' emerge upward.
- [antigravity review] Confirmed in Film.tsx Chemical component (lines 100-114).

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 87%, AI-generated video 3%, 2D animation 2% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is large saturated colour fields with almost no material texture (6% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 73% flat colour blocks, 95% of pixels use only 23 colours, 17% axis-aligned edges
  - 97% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector scientific illustration on deep navy dotted background: glossy curved crimson chilli pepper sliced longitudinally to show pale inner wall and seeds, with a clean gold-and-red capsaicin chemical motif labeled Capsaicin floating above.
  - Image-to-video motion prompt: Cross-section reveal expands across chilli body as capsaicin ring motif rises above.
  - Full video prompt: Chilli cutaway mask expands to expose seeds while Capsaicin chemical motif and crisp header fade upward into view.

</details>

<details class="ref"><summary>#5 00:16.733–00:20.367 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Returns to the transmembrane receptor in the lipid bilayer, this time without any heat waves. Instead, the gold-and-red capsaicin molecule flies in from top-left and docks onto the left receptor subunit (17:26-17:76s), mechanically pulling the channel open (18:26s+) so glowing orange + ions flood downward in a chemical false-alarm firing.
- [antigravity review] Inspected shots/shot_005.jpg: reuses exact same procedural SVG bilayer and teal receptor as shot_003, now docked at upper-left groove by the stylized Capsaicin ring molecule without real heat waves.
- [antigravity review] Detectors misread smooth ion motion + radial gradients as ai_video(33%), refuted by direct source inspection of Film.tsx lines 61-99 (same Sensor component with ch=1).

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 77%, 3D render 7%, 2D animation 4% (fused_agent)
- Material: rendered by the creator

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Dimensional 2D SVG molecular diagram of teal protein receptor in peach lipid bilayer being unlocked by a docked gold-and-red capsaicin molecule on dark teal-plum background.
  - Image-to-video motion prompt: Capsaicin docks on left receptor lobe, gate slides open, positive ions pour downward through channel.
  - Full video prompt: Capsaicin molecule arcs down onto left lobe of closed TRPV1 receptor; channel subunits slide open and orange + ions rush through the open pore into the lower glow.

</details>

<details class="ref"><summary>#6 00:20.367–00:23.033 · code / template render + code / editor overlays (static sticker)</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Picture: Cyan-outlined human head profile containing a pink-crimson folded brain. A white-gold electrical pulse races from the glowing tongue/lip area along a curved golden nerve fiber up the jaw and into the brain (20:36-22:13s), igniting an expanding warm orange starburst warning inside the somatosensory area (22:76s).
- [antigravity review] Inspected shots/shot_006.jpg: crisp procedural SVG profile silhouette with single electric-blue contour, gradient brain folds, and glowing golden spline path tracing an action potential dot from lip to cortex.
- [antigravity review] Confirmed directly in Film.tsx Signal component (lines 115-133).

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 87%, 2D animation 2%, 3D render 2% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 85% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - The picture is large saturated colour fields with almost no material texture (6% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 70% flat colour blocks, 95% of pixels use only 25 colours, 16% axis-aligned edges
  - 99% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Clean 2D vector medical cutaway of human head side profile outlined in luminous cyan over deep navy background, showing salmon-crimson folded brain and glowing golden nerve tract leading from tongue to brain.
  - Image-to-video motion prompt: Glowing impulse sphere travels up nerve path into brain and blooms into an orange starburst flash.
  - Full video prompt: Bright electrical pulse travels rapidly along golden nerve curve from mouth to brain cortex, triggering a glowing orange starburst warning pulse upon arrival.

</details>

<details class="ref"><summary>#7 00:23.033–00:30.600 · code / template render + code / editor overlays (static sticker)</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Picture: Returns cleanly to the exact hero silver spoon and chilli-flecked scoop from shot 1, now visually synthesizing both contradictory stimuli at once: snowflakes drift around the scoop while warm orange radial heat bloom and rising wavy heat lines radiate from the resting chilli (26:66s+), followed by the UnknownEnergy white Like/Subscribe/Bell engagement card appearing cleanly below (28:26s+).
- Motion beats within the shot: 25.80s, 27.73s
- [antigravity review] Inspected shots/shot_007.jpg: direct programmatic continuation/variation of shot_001 Dessert vector rig (spoon, chili-flecked scoop, red chilli landing, wavy heat ribbons juxtaposed with snowflakes, and StudioMaster Engagement card).
- [antigravity review] Detectors misclassified subtle slow motion as still_motion(77%), actually live Remotion TSX Dessert (Film.tsx lines 6-15) plus StudioMaster Engagement overlay.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 73%, still image + pan/zoom 10%, AI-generated video 6% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Whole frame moves as one rigid transform (94% inliers, 0.15px residual, no local motion) → pan/zoom on a still image: zoom +0.4%/s, pan 2px/s

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector hero composition matching shot 1 on dark navy backdrop: vanilla scoop speckled with chilli in chrome spoon topped by red chilli, ringed by both cool snowflakes and warm orange radial heat glow + wavy heat ribbons, with clean white Subscribe pill card below.
  - Image-to-video motion prompt: Chilli settles on cold flecked scoop as heat bloom + waves and snowflakes coexist, then Subscribe engagement card pops in.
  - Full video prompt: Spoon enters from left with chilli descending onto scoop; orange thermal halo and rising heat waves bloom simultaneously alongside snowflakes before engagement pill card animates in at bottom.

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
