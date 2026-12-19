# How this video was made: YouTube.mp4

**In one line**: Explains how cracking a soda cap drops pressure so invisible carbon dioxide rushes into microscopic glass scratches, pinching off thousands of rising bubbles.
**How it was made**: Mixed production: code / template render 100%

- 0:35 · vertical 9:16 · 6 shots, 5.8s each on average
- Confidence 88%, based on: tool measurements + antigravity reviewed 6 shots
- ⚠️ 3 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## What makes it work

- **The hook**: 0.0-2.4s opens immediately with a tilting soda bottle popping its ribbed gold cap as amber fizz erupts before finishing 'Why does soda fizz the second you open it?'
- Seamless scale bridge (15.2-26.7s): zooms right onto one microscopic triangular bottle-wall scratch to make gas diffusion and surface-tension neck pinch-off crystal clear.
- Single-site to whole-bottle payoff (26.7-29.8s): returns immediately to the exact same bottle rig with thousands of rising bubbles so the viewer maps micro physics back to everyday reality.

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | code / template render 6 shots (100%) | screen recording / motion graphics in code |
| **Packaging** | Stickers / GIFs: static sticker / image ×2; Possible SFX hits (unconfirmed signal candidates) on: sticker in ×1 | export `packaging/timeline.json` for timeline alignment |
| **Sound** | voice, music (94 BPM, to confirm), 5 sound effects | music: find a track with the same tempo and mood; effects: add from a library at the listed times |

## Content and structure

- The narrative line below comes from reading each shot; the lines were not transcribed separately, subtitle text is under “Packaging layer”

**Narrative line**

Keep this line in a remake: same order, same job at each step, with the point refilled from your own cases, numbers and material, so it is more than a change of subject.

| Time | Shots | Job | What it says |
|---|---|---|---|
| 0.0–2.4s | #1 | grab attention | Open directly with the familiar visual event: popping a soda cap immediately triggers explosive fizzing bubbles. |
| 2.4–15.2s | #2 | add information | Reveal that dissolved gas molecules were already packed inside the sealed high-pressure bottle before it ever opened. |
| 15.2–23.9s | #3 | show evidence | Show the microscopic nucleation mechanism: tiny scratches trap gas pockets that grow by absorbing dissolved CO2 until buoyancy detaches them. |
| 23.9–26.7s | #4 | add information | Trace the detached bubble rising rapidly to the liquid meniscus and bursting to release gas. |
| 26.7–29.8s | #5 | deliver the conclusion | Scale the single microscopic nucleation site back to the whole bottle to explain the massive fizz stream. |
| 29.8–35.0s | #6 | call to action | Prompt channel subscription while previewing the next everyday science topic (chocolate melting temperature). |

## Shot list

| # | Frame | Time | What it says | Picture | Camera |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 2.4s | grab attention: Open directly with the familiar visual event… | Tilted glass soda bottle filled with warm amber carbonated l… | smooth move |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:02.4 · 12.8s | add information: Reveal that dissolved gas molecules were al… | Upright sealed soda bottle scales up symmetrically as linear… | smooth move |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:15.2 · 8.6s | show evidence: Show the microscopic nucleation mechanism: ti… | Microscopic side view of the cyan glass bottle inner wall sh… | static |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:23.9 · 2.9s | add information: Trace the detached bubble rising rapidly to… | Detached amber gas bubble pinches away cleanly from the wall… | smooth move |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:26.7 · 3.0s | deliver the conclusion: Scale the single microscopic nucleat… | Cuts back out to the upright opened soda bottle with hundred… | smooth move |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:29.8 · 5.2s | call to action: Prompt channel subscription while previewing… | Transition teaser to the next episode showing a tilted six-s… | static |

## Cast, scenes and props

- **Visual style**: Dimensional 2D SVG vector studio style: crisp rounded glass rim strokes, warm central subsurface amber gradients, spherical radial highlight bubbles, and kinetic amber-highlight caption pills.

- No cast extracted this time (needs AI image reading)

**Scenes**

| Scene | Where | When | Set / light | Shots |
|---|---|---|---|---|
| S1 | Dark teal coordinate lab backdrop | Macro bottle & bridge | Subtle teal bokeh circles and faint geometric coordinate grid lines over deep marine gradient with horizontal shelf line. | #1, #2, #5, #6 |
| S2 | Microscopic glass wall boundary | Nucleation cutaway | Vertical cyan glass wall with single sharp triangular scratch adjacent to warm amber carbonated liquid. | #3, #4 |

**Props / products / logos**

- Amber soda bottle & ribbed gold cap (shots #1, #2, #5): Primary macro container prop establishing sealed vs unsealed pressure and multiplied fizz.
- CO2 triatomic molecules & nucleation bubble (shots #2–#4): Tiny black-and-blue linear 3-sphere molecules converging into a shiny golden spherical bubble on a wall scratch.
- Melting chocolate bar teaser (shots #6): 6-square segmented chocolate prop bridging into episode 015.

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- Stickers / GIFs: static sticker / image ×2
- Possible SFX hits (unconfirmed signal candidates) on: sticker in ×1

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 5.10–6.50s | static sticker / image | x50% y54% w15% h11% | animated | confirmed | ![sticker_01](packaging/sticker_01.jpg) |
| 33.80–34.90s | static sticker / image | x30% y69% w30% h9% | static | confirmed | ![sticker_02](packaging/sticker_02.jpg) |

- Remake: find matching stickers and GIFs in an asset library

## Sound

**Voice**

- male-leaning
- Source: to confirm
- Remake: capsule-cinema DoubaoTTSTool / UniversalTTSTool (or a MiniMax cloned voice); use duration-controlled TTS when it must fit the original time window; follow each line's delivery in the script, add tone tags only on the lines where the emotion turns, and write lines the way they are spoken (pauses, fillers), not as written copy

**Music**

- Tempo: 94 BPM; F major; ending: ends_with_video
- Source: to confirm
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (5)

| Time | Listen | Type | Description | On screen |
|---|---|---|---|---|
| 0.07s | [listen](sfx/sfx_01.wav) | pop | — | — |
| 4.10s | [listen](sfx/sfx_02.wav) | pop | — | — |
| 5.39s | [listen](sfx/sfx_03.wav) | ding | — | — |
| 18.76s | [listen](sfx/sfx_04.wav) | pop | — | — |
| 33.72s | [listen](sfx/sfx_05.wav) | whoosh | static sticker / image appears | static sticker / image appears |

- Remake: take a similar effect from your editor's library and place it at that time

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -18.6 dBFS, peak -2.9 dBFS
- each clip carries its own sound (background jumps 20.3dB at cuts vs 12.0dB within shots)
- Voice on 64% of the duration, pitch about 137.8Hz
- Voice source: to confirm (TTS voice-over 43%, human recording 43%, native dialogue from the AI video model 14%)
- tempo may also be 47.0/187.9 BPM; music on 71% of the duration (0.5–34.45s); section changes at 12.0s, 16.0s, 21.5s; 20% of cuts land on a beat (chance: about 15%)
- Music source: to confirm (stock library music 52%, AI-generated music 30%, well-known song 17%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.04): a regular "voice-over + music bed" video
  - Music and video end together: edited to length or custom-made (either source possible, weak evidence)
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Effects source: added in post from an SFX library / editor (added in post from an SFX library / editor 57%, generated with the picture by the video model (native audio) 29%, location sound 14%)

</details>

## Open questions

- No AI listened to the soundtrack (the review covered the picture only): real voice versus TTS is inferred from the waveform; the effects were picked off the mix where the sound jumps, so plosives and drum hits can be counted too. Play the stems and each effect under “Sound” to check
- music source to confirm: most likely stock library music (52%); how to check is under “Sound”
- voice source to confirm: most likely TTS voice-over (43%); how to check is under “Sound”

# Part two · Remake plan

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a motion-graphics explainer. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: write yours in the same 6 steps as the original (narrative line under “Content and structure”)
2. **Voice**: where the original voice comes from is to confirm; record it yourself or use TTS
3. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
4. **Subtitles and styled text**: timing and style under “Packaging layer”
5. **Music**: find a track at the same tempo and mood (source: to confirm, about 94 BPM, F major)
6. **Sound effects**: 5; place similar ones from a library at the times under “Sound”
7. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #1–#6 (0.0–35.0s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- procedural colour field: GLSL fragment shader (fractal / noise / plasma) via Three.js ShaderMaterial or a WebGL canvas, time passed as a uniform each frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #1 | 0.0–2.4s | vector shapes | Tilted glass soda bottle filled with warm amber carbonated liquid on a dark teal grid backdrop. Gold ribbed bottle cap pops upward off the glass neck while fizzing bubbles stream inside and out of the opening during the hook question 'Why does soda fizz the second you open it?' | pull out 1%/s | cyan, blue, orange | — |
| #2 | 2.4–15.2s | vector shapes | Upright sealed soda bottle scales up symmetrically as linear triatomic carbon dioxide molecules tumble and circulate inside the liquid under pressure, then settles back to normal scale as the cap flies off again to bridge into the microscopic wall cutaway. | static frame, elements move inside it | cyan, blue, orange | — |
| #3 | 15.2–23.9s | procedural colour field | Microscopic side view of the cyan glass bottle inner wall showing a tiny triangular surface scratch on the left. Surrounding carbon dioxide molecules stream toward the pocket and diffuse across its interface, steadily inflating a translucent golden gas bubble until a pinched neck forms as it breaks free. | static | ground #8f301b · #b15723 #d17c2e #6fbabb #9bdfdb · drawn #2f8994 #cb752b #983e1f #36241c | — |
| #4 | 23.9–26.7s | procedural colour field | Detached amber gas bubble pinches away cleanly from the wall scratch, floats upward through the amber column toward the gently undulating liquid surface meniscus, and pops upon reaching the top into a burst of golden micro-droplets. | pull out 1%/s | ground #842218 · #0d445c #98391d #bd6526 #aa5021 #d57f2c · drawn #e5e2b3 #12445c #432116 #c37634 | — |
| #5 | 26.7–29.8s | vector shapes | Cuts back out to the upright opened soda bottle with hundreds of vector bubbles scaling upward from dozens of wall nucleation points simultaneously and spraying above the open rim to explain 'Multiply that by thousands, and you get your fizz.' | pull out 1%/s | cyan, orange, blue | — |
| #6 | 29.8–35.0s | vector shapes | Transition teaser to the next episode showing a tilted six-square milk chocolate bar melting smoothly at its lower edge over an elliptical puddle while the white UnknownEnergy Like/Subscribe/Bell engagement pill animates in below during 'Next, why does chocolate melt in your mouth?' | static | ground #0f3147 · #15505e #256c74 #823d29 #4f1d21 · drawn #f7f4f3 #a85b39 #5a8e92 #0d131f | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #3 | 15.2–23.9s | #c5f4ae | #7d1a15, centre (0.70, 0.57), radius 0.57 | #2e8a93 #b15a24 #36251c | 59 | 0.01 0.02 0.64 0.98 | near still |
| scene_02 | #4 | 23.9–26.7s | #98391b | #f2be65, centre (0.45, 0.41), radius 0.30 | #fbf3c0 #21353c #ddbd7c | 48 | 0.00 0.00 0.99 0.74 | near still |
| scene_03 | #6 | 29.8–32.5s | #143548 | #316f6f, centre (0.35, 0.27), radius 0.42 | #ac643a #152b33 #b6dddc | 136 | 0.13 0.14 0.91 0.74 | near still |
| scene_04 | #6 | 32.5–35.0s | #143548 | #acb3b6, centre (0.48, 0.69), radius 0.22 | #f8f7f4 #a2613e #a5c3c0 | 146 | 0.14 0.23 0.82 0.76 | morphs in from the last scene |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #1 0.0–2.4s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #2 2.4–15.2s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #3 15.2–23.9s · 1 events</summary>

![#3 15.2–23.9s](shots/shot_003_strip.jpg)

- Ground #8f301b; other main colours #b15723 #d17c2e #6fbabb #9bdfdb; drawn layer #2f8994 #cb752b #983e1f #36241c
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#3 15.2–23.9s](shots/shot_003_elements.jpg)

- S1. never moves: shape / text block · x 27%–67%, y 5%–34% · #c76f28 · [crop](shots/shot_003_st_01.jpg)
- S2. never moves: shape / text block · x 64%–96%, y 5%–41% · #a0411e · [crop](shots/shot_003_st_02.jpg)
- S3. never moves: shape / text block · x 62%–69%, y 30%–39% · #cf782b · [crop](shots/shot_003_st_03.jpg)
- S4. never moves: shape / text block · x 71%–98%, y 36%–65% · #9e3f1d · [crop](shots/shot_003_st_04.jpg)
- S5. never moves: shape / text block · x 60%–67%, y 54%–60% · #c87027 · [crop](shots/shot_003_st_05.jpg)
- S6. never moves: shape / text block · x 29%–100%, y 57%–100% · #882718 · [crop](shots/shot_003_st_06.jpg)
- S7. never moves: shape / text block · x 31%–40%, y 59%–65% · #d27b2b · [crop](shots/shot_003_st_07.jpg)
- S8. never moves: shape / text block · x 44%–58%, y 60%–69% · #c76f27 · [crop](shots/shot_003_st_08.jpg)
- Continuous layer: 3% of the frame moves through the whole shot (x 24%–89%, y 24%–76%), e.g. drifting gradients, particle flow, breathing glow
1. 19.43–21.70s · middle (x 29%–73%, y 28%–69%) · changes, moves leftward, linear · #f2c16d · [crop](shots/shot_003_el_01.jpg)

</details>

<details class="ref"><summary>Motion #4 23.9–26.7s (wipe in) · 4 events</summary>

![#4 23.9–26.7s (wipe in)](shots/shot_004_strip.jpg)

- Ground #842218; other main colours #0d445c #98391d #bd6526 #aa5021 #d57f2c; drawn layer #e5e2b3 #12445c #432116 #c37634
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#4 23.9–26.7s (wipe in)](shots/shot_004_elements.jpg)

- S1. never moves: shape / text block · x 0%–100%, y 0%–10% · #11445b · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 11%–87%, y 26%–79% · #d0792b · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 11%–24%, y 29%–44% · #d27b2b · [crop](shots/shot_004_st_03.jpg)
- S4. never moves: shape / text block · x 66%–100%, y 74%–100% · #7d1915 · [crop](shots/shot_004_st_04.jpg)
- S5. never moves: shape / text block · x 29%–64%, y 76%–82% · #b35823 · [crop](shots/shot_004_st_05.jpg)
- S6. never moves: shape / text block · x 11%–20%, y 95%–100% · #7f1d15 · [crop](shots/shot_004_st_06.jpg)
- [crop L1](shots/shot_004_ly_01.jpg) [crop L2](shots/shot_004_ly_02.jpg) · Continuous layer: 11% of the frame moves through the whole shot (x 0%–100%, y 19%–75%), e.g. drifting gradients, particle flow, breathing glow
1. 23.93–24.53s · top (x 0%–100%, y 8%–26%) · changes, unfolds downward (draw-on / grow / wipe), ease-out · #11445b · [crop](shots/shot_004_el_01.jpg)
2. 23.93–25.33s · middle (x 0%–69%, y 28%–100%) · changes, moves leftward, ease-out · #d07d2b · [crop](shots/shot_004_el_02.jpg)
3. 25.33–26.33s · top (x 13%–89%, y 18%–26%) · changes, moves leftward, ease-in · #11445b · [crop](shots/shot_004_el_03.jpg)
4. 26.33–26.40s · bottom (x 27%–67%, y 68%–76%) · changes, instant · #bc6225 · [crop](shots/shot_004_el_04.jpg)

</details>

<details class="ref"><summary>Motion #5 26.7–29.8s · 0 events</summary>

- No element motion measured (still picture or only slight changes)

</details>

<details class="ref"><summary>Motion #6 29.8–35.0s · 3 events</summary>

![#6 29.8–35.0s](shots/shot_006_strip.jpg)

- Ground #0f3147; other main colours #15505e #256c74 #823d29 #4f1d21; drawn layer #f7f4f3 #a85b39 #5a8e92 #0d131f
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#6 29.8–35.0s](shots/shot_006_elements.jpg)

- S1. never moves: shape / text block · x 0%–89%, y 0%–59% · #86432b · [crop](shots/shot_006_st_01.jpg)
- S2. never moves: shape / text block · x 94%–100%, y 0%–8% · #071833 · [crop](shots/shot_006_st_02.jpg)
- S3. never moves: shape / text block · x 91%–100%, y 29%–36% · #3c575d · [crop](shots/shot_006_st_03.jpg)
- S4. never moves: shape / text block · x 90%–96%, y 41%–45% · #2c515b · [crop](shots/shot_006_st_04.jpg)
- S5. never moves: shape / text block · x 82%–92%, y 52%–57% · #2b5760 · [crop](shots/shot_006_st_05.jpg)
- S6. never moves: shape / text block · x 49%–69%, y 52%–59% · #4f1c18 · [crop](shots/shot_006_st_06.jpg)
- S7. never moves: shape / text block · x 67%–100%, y 55%–59% · #336d73 · [crop](shots/shot_006_st_07.jpg)
- S8. never moves: shape / text block · x 31%–36%, y 59%–60% · #541c20 · [crop](shots/shot_006_st_08.jpg)
- Continuous layer: 2% of the frame moves through the whole shot (x 0%–100%, y 8%–74%), e.g. drifting gradients, particle flow, breathing glow
1. 30.50–31.43s · middle (x 20%–87%, y 46%–62%) · changes, moves rightward, linear · #5b2221 · [crop](shots/shot_006_el_01.jpg)
2. 32.37–32.70s · bottom (x 11%–78%, y 62%–78%) · appears, slides upward, ease-in-out · #f9f7f4 · [crop](shots/shot_006_el_02.jpg)
3. 33.70–33.83s · bottom (x 31%–60%, y 69%–75%) · changes, instant · #0a182c · [crop](shots/shot_006_el_03.jpg)

</details>

### Edit

- Cut in the order and lengths of the shot list
- Approach: Cause-and-effect escalation from pop hook -> pressurized trapped gas -> wall scratch nucleation -> bubble detachment/rise -> multiplied whole-bottle fizz -> next-episode chocolate bridge.
- Rhythm: 5.8s per shot; transitions cut×3, jump cut×1, wipe×1

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 23.4–24.2s | #4 | wipe, leftwards, 0.8s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:02.433 · code / template render</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Picture: Tilted glass soda bottle filled with warm amber carbonated liquid on a dark teal grid backdrop. Gold ribbed bottle cap pops upward off the glass neck while fizzing bubbles stream inside and out of the opening during the hook question 'Why does soda fizz the second you open it?'
- [antigravity review] Inspected shots/shot_001.jpg: procedural vector glass soda bottle with linear amber liquid gradients, cyan glass rim strokes, floating bubbles, and animated gold corrugated cap on a dark teal coordinate-grid bokeh background.
- [antigravity review] Confirmed directly in video-engine/src/projects/014-soda/Film.tsx: 100% deterministic Remotion TSX + SVG vector geometry (tool misclassified smooth amber liquid shading as ai_video 61%).

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 81%, AI-generated video 6%, AI avatar (talking head) 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.14, 146 colours, 19% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector scientific illustration on dark teal grid bokeh backdrop: tilted amber glass soda bottle with metallic corrugated gold cap and crisp cyan specular rims.
  - Image-to-video motion prompt: Gold cap pops open upward; dense bubbles surge upward inside amber liquid.
  - Full video prompt: Bottle sits tilted while gold cap unseals upward and amber fizz bubbles erupt inside and float above bottle neck.

</details>

<details class="ref"><summary>#2 00:02.433–00:15.233 · code / template render + code / editor overlays (static sticker)</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Picture: Upright sealed soda bottle scales up symmetrically as linear triatomic carbon dioxide molecules tumble and circulate inside the liquid under pressure, then settles back to normal scale as the cap flies off again to bridge into the microscopic wall cutaway.
- [antigravity review] Inspected shots/shot_002.jpg: sealed upright SVG bottle zooms smoothly inward and populates with tiny blue-and-black triatomic CO2 gas molecules under high pressure before unsealing.
- [antigravity review] Confirmed directly in video-engine/src/projects/014-soda/Film.tsx: procedural SVG molecular symbols and scale transform (not ai_video).

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 83%, AI-generated video 6%, AI avatar (talking head) 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.14, 151 colours, 10% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Clean 2D vector upright amber glass bottle with sealed gold cap filled with tiny black-and-cyan linear triatomic molecules.
  - Image-to-video motion prompt: Zoom in on bottle body, gas molecules drift under pressure, zoom out and pop cap open.
  - Full video prompt: Camera smoothly scales in on sealed bottle while dissolved molecules oscillate under pressure, then pulls back as cap lifts off.

</details>

<details class="ref"><summary>#3 00:15.233–00:23.867 · code / template render</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Picture: Microscopic side view of the cyan glass bottle inner wall showing a tiny triangular surface scratch on the left. Surrounding carbon dioxide molecules stream toward the pocket and diffuse across its interface, steadily inflating a translucent golden gas bubble until a pinched neck forms as it breaks free.
- [antigravity review] Inspected shots/shot_003.jpg: ultra-clean microscopic SVG cross-section of cyan bottle wall containing a sharp triangular wall scratch pocket where tiny CO2 molecules converge and inflate a spherical amber bubble.
- [antigravity review] Confirmed in Film.tsx: vector gradient bottle wall and circle bubble growth.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 84%, AI-generated video 3%, 3D render 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 53% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - The picture is procedural rainbow colour fields (fractal / shader) with almost no material texture (12% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: Macro 2D vector cutaway: vertical cyan glass wall with small V-shaped scratch on left bordering glowing amber liquid dotted with linear triatomic gas molecules.
  - Image-to-video motion prompt: Molecules enter wall pit, bubble radius expands rapidly, neck detaches from cyan glass wall.
  - Full video prompt: Gas molecules drift into the wall scratch pocket, swelling a spherical highlighted bubble until a surface tension neck pinches off.

</details>

<details class="ref"><summary>#4 00:23.867–00:26.733 · code / template render</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Picture: Detached amber gas bubble pinches away cleanly from the wall scratch, floats upward through the amber column toward the gently undulating liquid surface meniscus, and pops upon reaching the top into a burst of golden micro-droplets.
- [antigravity review] Inspected shots/shot_004.jpg: vector meniscus wave surface at top of liquid, rising spherical SVG bubble pinching cleanly off the wall, then popping into radial droplets.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 91%, 3D render 2%, 2D animation 2% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The picture is procedural rainbow colour fields (fractal / shader) with almost no material texture (3% fine-texture pixels; footage, AI and 3D renders keep fabric / skin / noise texture): vector / gradient graphics drawn by code
  - Rendered texture: 32% flat colour blocks, 95% of pixels use only 33 colours, 43% axis-aligned edges

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector liquid column cutaway showing glowing round bubble beneath an undulating surface meniscus against a dark navy headspace.
  - Image-to-video motion prompt: Neck snaps free, bubble ascends to top liquid line, pops into scatter dots.
  - Full video prompt: Bubble pinches off wall, glides upward to the wavy meniscus surface, and bursts into crisp circular droplets.

</details>

<details class="ref"><summary>#5 00:26.733–00:29.767 · code / template render</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Picture: Cuts back out to the upright opened soda bottle with hundreds of vector bubbles scaling upward from dozens of wall nucleation points simultaneously and spraying above the open rim to explain 'Multiply that by thousands, and you get your fizz.'
- [antigravity review] Inspected shots/shot_005.jpg: wide return to the exact SVG bottle rig from shot_001 with denser rising bubble streams and hovering gold cap.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 82%, AI-generated video 6%, AI avatar (talking head) 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.13, 143 colours, 18% flat blocks

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector open amber soda bottle packed with dense rising translucent bubbles and floating gold cap above neck on dark teal grid backdrop.
  - Image-to-video motion prompt: Multiple bubble columns stream upward continuously out of open bottle mouth.
  - Full video prompt: Dense columns of bubbles rise rapidly throughout the open bottle and stream out of the top rim.

</details>

<details class="ref"><summary>#6 00:29.767–00:35.000 · code / template render + code / editor overlays (static sticker)</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Picture: Transition teaser to the next episode showing a tilted six-square milk chocolate bar melting smoothly at its lower edge over an elliptical puddle while the white UnknownEnergy Like/Subscribe/Bell engagement pill animates in below during 'Next, why does chocolate melt in your mouth?'
- [antigravity review] Inspected shots/shot_006.jpg: procedural 6-square vector chocolate bar tilting with animated rounded drip lobes melting downward + StudioMaster Engagement Subscribe overlay card.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 86%, 3D render 3%, 2D animation 3% (fused_agent)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - 84% of adjacent frames are exact duplicates, only local elements move (typical of template / motion-graphics animation, or a hold with local motion)
  - Rendered texture: 45% flat colour blocks, 95% of pixels use only 39 colours, 26% axis-aligned edges
  - 98% of background pixels never change frame to frame while local elements move: 2D compositing / code-driven motion graphics

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed
  - First-frame image prompt: 2D vector tilted glossy milk chocolate bar melting into smooth rounded droplets on dark teal grid backdrop above white Subscribe card.
  - Image-to-video motion prompt: Chocolate drip lobes swell downward over puddle; engagement pill pops up.
  - Full video prompt: Lower chocolate squares soften into rounded drip lobes over a spreading shadow puddle as white Subscribe card appears.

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
