# UnknownEnergy studio production contract

**V1.0 approved · Production mode · 13 December 2026**

Release tag `unknownenergy-studio-v1.0`. Owner approved both [complete exports](exports/010-popcorn-v1.0/Review.md), Aiden, audio and master template. The Git release tracks source, the audio recipes, CC0 effects and recording hashes, documentation and export checksums. Finished masters, spoken WAVs, project-local media, model weights and runtimes stay on this workstation. Back them up separately. [Recovery](docs/SETUP_AND_RECOVERY.md).

Use this contract for daily ChatGPT creative packages. Do not redesign the shared template, install tools, models or skills, or start development without explicit owner authorization. Improve storytelling, artwork and motion within individual topics. The owner approves each film and handles posting. Never publish automatically.

## Daily input

A topic alone is enough. For example, “Why do soap bubbles show rainbow colours?” Optional daily input can supply up to three topics with any of these details.

| Field | Example |
| --- | --- |
| Topic | Why do soap bubbles show rainbow colours? |
| Hook or supplied script | Show one bubble changing colour as it drains. |
| Creative direction | Move from a garden reflection into a cutaway of the film. |
| Must include or avoid | Explain reflected light in plain language. |
| Platforms, length, mood | Shorts and Reels, about 32 seconds, wonder |
| References and rights | Source links and owned artwork, if available |

Retain owner wording unless accuracy or pacing needs a correction. For a topic alone, verify claims, compare two drafts and choose a hook. Show one hidden cause, demonstrate the change and answer the opening question. Finish first-watch review before local speech. Follow [topic to post](production/topic-to-post.md). Keep GPU tasks sequential. Measure two-topic batches before scaling to three. Fix individual defects without reopening template development.

## Shared picture

Use video-engine/src/components/StudioMaster.tsx and the vertical preset at 1080 × 1920, 30 fps. Keep essential elements inside x80–900 and y230–1480. Pass a background, scene, fixed labels, aligned words, platform and premixed audio. Omit the legacy liftAt property. The clean option requires a card-free mix. The preview example is FinalTemplate in video-engine/src/projects/010-popcorn/v11/Film.tsx.

- Wordmark uses Arial 900 at 25 px, tracking 5 px, left 100 and top 245. UNKNOWN is #FFC455 and ENERGY white. Three navy shadows retain contrast without a badge.
- KineticCaptions.tsx anchors the centre at (510,1380). The system font is 52 px, weight 800, tracking −0.015 em, line height 1.2. Use #F8FAFC and active #FFB52E, backing rgba(4,10,18,0.74), radius 18, padding 14 × 24, max width 800. Balance wrapping and inspect for two lines maximum. Keep the page lead of 60 ms and tail of 280 ms. Highlight from token start to token end. Group by punctuation or supplied pageBreakAfter, up to seven words and normally 36 characters. Check long words visually. No caption lift or bounce.
- Label uses 43 px Segoe UI 700, white with navy outline, a 4 px leader and 8 px endpoint. Cover uses the same wordmark and a short amber title at 78 px over selected scene art.
- Reveal supports cuts, matched positioning, anchored push, circular mask, directional entry and a progress callback for authored transformations. Use SVG rigs, cutaways, camera staging, softened material shapes, contact shadows, parabolic movement and follow-through where motivated. Optional lightweight 3D remains available. Preserve topic-specific art.

## Audio and closing action

Use production/voice-profile.json, Qwen3-TTS 1.7B CustomVoice Q5_K, Aiden, speech.cpp 0.18.0 Vulkan0, English, seed 1895, natural speed. No pitch shifts. Keep narration and review local. The shared closing WAV is assets/audio/studio/subscribe/audio/dry.wav, 2.32 seconds at 24 kHz. The line is “Stay curious. Subscribe for more.” It uses the locked profile and a separate generation receipt. The story ends first.

Reserve 78 frames (2.6 seconds) after the answer. Use scripts/studio_tools/engagement.py once on a base mix, passing the total frame count including the hold. It mixes the closing WAV at 0.88 gain on YouTube. Use --follow for Instagram or TikTok to omit speech and bell. Do not double the stem in Remotion.

| Relative frame | Engagement.tsx and sound |
| --- | --- |
| 0–8 | Card enters 36 px with recorded sweep. YouTube voice begins at frame 0. |
| 13 | Thumb or heart pulse peaks with popcorn pop. |
| 40 | Press with ratchet click near the second sentence. |
| 56 | YouTube bell with droplet chime. |
| 77 | Last frame remains fully visible. |

Card bounds are x142–838 and y1210–1458. The invitation remains illustrative. Original music presets are curiosity, playful, wonder, mystery and dramatic. The [library](assets/audio/studio/README.md) lists all nine CC0 recordings, creators and source links. scripts/sound_design.py also supplies water ambience, whoosh, valve pop, tooth chime, ripple ping, claw snap, ice crack, heartbeat, soft tap and spark pop. Keep music under the explanation and use effects for events only. The sampler demonstrates the five approved original mood presets.

## Delivery and approval

Run scripts/studio_tools/check_template.py, lint, render with concurrency 2 and inspect encoded H.264/AAC 48 kHz outputs. Aim for −16 ±1 LUFS and true peak ≤−1 dBTP. Include the spoken close in the YouTube transcript, SRT and final word check only. Compare the first and last spoken words by ear, check phone-size frames and test app overlays before posting. Deliver platform MP4s, PNG cover, SRT, metadata, sources, rights and QC notes. Keep new exports under review until individually approved.

## Production commands

Use PowerShell from the studio root. Replace ID and slug with the new project values. Use the existing project initializer only once. Complete the research, script, first-watch and direction files before the voice commands. The agent handles these steps. For the full sequence, including registering compositions, mixing and package checks, follow [topic to post](production/topic-to-post.md).

~~~powershell
$py = ".venv/Scripts/python.exe"
$tool = "scripts/studio_tools/short.py"
& $py scripts/studio_tools/check_template.py
& $py $tool init "Topic" topic-slug
$p = "projects/NNN-topic-slug"
$env:HF_HUB_OFFLINE = "1"
& $py $tool plan $p
& $py scripts/voice_pipeline.py aiden $p
& $py scripts/experimental_whisper.py --device cuda --audio "$p/audio/dry.wav" --script "$p/script.txt" --out "$p/audio/raw.json"
& $py $tool plan $p --alignment "$p/audio/raw.json" --out "$p/beats-v1.json"
~~~

For artwork, draw original layered SVG in Remotion, animate jointed rigs or use low-poly Three.js. For an optional environment, run the existing DreamShaper 8 SD 1.5 workflow with its dedicated interpreter. The supported methods include generate, character-sheet and parallax-layers. Use LoRA, Canny ControlNet, local cutout and upscaling only where needed. Verify each asset visually and retain its source and rights. Keep ComfyUI, TTS, CUDA transcription and rendering sequential.

~~~powershell
tools/ComfyUI/.venv/Scripts/python.exe scripts/comfy_pipeline.py generate "Topic-specific environment" --out "video-engine/public/topic-slug-v1/environment.png"
npm.cmd --prefix video-engine run lint
& $py scripts/studio_tools/contract.py $p --render
& $py $tool qc "$p/renders/review-v1.mp4" "$p/youtube-transcript.txt" ".cache/NNN-v1-qc"
~~~

Use fresh output paths. For Follow use the story transcript without the YouTube close. The approved example compositions are PopcornRelease, PopcornReleaseFollow and PopcornCover in video-engine/src/projects/010-popcorn/v11/Film.tsx. Render the cover with the Remotion still command. The template check protects the shared configuration and closing recording. Keep weights and virtual environments local.

## Audio IDs for creative packages

- Music IDs are `curiosity`, `playful`, `wonder`, `mystery` and `dramatic`. Ambience is `none` or `water`.
- Recorded effects are `field.popcorn`, `field.sweep`, `field.gear`, `field.drop`, `field.steps`, `field.forest`, `field.wind`, `field.splash` and `field.impact`. Use the local [source index](assets/sound-effects/field/index.json). Reconfirm the original impact listing before a new commercial use because the current online check was inconclusive.
- Procedural effects are `whoosh`, `valve_pop`, `tooth_chime`, `ripple_ping`, `claw_snap`, `ice_crack`, `heartbeat`, `soft_tap` and `spark_pop`. For field recordings include offset and length in seconds.

~~~json
[{"id":"jump","frame":25,"type":"field.popcorn","offset":5.48,"length":0.24,"volume":0.68}]
~~~

## ChatGPT daily package

For each topic provide the following in a single brief. Use seconds as estimates until the recorded narration fixes the edit.

1. Topic, target audience, opening promise and final answer.
2. Verified claims with source links, dates and limitations. Map each claim to the script and its visual demonstration.
3. Exact spoken script, pronunciation notes, emotional arc, emphasis, breaths and intended pauses. Leave the shared closing line out of the story.
4. Art direction, characters, environment, materials, lighting and asset sources.
5. A scene table with time range, spoken phrase, focal subject, starting pose, mechanism, ending pose, camera, transition, scientific label, motion graphics and timed sound ID.
6. Music mood, ambience, platform variants, cover composition and title.
7. Posting titles, descriptions, hashtags, pinned comment, disclosures, sources and credits.

Measure actual batch start and completion, finished count, delays and rework in [batch timing](production/batch-timing.csv). Target two to three complete films a day only where sustainable. Never infer posting, views or retention from a render.
