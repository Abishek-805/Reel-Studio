> Historical development record. [V1.0 approved production contract](STUDIO-PRODUCTION-CONTRACT.md) supersedes earlier configuration and status.

# UnknownEnergy · Viral Reel Studio project report

**12 December 2026** · Engineering, production and editorial handover · [Repository at efd6fec](https://github.com/Abishek-805/Reel-Studio/tree/efd6fec0e60d55f4a32076cbffce1a5793fe0e80)

The studio turns one science question into a vertical animated film, captions, a cover, platform copy and a review record. The agent researches, writes, directs and edits. Local programs synthesize narration, render pictures and measure the result. The channel owner decides whether to release it.

**Current position.** One approved export is recorded. Five numbered productions await approval. The latest is [009, Water Bear v3](projects/009-tardigrade-tun/v3/quality-report.md), a 31.3-second film with the approved local Ming narrator. The encoded file passed technical checks. Listening, live platform overlays and release approval remain open. No performance figures are recorded in the [analytics log](production/performance-log.csv).

**How to read this report.** For a new topic, start at [Production workflow](#production-workflow). For technical handover, use [Models and processing](#models-and-processing) and [Operating guide](#operating-guide). For a worked example, see [Water Bear v3](#water-bear-v3). The appendices list the project skills, tools, compositions, media and Git history. Links are relative to the workspace root. Media, caches and model weights can be local-only.

## Scope and evidence

This snapshot combines committed history, the current working tree, production records and local render metadata. It describes existing capabilities and documented runs. An installed model, registered composition or available skill alone does not establish use in a particular film. Historical notes preserve decisions as they stood at the time.

| Question | Primary evidence |
|---|---|
| What should the agent do today? | [Agent instructions](AGENTS.md), [production standard](UNKNOWNENERGY-PRODUCTION-STANDARD.md), [operating sequence](production/topic-to-post.md) |
| Which film is current? | [Production queue](production/production-queue.json), project manifests and actual files |
| Which narrator is approved? | [Locked profile](production/voice-profile.json), [Ming adapter](scripts/studio_tools/ming.py), [validator](scripts/studio_tools/contract.py) |
| What was tested? | [Cinematic experiment](experiments/cinematic-v1/REVIEW.md), [hardware audit](experiments/cinematic-v1/audit.md), [voice calibration](production/narrator-calibration.md) |
| What was released? | [Publication log](production/publishing-log.csv), approved exports and confirmed platform URLs |

## Project history

1. **Initial editing toolkit.** The first checkpoint combined HyperFrames, FFmpeg, Whisper and Edge TTS. HTML compositions and command-line media preparation established the ability to preview, transcribe and export locally. The original root-level HyperFrames project remains available.
2. **Frame-controlled animation.** Remotion introduced React components driven by frame numbers. Three.js supplied an optional 3D path. Piper and ComfyUI added local speech and image generation. The first crocodile film combined articulated characters, cutaways and sound cues. Its second version became the approved baseline.
3. **Educational direction.** The octopus revisions corrected scientific presentation, replaced unsupported precision with qualitative storytelling and explored a faster Kokoro read. The channel expanded into the shrimp and frog productions. Later revisions showed why a short runtime and accurate transcript alone could not certify a compelling film.
4. **Voice and rendering experiments.** The team compared synthetic speakers, approved Michael for an earlier period, and isolated CUDA, ONNX and alternative TTS experiments. Six matched full-story audition tracks and a separate 13.4-second opening are documented in the cinematic experiment. Preview approval and finished-film approval remained separate.
5. **Skills and recovery.** Consolidated studio skills, imported checks and the blink preview tested coordination across the pipeline. The rejected blink direction became a warning against sparse artwork. A new shrimp recovery version restored a complete story with an illustrated habitat. Orbital free fall supplied another reference for visual explanation.
6. **Permanent production contract.** The team added first-class evidence for claims, audio, timing, assets, render inputs and QC. The original tardigrade idea was corrected and developed as 009. The final narrator decision selected Ming. The next revision simplified the language, retained the experiment and put the technical term on screen.

## Production register

Queue values are editorial decisions. The media inventory later in this report shows what is physically present, including alternatives and unapproved cuts.

| ID | Topic and work carried out | Queue version and duration | Recorded disposition |
|---|---|---|---|
| 001 | [Crocodile](projects/crocodile-hidden-abilities/) · articulated animal, abilities, cutaways and effects | v2 · 40 s | Approved. [Export](exports/001-crocodile-hidden-abilities-v2.mp4) exists. Publication details unresolved. |
| 002 | [Octopus](projects/002-octopus-three-hearts/) · three hearts, circulation and energy, revised accuracy and pacing | v3 · 40 s | Awaiting approval |
| 003 | [Pistol shrimp](projects/003-pistol-shrimp-plasma-bubble/) · claw, bubble and collapse, cinematic studies and full recovery edit | recovery-v1 · 31.5 s | Awaiting review. Does not block other work. |
| 004 | [Wood frog](projects/004-wood-frog-freeze-survival/) · freeze survival with multiple edits | v3 · 20.42 s | Awaiting approval. A v4 file also exists. |
| 005 | Axolotl regeneration in queue. [Metal feels colder](projects/005-metal-feels-colder/) on disk with its own brief and render | No queue version | Axolotl is an idea. Metal film approval cannot be inferred. |
| 006 | [Blink](projects/006-studio-experiment-blink/) · experimental production and skill integration | preview-skills-integration-v1 · 13.4 s | Rejected. Preserve as development evidence. |
| 007 | Earlier tardigrade premise about water becoming glass | No film assigned | Archived after correction. Continued as 009. |
| 008 | [Orbital free fall](projects/008-orbital-free-fall/) · visual explanation of falling around Earth | v1 · 31.6 s | Awaiting creative and listening review |
| 009 | [Water bear](projects/009-tardigrade-tun/) · drying, muscle action and recovery | v3 · 31.3 s | Awaiting listening and creative approval |

**Record discrepancies.** The queue describes 001 as uploaded with URL and date outstanding. The CSV still records pending manual upload. Verify the URL and date before marking it published. For 005, reconcile the two identities before resuming either production. For 004, keep v3 as the queue selection until a decision about v4 is recorded. This report leaves all source records unchanged.

## Studio architecture

~~~text
Topic and channel brief
  → agent research → claim register → two scripts → first-watch review
  → local Ming → dry WAV → local Whisper → measured beats and captions
  → storyboard → original rigs and optional generated environment
  → Remotion composition + timed sound design → versioned MP4
  → decode + speech comparison + visual and listening reviews
  → publishing package → owner approval → approved export
  → confirmed publication → observed performance → next editorial decision
~~~

The agent supplies judgment and writes the scripts and scene code. The repository has no pinned language model that independently guarantees research, art direction or approval. The individual commands automate defined stages. A topic request is coordinated by the agent across these stages. There is no separate dashboard or single unattended publishing command.

| Location | Purpose and handoff |
|---|---|
| [production](production/) | Ideas, queue, channel style, narrator profiles, publication and performance logs |
| [references](references/) | Editorial examples, visual research and [motion timing guidance](references/short-form-direction.md) |
| [templates](templates/short-project-template/) | New project scaffold with brief, claims, scripts, direction, storyboard, manifests and delivery documents |
| [projects](projects/) | Per-film working documents, local audio, subtitles, evidence and versioned renders |
| [assets](assets/) | Models, voice samples, illustrations, fonts and audio. [Asset register](assets/assets-manifest.json) connects materials to their origins. |
| [scripts](scripts/) | Python orchestration, synthesis, ASR, art, sound, benchmarks and project validation |
| [video-engine](video-engine/) | Primary Remotion workspace. [Root](video-engine/src/Root.tsx) registers compositions. Source projects describe the visuals. Public assets provide render inputs. |
| [Root package](package.json), [HTML](index.html), [compositions](compositions/) | Alternative HyperFrames workflow. Its output path `Export/output.mp4` is separate from approved `exports/`. |
| [experiments](experiments/), [archive](archive/) | Isolated trials, measurements and preserved earlier work |
| [exports](exports/) | Approved deliverables only. A successful render stays in the project until approval. |
| `.cache/`, local virtual environments and `tools/ComfyUI/` | Runtime dependencies, local checkpoints, temporary evidence and workers. A Git checkout alone cannot reconstruct all media. |

### Hardware and software

The target is Windows 11, Intel i5-13450HX, 16 GB RAM and an NVIDIA RTX 3050-class laptop GPU with approximately 4 GB VRAM. The [measured hardware audit](experiments/cinematic-v1/audit.md) reports 4,094 MiB. Close or finish other GPU jobs before Ming. Run GPU transcription after synthesis exits. Use ComfyUI in low-VRAM mode, keep rembg and Kokoro on CPU, limit Remotion concurrency to two and keep 3D geometry lightweight. ComfyUI generation and video rendering run separately.

The [video package](video-engine/package.json) pins Remotion 4.0.549 and React 19.3.1, with TypeScript, ESLint, Three.js, React Three Fiber and Remotion media, caption, shape and 3D packages. The root package pins HyperFrames 0.10.28. [Python requirements](requirements.txt) include NumPy, faster-whisper 1.2.1, CTranslate2 4.9.2, ONNX Runtime 1.32.0 and Piper. Independent environments isolate Ming, ComfyUI, Kokoro, Chatterbox and experimental GPU dependencies. FFmpeg processes streams and ffprobe reports their properties. Git records code and production metadata.

## Production workflow

### 1. Intake and research

Look up the topic in [ideas](production/ideas.json) and the queue. Resume a matching project in a fresh version or initialize a unique slug. The queue currently points to 010 as the next number. The initializer also checks existing IDs. Recheck before allocating. Record progress through Idea → Research → Scripting → Animation → Rendering → Quality review → Awaiting approval → Approved → Published → Archived. Rejected work retains its evidence.

Narrow the premise to a demonstrable question. Read primary sources and credible supporting explanations, check scope and exceptions, and assign each material claim an ID. Write `research.md` and `claim-verification.md`. Specify what may be shown, which detail is schematic, and which tempting simplification would be misleading. The correction of 007 into 009 is an example of changing the premise at this stage.

### 2. Writing for a first watch

The eight-question brief covers the core idea, surprise, everyday connection, comparison and its limits, unfamiliar terms, visual mechanism, speaking tone and payoff. Choose the structure that makes the mechanism easiest to follow. Options include everyday mystery, surprising fact, thought experiment, hidden mechanism, comparison and journey.

Write alternate openings in `hooks.md`. Draft two complete versions around one question. Keep the winner in `script.txt`, reasoning in `script.md` and the alternate and decision in `first-watch.json`. Use ordinary language across ages, concrete verbs and one new concept at a time. Prefer 75–100 words and 30–45 seconds, with room for an explanation that needs longer. Approximate grades 4–6 are advisory. Remove repetition before shortening an essential qualification.

The reviewer answers seven questions. Is the opening immediate? Is the subject clear? Does each sentence lead to the next? Are unfamiliar terms explained? Is there time for each idea? Can someone follow without pausing? Does the ending answer the opening? The review stores the script SHA-256. The adapter checks freshness, a distinct alternate, decision and populated answers. The grade estimate uses word, sentence and vowel-group counts. Comprehension remains an editorial judgment.

### 3. Direct and verify narration

Write one topic-specific instruction in `narration-direction.json`. Annotate each cue with its words, intent, emphasis, emotional change, pacing and visual action. Check the cue text against the exact spoken script. Split planning cues at natural thought boundaries, up to 22 normalized words each. Ming receives the connected script. Cue labels guide editing and review. They do not independently command pitch, pause length or acting.

Generate `audio/dry.wav` and `audio/ming.json`. Preserve the original. Compare raw Whisper output with the spoken text before using reconciled captions. Check names, numbers, negatives, missing spans, added words and repetitions. An apparent transcription error requires investigation. Document confirmed equivalent spellings separately. If an edit changes pauses or phrasing, realign the edited track, update every measured cue and use the same track in the mix. Never apply automatic global speed or pitch correction.

### 4. Plan pictures against actual speech

Convert onset and end times to the 30 fps timeline. Beat data gives candidate accent frames, phrase rates and gaps. Confirm which occurrence matters when an emphasized word repeats. Record visual continuity, subject scale, light, materials and camera direction in `visual-bible.md`. Build `storyboard.json` from contiguous half-open intervals `[startFrame,endFrame)`. A scene ending at 120 hands off to the next at 120. Each shot links claim IDs, word range, camera, pose keys, caption zone, asset IDs and sound cues.

Use an establishing pose, preparation, decisive motion, contact or reveal, follow-through and a readable hold where appropriate. The shared [poseTrack](video-engine/src/components/poseTrack.ts) offers hold, linear, accelerate, brake and smooth interpolation. Use acceleration for a falling drop and braking for a controlled stop. Preserve direction through cuts. Inspect frames around contact and allow the eye to settle on the result.

### 5. Build the artwork and animation

Draw original vector characters in anatomical layers. Place pivot points at joints and separate near and far limbs. Control gait, reach, tuck and internal movement through rig parameters. Use the [shared components](video-engine/src/components/) for reusable subjects, magnification, comparisons, arrows, process sequences and captions when they clarify a causal relationship. Compose background, midground, articulated subject and foreground at distinct depths. Use the camera to show a change of scale or reveal a mechanism.

Generated environments are optional. Record the source, license, seed and file path, then reuse approved assets. Keep the educational action under frame control. Use lightweight Three.js when spatial relationships require depth. Register the composition and duration in Root.tsx. Review selected opening, mechanism and payoff stills before the full render.

### 6. Sound, captions and mastering

[Sound design](scripts/sound_design.py) synthesizes an ambient bed and procedural effects with numerical waveforms, filtering and amplitude envelopes. Available moods include curiosity, playful, wonder, mystery and dramatic. Time each cue to a physical event using frame or seconds and set its level. Water ambience, drops, taps, chimes, heart pulses, ice cracks, snaps and whooshes cover different teaching moments. Preserve intelligible speech and quiet space around important reveals.

Group measured words into readable phrases. Keep negatives with verbs, protect the subject and avoid duplicate visible captions on upload. The current storyboard validator constrains caption boxes to x 80–900 and y 180–1500 on the 1080 × 1920 canvas. These are house margins. Real platform overlays vary. Use high contrast, usually one or two lines, and a selected word highlight when useful. Save word timing data and an SRT alongside the burned-in presentation.

Set the full frame count including the final hold before mixing. The studio target is −16 ±1 LUFS integrated with true peak at or below −1 dBTP. Decode the encoded track for the final measurement. Output H.264 video, 1080 × 1920, 30 fps, AAC at 48 kHz.

### 7. Render, inspect and deliver

Populate `manifest.json` with identifiers, version, duration, paths, source IDs, hashes, warnings and stage results. Preflight validates voice, script, recording, cue times, scene boundaries, claims, asset paths, license fields and sound references. The render fingerprint includes selected project inputs, registered assets, audio, subtitles, local source files and composition settings. Shared dependencies outside the recorded list still need review. A matching recorded render can be reused if the output hash matches. Changed work requires a fresh output name.

Run the studio audit and decode the film. Inspect contact sheets, cuts, contact poses, caption placement and final frame. Compare the raw transcript of the finished mix to the script. Separately assess muted comprehension, audio-only delivery and combined playback. Mark unavailable checks unverified. Record defects with time, expected behavior, correction and recheck. The standard allows two focused correction cycles before reporting unresolved issues.

Prepare the MP4, SRT, cover, captions, title, description, platform variants, sources, credits, disclosure notes and QC report. Hold for the owner. Following approval, preserve a uniquely named export. Record a publication only with evidence, then use actual retention, viewing duration, engagement and similar-topic comparisons to guide the next edit. No automatic posting or predicted view counts.

## Models and processing

### Approved speech path

**Ming-3.0-TTS 0.5B** is the current local text-to-speech model. The [profile](production/voice-profile.json) supplies the model revision, runtime revision, sample hash, original transcript, seed, settings and a per-file digest inventory. The original audition was synthesized from text and direction. For subsequent stories the adapter also passes the approved WAV, its transcript and speaker conditioning. These provide an acoustic reference while a new instruction directs the read. There is no saved built-in speaker ID. Different words and directions can produce audible variation.

| Parameter | Recorded value and function |
|---|---|
| Weights | `inclusionAI/Ming-3.0-tts-0.5B` at `ffd36ab5764c39c7e5565dfed66a3aeeced58ab9` |
| Runtime | `c88c023ea6ccc08fd1e7a1d289cb6246c21deff1` under `.cache/ming-local/` |
| Voice anchor | `assets/voice-samples/studio-calibration/ming-match.wav` and its profile transcript |
| WAV SHA-256 | `f55b1317329e3ed19e200c241bcd44b099a00cbae7345f2ae4e3eabf56a970f0` |
| Task and device | FREEFORM, English instruction schema, CUDA device 0, 44,100 Hz dry output |
| Generation | Seed 1895, CFG 2.0, sigma 0.25, temperature 0.0. These configure generation and sampling. They do not specify an emotion score. |
| Limits and input | max_length 24, max_decode_steps 400, automatic text normalization disabled, speaker embedding enabled |
| Identity checks | Canonical profile fingerprint, local model/runtime hashes and reference digest. Unsupported top-level direction overrides fail validation. |
| Cache and safety | The direction and profile form a key excluding measured cue start/end. The receipt separately stores script and WAV hashes. A mismatched existing take stops the run. A lock serializes the Ming adapter. The operator still schedules other GPU programs separately. |

The model runs in its own Python environment with offline flags. The adapter starts the pinned inference program, writes a temporary take and saves a receipt after output validation. Model failure stops production. Michael remains available for historical records or an explicitly approved emergency change. No new audition is part of the ordinary topic workflow.

### Calibration evidence

The [calibration record](production/narrator-calibration.md) predates the final user decision. Its temporary recommendation was superseded by the locked profile. Both engines read the same two short passages. Measurements below are single launches including loading.

| Measurement | Michael | Ming |
|---|---:|---:|
| Dry audio | 12.417 s | 13.300 s |
| Worker elapsed | 56.64 s | 95.05 s |
| Sampled process-tree RAM | 1,707 MiB | 3,411 MiB |
| Sampled whole-GPU memory | 2,706 MiB | 3,804 MiB |
| Estimated pitch P10 / median / P90 | 94 / 127 / 190 Hz | 99 / 152 / 281 Hz |

These are calibration measurements, not timings for the 009 render. GPU figures include other usage. Pitch tracking can make octave errors. The owner selected Ming by preference. ASR accuracy, measured pitch and model size cannot establish believable acting.

### Other speech and analysis systems

| System | How it works in this studio | Evidence and status |
|---|---|---|
| Chatterbox Turbo ONNX Q8 | A synthetic Kokoro Michael recording conditions reference-guided speech. Quantized ONNX graphs handle inference. The historical adapter manages segmentation, stop checks, pauses and levels. | Earlier production and hybrid CUDA trials. [Archived identity](production/voice-michael-v1.json) validates the reference and combined graph digest. |
| Standard Chatterbox | Separate worker tests reference-based reads with exaggeration and guidance controls. | Two measured variants in the [audition list](experiments/cinematic-v1/REVIEW.md). Experimental. |
| Kokoro-82M | Local ONNX weights and a selected voice vector produce speech from text. The wrapper can vary pace by cue. | Earlier octopus work and voice auditions. CPU path. Michael also supplied a synthetic reference for Chatterbox. |
| Qwen3-TTS 12Hz 0.6B CustomVoice | A named preset selects the speaker for text synthesis. The experiment compared Ryan on CPU float32 and GPU BF16. | [Model record](experiments/cinematic-v1/model-qwen.json) and recorded audition tracks. No production selection. |
| Piper en_US-libritts_r-medium | A local ONNX voice and matching configuration synthesize text with a speaker selection. | Earlier offline toolkit. Attribution requirements recorded in the workspace. |
| Edge TTS | A client sends text to a remote synthesis service. | Historical tooling and auditions. Excluded by the current local-only boundary. No cloud Gemini reviewer was used in calibration. |
| faster-whisper small.en | CTranslate2 runs English speech recognition. Word times and raw tokens are compared with the script before reconciliation. CUDA uses int8_float16 in the alignment script, CPU uses int8. | Current local alignment and encoded speech verification. See [alignment worker](scripts/experimental_whisper.py). |
| Acoustic analysis | Windowed autocorrelation estimates fundamental frequency. Voice activity, level, gaps, ending changes and stressed-word measurements are summarized per beat. | [Performance tool](scripts/studio_tools/performance.py). Diagnostic signal processing. Listening remains a separate review. |

### Visual models and animation tools

| Resource | Processing performed | Production role |
|---|---|---|
| ComfyUI and DreamShaper 8 pruned | The [graph builder](scripts/comfy_pipeline.py) loads an SD 1.5 checkpoint, encodes positive and negative text with CLIP, samples a seeded latent using DPM++ 2M and decodes it into an image. | Local illustrated environments. Water Bear v3 reuses the recorded dew image, seed 90421. |
| StoryBookRedmond15 LoRA | Optional weight adjustments steer the checkpoint toward an illustrated look. | Available locally. Verify project-specific use and terms before crediting it. |
| ControlNet v1.1 SD 1.5 Canny | An edge map from an input layout guides spatial structure during generation. | Optional controlled artwork. Useful when silhouette placement matters. |
| RealESRGAN x4plus anime 6B | Learned upscaling reconstructs a larger image from a smaller source. | Optional illustration finishing. Inspect fine lines and invented texture. |
| rembg and U²-Net | Foreground segmentation supplies a mask for transparent cutouts. | CPU utility for separating layers. Check edges before compositing. |
| SVG, React and Remotion | Code evaluates transforms and paths at each frame. Gradients, masks, joint rotations, opacity and camera position create the animated scene. | Primary animation path. Exact timings are inspectable and editable. |
| Three.js and React Three Fiber | Geometry, materials, camera and lights describe a spatial scene rendered into the video timeline. | Optional lightweight depth and demonstrations. A registered test exists. |
| HyperFrames | HTML composition tooling provides an alternative preview and rendering route. | Historical engine retained at the root. The 009 v3 composition uses Remotion. |

The visual model list is an inventory of supported resources. Specific usage comes from a production’s asset manifest. The procedural soundtrack, vector rig and subtitle renderer do not require generative models.

## Water Bear v3

**Question.** How does this tiny animal survive when its home dries out?

The [research notes](projects/009-tardigrade-tun/v3/research.md) and [claim register](projects/009-tardigrade-tun/v3/claim-verification.md) distinguish the water film on moss, leg retraction, trunk contraction, reduced survival with impaired muscles and recovery in survivors. The study concerns *Richtersius coronifer*. The film avoids implying universal survival or a single protective mechanism. The reported volume statistic was omitted. A small “Tun” label names the compact state while the narration uses “tiny bundle.”

### Script and direction

The alternate introduced the scientific name early and skipped the observed survival difference. The selected script has 92 words and an advisory grade estimate of 4.6. [First-watch evidence](projects/009-tardigrade-tun/v3/first-watch.json) records the decision and the seven answers.

> How does this tiny animal survive when its home dries out? It's a water bear. It lives in the thin layer of water that coats this moss. As the water disappears, the water bear pulls in its legs. Then it uses its muscles to fold its body into a tiny bundle. How do we know that helps? Scientists found that when those muscles couldn't work properly, fewer water bears survived. Now watch what happens when the water comes back. A surviving water bear slowly unfolds, stretches out its legs, and walks away.

The [direction](projects/009-tardigrade-tun/v3/narration-direction.json) requests a warm opening, a connected explanation, softened emphasis on “fewer” and a quietly joyful return to movement. The dry recording lasts 27 seconds. Nine quiet-point edits add 102 video frames, or 3.4 seconds. The edited voice lasts 30.4 seconds. The 31.3-second timeline reserves another 0.9 seconds for the visual and mix tail. The [pause map](projects/009-tardigrade-tun/v3/pauses.json) uses source sample offsets and inserted frame counts. No global speed change was applied.

### Picture and sound timeline

The following table comes from the [storyboard](projects/009-tardigrade-tun/v3/storyboard.json). The end frame is exclusive. The accent is a timing target for the illustrative action.

| Frames | Seconds | Accent | Action | Claim |
|---|---|---|---|---|
| 0–115 | 0.00–3.83 | home at 70 | follow the shrinking drop | C1 |
| 115–245 | 3.83–8.17 | water at 129 | follow its feet | C1 |
| 245–347 | 8.17–11.57 | legs at 319 | tuck legs | C2 |
| 347–465 | 11.57–15.50 | fold at 395 | shorten body | C2 |
| 465–526 | 15.50–17.53 | helps at 495 | compare shapes | C2 |
| 526–680 | 17.53–22.67 | fewer at 620 | show failed folding | C4 |
| 680–758 | 22.67–25.27 | back at 731 | rain lands | C5 |
| 758–939 | 25.27–31.30 | walks at 882 | grip and crawl | C5 |


The [composition](video-engine/src/projects/009-tardigrade-tun/v3/Film.tsx) reuses [Bear](video-engine/src/projects/009-tardigrade-tun/Bear.tsx) and [Habitat](video-engine/src/projects/009-tardigrade-tun/Habitat.tsx). Alternating strides lead into tucked legs. The muscle overlay and inward arrows show shortening. A match cut shows the impaired example before returning to the surviving tun. Rain lands around frame 732. The recovering animal reaches forward and takes a step. The recovery label makes the compressed time explicit.

The soundtrack combines a wonder bed with 11 [sound events](projects/009-tardigrade-tun/v3/sfx_cues.json). Taps reinforce tuck and contact, a whoosh supports the change of view, and a ripple marks the returning drop. FFmpeg mastering used a −15.5 LUFS target, a −1.5 dBTP ceiling and a short ending fade. The final encoded measurements are below.

| Verification | Recorded result |
|---|---|
| Composition | WaterBearV3 · 939 video frames · 1080 × 1920 · 30 fps |
| Encode | H.264, stereo AAC at 48 kHz |
| Final measurement | −15.61 LUFS integrated, −3.36 dBTP |
| Speech | 100% normalized coverage, no raw differences or repeated words reported |
| Detector flags | None in the saved technical result |
| Acoustic observations | Encoded opening ending rose about 6.1 semitones. Final phrase ending fell about 3.1. Gaps up to 1.1 seconds merit listening. |
| Previous verification | 13 studio tests, Remotion lint and TypeScript, technical QC and project audit passed during the v3 work. The v2 fingerprint was also checked. |
| Remaining decisions | Naturalness, speaker continuity, pronunciation, audible balance, live overlays, final rights review and owner approval. No aggregate creative score. |

**Local delivery.** [Review MP4](projects/009-tardigrade-tun/renders/review-v3.mp4) · [Cover](projects/009-tardigrade-tun/v3/cover.png) · [Subtitles](projects/009-tardigrade-tun/v3/captions/short.srt) · [Timed words](projects/009-tardigrade-tun/v3/captions/words.json) · [Publishing copy](projects/009-tardigrade-tun/v3/publishing.md).

**Audit trail.** [Manifest](projects/009-tardigrade-tun/v3/manifest.json) · [Assets](projects/009-tardigrade-tun/v3/assets-manifest.json) · [Voice receipt](projects/009-tardigrade-tun/v3/audio/ming.json) · [Dry measurements](projects/009-tardigrade-tun/v3/dry-performance.json) · [Edited measurements](projects/009-tardigrade-tun/v3/performance.json) · [Encoded measurements](projects/009-tardigrade-tun/v3/encoded.json) · [Quality report](projects/009-tardigrade-tun/v3/quality-report.md).

## Operating guide

Run the following PowerShell examples from the repository root. They describe separate checkpoints. Use an unused slug only when creating a project. The initializer writes the queue and creates a folder. For an existing film, select its version directory and preserve its prior files.

~~~powershell
$py = ".\.venv\Scripts\python.exe"
$tool = "scripts/studio_tools/short.py"
$env:HF_HUB_OFFLINE = "1"
& $py $tool init "New science question" new-science-question
~~~

Set `$p` to the folder printed by the initializer. Complete research, both drafts and the direction first. Use the computed hash in the documented first-watch review. Stop on a failed command and address its cause before continuing.

~~~powershell
(Get-FileHash "$p/script.txt" -Algorithm SHA256).Hash.ToLower()
& $py $tool plan $p
& $py scripts/voice_pipeline.py ming $p
if ($LASTEXITCODE) { throw "Ming failed" }
& $py scripts/experimental_whisper.py --device cuda --audio "$p/audio/dry.wav" --script "$p/script.txt" --out "$p/audio/raw.json"
& $py $tool plan $p --alignment "$p/audio/raw.json" --out "$p/beats-v1.json"
~~~

For a changed take, substitute its path and regenerate alignment. Populate cue times from measured words. Set `$frames` from the final storyboard and `$mix` to a new output WAV path. The example assumes an unedited dry take and a wonder mood.

~~~powershell
& $py scripts/studio_tools/performance.py "$p/audio/dry.wav" "$p/audio/raw.json" "$p/narration-direction.json" "$p/performance.json"
& $py $tool board "$p/storyboard.json" $frames
& $py scripts/sound_design.py --narration "$p/audio/dry.wav" --duration ($frames / 30) --mood wonder --cues "$p/sfx_cues.json" --out $mix
~~~

Register the composition, inspect keyframes, finalize the mix and fill the manifest. Use `npm run dev` inside `video-engine` for interactive preview. The contract reads the output path from the manifest. Set `$video`, `$compDir` and `$qcDir` to the intended MP4, scene directory and fresh QC folder.

~~~powershell
Push-Location video-engine
npm run lint
npx remotion compositions
Pop-Location
& $py scripts/studio_tools/contract.py $p
& $py scripts/studio_tools/contract.py $p --render
& $py $tool qc $video "$p/script.txt" $qcDir --device cpu
node scripts/studio_tools/audit_studio_project.mjs --project $p --comp-dir $compDir --video $video
ffprobe -v error -show_streams -show_format -of json $video
& $py -m unittest discover -s scripts/studio_tools -p "test*.py"
~~~

The root HyperFrames package offers `npm run doctor`, `npm run check` and `npm run dev`. Check the configured destination before using its render command. Keep every unapproved preview separate from the approved export library.

### Review and troubleshooting

The creative weighting is hook 15%, script clarity 15%, voice performance 20%, art 15%, animation 15%, staging and editing 10%, sound 5% and payoff 5%. Target at least 4/5 for each core area and 80/100 overall when fully reviewed. Keep the detailed 15-criterion review alongside the weighted categories. Unknown categories stay open. Test whether a child can describe what changed, a student can explain why, and an adult can identify the claim’s limits.

| Symptom | Inspect and resolve |
|---|---|
| Missing or altered model | Restore the pinned runtime, matching weights, environment and approved WAV from trusted local backup. Recheck digests. Keep the approval lock intact. |
| GPU memory exhausted | Finish other GPU workers. Run one heavy task at a time. Check for a stale production lock only after confirming its worker exited. |
| Script or voice cache rejected | Compare review hash, cue text, receipt and dry WAV. Re-review a changed script and generate a fresh version. |
| Missing word or wrong scientific name | Inspect raw timestamps, check the recording locally, correct phrasing and regenerate the connected passage if needed. Realign before editing. |
| Obscured captions or motion | Review contact poses and device-sized frames, move the caption zone, simplify competing labels and rerender the affected version. |
| Black, frozen or silent interval | Review the flagged timestamps. The detector looks for 0.25 s black intervals, 2 s freezes and 2 s silence near −45 dB. Decide whether a hold was intentional. |
| Incomplete checkout | Follow [recovery instructions](docs/SETUP_AND_RECOVERY.md). Restore media and environments separately. A source-only clone lacks ignored WAVs, video and models. |

### Privacy, rights and maintenance

Keep narration and review local. External research uses public sources. Do not submit scripts or recordings to a hosted reviewer. Preserve prior takes, local evidence and approved media. Back up the source tree, locked profiles, approved reference, model files, project media, environments and exports together. Test recovery on a copy and compare file hashes before replacing any working data.

The project records Ming and Chatterbox model/runtime terms as MIT, Kokoro weights as Apache-2.0 and the Piper voice as CC BY 4.0. These are repository records. Check the actual version, dependencies, voice permissions, artwork, fonts, music and platform disclosure rules for each release. Consult the [license audit](experiments/cinematic-v1/license-audit.json), [DreamShaper permissions record](experiments/cinematic-v1/dreamshaper-permissions.json) and [upstream attribution](UPSTREAM_ATTRIBUTION.md). A populated license field alone cannot establish clearance.



## Appendix A · Skills and responsibilities

The 16 studio skills below divide production work by responsibility. The 14 Remotion skills provide specialist guidance when a technical need arises. The Water Bear revision followed the studio coordination, scriptwriting, narration, animation and QC workflows. The project has no complete per-invocation log. This inventory describes each skill’s role without claiming that every available skill ran.

| Skill | Responsibility |
|---|---|
| [unknownenergy-studio](.agents/skills/unknownenergy-studio/SKILL.md) | Coordinate topic intake, production stages and approval |
| [create-short](.agents/skills/create-short/SKILL.md) | Scaffold and carry a topic through the delivery sequence |
| [viral-research](.agents/skills/viral-research/SKILL.md) | Assess audience questions, openings and platform context |
| [science-fact-check](.agents/skills/science-fact-check/SKILL.md) | Check sources, evidence and accuracy of scientific illustrations |
| [scriptwriter](.agents/skills/scriptwriter/SKILL.md) | Write two versions, select the clearest and document comprehension |
| [visual-director](.agents/skills/visual-director/SKILL.md) | Design composition, lighting, visual continuity and references |
| [draw-better-svg](.agents/skills/draw-better-svg/SKILL.md) | Refine silhouettes, materials, gradients, contrast and vector detail |
| [motion-design-craft](.agents/skills/motion-design-craft/SKILL.md) | Choose key poses, spacing, acceleration, contact and camera rhythm |
| [narration-direction](.agents/skills/narration-direction/SKILL.md) | Direct connected speech, emphasis and the emotional arc |
| [voice-production](.agents/skills/voice-production/SKILL.md) | Generate local Ming audio and verify the recording and identity |
| [comfyui-art](.agents/skills/comfyui-art/SKILL.md) | Plan local environment generation and document image provenance |
| [animation-2d](.agents/skills/animation-2d/SKILL.md) | Build vector layers, articulated movement and explanatory cutaways |
| [animation-3d](.agents/skills/animation-3d/SKILL.md) | Plan lightweight depth, geometry and camera moves |
| [captions](.agents/skills/captions/SKILL.md) | Turn aligned words into readable grouped captions |
| [sound-design](.agents/skills/sound-design/SKILL.md) | Choose a bed, place cues, mix and measure sound |
| [video-quality-check](.agents/skills/video-quality-check/SKILL.md) | Review technical integrity, comprehension, motion and release readiness |
| [remotion-best-practices](.agents/skills/remotion-best-practices/SKILL.md) | Apply frame-driven React and Remotion patterns |
| [remotion-captions](.agents/skills/remotion-captions/SKILL.md) | Format and display subtitles with Remotion |
| [remotion-create](.agents/skills/remotion-create/SKILL.md) | Scaffold a Remotion composition or project |
| [remotion-docs](.agents/skills/remotion-docs/SKILL.md) | Look up framework usage and APIs |
| [remotion-elements](.agents/skills/remotion-elements/SKILL.md) | Work with reusable visual elements |
| [remotion-interactivity](.agents/skills/remotion-interactivity/SKILL.md) | Build interactive or player-driven behavior when required |
| [remotion-license](.agents/skills/remotion-license/SKILL.md) | Check Remotion licensing guidance |
| [remotion-maps](.agents/skills/remotion-maps/SKILL.md) | Plan geographic map animations |
| [remotion-markup](.agents/skills/remotion-markup/SKILL.md) | Use markup workflows for visual composition |
| [remotion-multimedia](.agents/skills/remotion-multimedia/SKILL.md) | Integrate audio, video and other media |
| [remotion-render](.agents/skills/remotion-render/SKILL.md) | Configure and troubleshoot rendering |
| [remotion-saas](.agents/skills/remotion-saas/SKILL.md) | Consult hosted rendering product guidance when relevant |
| [remotion-studio](.agents/skills/remotion-studio/SKILL.md) | Operate Studio for preview and inspection |
| [remotion-upgrade](.agents/skills/remotion-upgrade/SKILL.md) | Plan version upgrades and migration checks |

## Appendix B · Tool and source index

The script names below link to the actual implementations. Experimental workers preserve past trials. Use the approved production route for new films.

| Function | Source files | What they do |
|---|---|---|
| Narration and captions | [voice_pipeline.py](scripts/voice_pipeline.py), [chatterbox_tts.py](scripts/chatterbox_tts.py), [chatterbox_audition.py](scripts/chatterbox_audition.py), [kokoro_tts.py](scripts/kokoro_tts.py), [experimental_whisper.py](scripts/experimental_whisper.py), [ming.py](scripts/studio_tools/ming.py) | CLI, historical synthesis and auditions, approved adapter and raw ASR |
| Image and sound | [comfy_pipeline.py](scripts/comfy_pipeline.py), [sound_design.py](scripts/sound_design.py) | Generate and process illustrations, synthesize beds and timed effects |
| Project checks | [short.py](scripts/studio_tools/short.py), [contract.py](scripts/studio_tools/contract.py), [audit_studio_project.mjs](scripts/studio_tools/audit_studio_project.mjs) | Initialize, align, validate, render, decode and audit |
| Writing and delivery checks | [hookscore.py](scripts/studio_tools/hookscore.py), [scriptcheck.py](scripts/studio_tools/scriptcheck.py), [measure_voice.py](scripts/studio_tools/measure_voice.py), [performance.py](scripts/studio_tools/performance.py) | Advisory hook, language and voice diagnostics |
| Environment | [setup_windows.ps1](scripts/setup_windows.ps1), [environment_probe.py](scripts/environment_probe.py), [check_skill_integration.py](scripts/studio_tools/check_skill_integration.py) | Setup, environment inspection and skill checks |
| Experiments | [experimental_runner.py](scripts/experimental_runner.py), [experimental_fetch.py](scripts/experimental_fetch.py), [experimental_onnx.py](scripts/experimental_onnx.py), [experimental_qwen.py](scripts/experimental_qwen.py), [experimental_standard_chatterbox.py](scripts/experimental_standard_chatterbox.py) | Isolated downloads, monitored trials and alternative inference paths |
| Experiment audio | [experimental_audition_mix.py](scripts/experimental_audition_mix.py), [experimental_opening_audio.py](scripts/experimental_opening_audio.py) | Matched comparison tracks and opening sound design |
| Tests | [test_experimental_runner.py](scripts/test_experimental_runner.py), [test_contract.py](scripts/studio_tools/test_contract.py), [test_short.py](scripts/studio_tools/test_short.py) | Worker behavior, contracts, queue creation and timing checks |

### Shared visual components

[AnatomicalCallout](video-engine/src/components/AnatomicalCallout.tsx), [ArticulatedCrocodile](video-engine/src/components/ArticulatedCrocodile.tsx), [ArticulatedOctopus](video-engine/src/components/ArticulatedOctopus.tsx), [ArticulatedPistolShrimp](video-engine/src/components/ArticulatedPistolShrimp.tsx), [ArticulatedWoodFrog](video-engine/src/components/ArticulatedWoodFrog.tsx), [captionTiming](video-engine/src/components/captionTiming.ts), [CauseEffectArrow](video-engine/src/components/CauseEffectArrow.tsx), [ComparisonSplit](video-engine/src/components/ComparisonSplit.tsx), [KineticCaptions](video-engine/src/components/KineticCaptions.tsx), [LayeredSwampBackground](video-engine/src/components/LayeredSwampBackground.tsx), [MagnifierLens](video-engine/src/components/MagnifierLens.tsx), [poseTrack](video-engine/src/components/poseTrack.ts), [ProcessSequenceBar](video-engine/src/components/ProcessSequenceBar.tsx), [SvgCharacterRig](video-engine/src/components/SvgCharacterRig.tsx).

### Registered Remotion compositions

`WaterBearV3`, `WaterBear`, `OrbitalFreeFall`, `CrocodileHiddenAbilities`, `OctopusThreeHearts`, `PistolShrimpPlasmaBubble`, `PistolShrimpPlasmaBubbleV3`, `PistolShrimpRecoveryV1`, `PistolShrimpPlasmaBubbleV4`, `WoodFrogFreezeSurvival`, `WoodFrogFreezeSurvivalV3`, `WoodFrogFreezeSurvivalV4`, `MetalFeelsColder`, `StudioExperimentBlink`, `CrocodileSmoke`, `CrocodileHybrid`, `ThreeTest`. The registry includes tests and historical alternatives.

### Project template files

[assets-manifest.json](templates/short-project-template/assets-manifest.json), [claim-verification.md](templates/short-project-template/claim-verification.md), [composition-ref.md](templates/short-project-template/composition-ref.md), [first-watch.json](templates/short-project-template/first-watch.json), [hooks.md](templates/short-project-template/hooks.md), [manifest.json](templates/short-project-template/manifest.json), [narration-direction.json](templates/short-project-template/narration-direction.json), [project-brief.md](templates/short-project-template/project-brief.md), [publishing.md](templates/short-project-template/publishing.md), [quality-report.md](templates/short-project-template/quality-report.md), [research.md](templates/short-project-template/research.md), [script.md](templates/short-project-template/script.md), [script.txt](templates/short-project-template/script.txt), [sfx_cues.json](templates/short-project-template/sfx_cues.json), [storyboard.json](templates/short-project-template/storyboard.json), [visual-bible.md](templates/short-project-template/visual-bible.md).

## Appendix C · Local render inventory

Each row comes from ffprobe on an MP4 in a project renders folder or the approved export directory. Container durations may include audio padding. The editorial timeline uses video frames divided by fps. The list excludes temporary cache outputs and separate archives. The links require the original media on disk.

| Folder | Media | Seconds | Frames | Pixels | FPS | Video / audio |
|---|---|---|---|---|---|---|
| 002-octopus-three-hearts | [review-v2.mp4](projects/002-octopus-three-hearts/renders/review-v2.mp4) | 40.512 | 1215 | 1080 × 1920 | 30/1 | h264 / aac |
| 002-octopus-three-hearts | [review-v3.mp4](projects/002-octopus-three-hearts/renders/review-v3.mp4) | 40.0 | 1200 | 1080 × 1920 | 30/1 | h264 / aac |
| 002-octopus-three-hearts | [review.mp4](projects/002-octopus-three-hearts/renders/review.mp4) | 41.515 | 1245 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [opening-cinematic-v1-unapproved.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/opening-cinematic-v1-unapproved.mp4) | 13.419 | 402 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [opening-cinematic-v2-unapproved.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/opening-cinematic-v2-unapproved.mp4) | 13.4 | 402 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [opening-cinematic-v3-unapproved.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/opening-cinematic-v3-unapproved.mp4) | 13.419 | 402 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [opening-cinematic-v4-unapproved.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/opening-cinematic-v4-unapproved.mp4) | 13.419 | 402 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [preview-v3-open.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/preview-v3-open.mp4) | 6.016 | 180 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [review-recovery-v1.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/review-recovery-v1.mp4) | 31.509 | 945 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [review-v2.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/review-v2.mp4) | 36.011 | 1080 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [review-v3.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/review-v3.mp4) | 21.205 | 636 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [review-v4.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/review-v4.mp4) | 50.304 | 1509 | 1080 × 1920 | 30/1 | h264 / aac |
| 003-pistol-shrimp-plasma-bubble | [review.mp4](projects/003-pistol-shrimp-plasma-bubble/renders/review.mp4) | 31.509 | 945 | 1080 × 1920 | 30/1 | h264 / aac |
| 004-wood-frog-freeze-survival | [preview-v3-open.mp4](projects/004-wood-frog-freeze-survival/renders/preview-v3-open.mp4) | 6.016 | 180 | 1080 × 1920 | 30/1 | h264 / aac |
| 004-wood-frog-freeze-survival | [review-v2.mp4](projects/004-wood-frog-freeze-survival/renders/review-v2.mp4) | 36.011 | 1080 | 1080 × 1920 | 30/1 | h264 / aac |
| 004-wood-frog-freeze-survival | [review-v3.mp4](projects/004-wood-frog-freeze-survival/renders/review-v3.mp4) | 20.416 | 612 | 1080 × 1920 | 30/1 | h264 / aac |
| 004-wood-frog-freeze-survival | [review-v4.mp4](projects/004-wood-frog-freeze-survival/renders/review-v4.mp4) | 51.819 | 1554 | 1080 × 1920 | 30/1 | h264 / aac |
| 004-wood-frog-freeze-survival | [review.mp4](projects/004-wood-frog-freeze-survival/renders/review.mp4) | 34.005 | 1020 | 1080 × 1920 | 30/1 | h264 / aac |
| 005-metal-feels-colder | [review.mp4](projects/005-metal-feels-colder/renders/review.mp4) | 47.019 | 1410 | 1080 × 1920 | 30/1 | h264 / aac |
| 006-studio-experiment-blink | [preview-experimental-v2.mp4](projects/006-studio-experiment-blink/renders/preview-experimental-v2.mp4) | 13.419 | 402 | 1080 × 1920 | 30/1 | h264 / aac |
| 006-studio-experiment-blink | [preview-experimental.mp4](projects/006-studio-experiment-blink/renders/preview-experimental.mp4) | 12.501 | 375 | 1080 × 1920 | 30/1 | h264 / aac |
| 006-studio-experiment-blink | [preview-skills-integration-v1.mp4](projects/006-studio-experiment-blink/renders/preview-skills-integration-v1.mp4) | 13.419 | 402 | 1080 × 1920 | 30/1 | h264 / aac |
| 008-orbital-free-fall | [review-v1.mp4](projects/008-orbital-free-fall/renders/review-v1.mp4) | 31.616 | 948 | 1080 × 1920 | 30/1 | h264 / aac |
| 009-tardigrade-tun | [review-v1.mp4](projects/009-tardigrade-tun/renders/review-v1.mp4) | 35.605 | 1068 | 1080 × 1920 | 30/1 | h264 / aac |
| 009-tardigrade-tun | [review-v2.mp4](projects/009-tardigrade-tun/renders/review-v2.mp4) | 35.605 | 1068 | 1080 × 1920 | 30/1 | h264 / aac |
| 009-tardigrade-tun | [review-v3.mp4](projects/009-tardigrade-tun/renders/review-v3.mp4) | 31.317 | 939 | 1080 × 1920 | 30/1 | h264 / aac |
| Approved exports | [001-crocodile-hidden-abilities-v2.mp4](exports/001-crocodile-hidden-abilities-v2.mp4) | 40.0 | 1200 | 1080 × 1920 | 30/1 | h264 / aac |

## Appendix D · Version history and references

The following first-parent history ends at the production snapshot. The messages are Git records and retain their original wording.

| Commit | Recorded change |
|---|---|
| [584fb75](https://github.com/Abishek-805/Reel-Studio/commit/584fb75797aedb52c0becefa85c2842554b5c571) | checkpoint: initial Viral Reel Studio (HyperFrames + FFmpeg + Whisper + Edge TTS) |
| [55ceaee](https://github.com/Abishek-805/Reel-Studio/commit/55ceaeea255220e69b7df6d2aada2cd317d06d0b) | feat: add Remotion, Three.js, Piper TTS, ComfyUI hybrid art pipeline, and agent skills |
| [2019b85](https://github.com/Abishek-805/Reel-Studio/commit/2019b85f5a6e5749cb3e1059d437bf5ed1ebc700) | feat: produce 40s CrocodileHiddenAbilities Short with sound design and cutaways |
| [967bc62](https://github.com/Abishek-805/Reel-Studio/commit/967bc620ea20c20f90945ca7d6e8e1cee74a259a) | checkpoint: pre-production transition and crocodile v2 approved baseline |
| [e2c6659](https://github.com/Abishek-805/Reel-Studio/commit/e2c6659d936f6f2e14f575874201ee11f0ec31d9) | chore: close development, organize production workspace, and deliver 002-octopus-three-hearts |
| [8421d5b](https://github.com/Abishek-805/Reel-Studio/commit/8421d5b8e15be4d20ddabac454a22c5a32754144) | fix(002): revise octopus v2 accuracy, qualitative energy indicator, and permanent rules |
| [027f454](https://github.com/Abishek-805/Reel-Studio/commit/027f45455a28fb5c8f01912b391d96757acdaed5) | 002: upgrade hook-first pacing, 171.6 WPM Kokoro narration, and v3 visual rules |
| [be4a6d9](https://github.com/Abishek-805/Reel-Studio/commit/be4a6d989169fa1d3b51acd4d18e69853a8c8e2b) | Cleanup workspace (-109.67 MB), archive preview, update UnknownEnergy rules & records |
| [6993d03](https://github.com/Abishek-805/Reel-Studio/commit/6993d03d4c81eb090f15a875708ca7e135670095) | Produce 003 (Pistol Shrimp, 31.51s) and 004 (Wood Frog, 34.01s) with UnknownEnergy publishing packages |
| [817bf72](https://github.com/Abishek-805/Reel-Studio/commit/817bf725ce8727812b662a7cdc9d2a99205837c4) | Add UnknownEnergy narrator replacement auditions (Kokoro, Edge TTS, Chatterbox-Turbo ONNX) |
| [b112598](https://github.com/Abishek-805/Reel-Studio/commit/b11259874043f20591f649b3362136192dec438e) | Approve Chatterbox Michael narrator and revise Shorts 003 and 004 v2 |
| [e12fd91](https://github.com/Abishek-805/Reel-Studio/commit/e12fd919adaadeaedec772a8334eb600f2056e56) | Checkpoint existing V4 production work before cinematic experiments |
| [310351b](https://github.com/Abishek-805/Reel-Studio/commit/310351bb6db044528d8a0aa101f98acd25b16fa8) | Add isolated cinematic experiments, measured GPU paths and staged creative guidance |
| [5ac7c28](https://github.com/Abishek-805/Reel-Studio/commit/5ac7c2836613758f06a8f31ae4749d81740f0f20) | Complete cinematic narrator auditions and unapproved opening review package |
| [a44efae](https://github.com/Abishek-805/Reel-Studio/commit/a44efaeebf90c11000f484d723704829452d1533) | Point audition index to final loudness-matched compilation |
| [6956a12](https://github.com/Abishek-805/Reel-Studio/commit/6956a12ffe550f577e3db02f309a0612446f29b3) | Consolidate UnknownEnergy Studio GitHub skills and add 006 experimental preview |
| [1fe9568](https://github.com/Abishek-805/Reel-Studio/commit/1fe9568a61f3bc40831ba2740930a8b12b9578cf) | Verify upstream skill integrations and deliver isolated science approval preview |
| [6cc7f65](https://github.com/Abishek-805/Reel-Studio/commit/6cc7f65ebf2ec2e549377c2cf59432bb7381fda5) | Recover full pistol shrimp story with Michael narration and rich reef animation |
| [6c87ab7](https://github.com/Abishek-805/Reel-Studio/commit/6c87ab7bbf06bb4b8a358ff522525a0c8f778063) | Checkpoint topic workflow and orbital free fall sources before standard integration |
| [55c190d](https://github.com/Abishek-805/Reel-Studio/commit/55c190d7fe299e6787df0db0a1a5a0b91807b123) | Adopt permanent production standard, local voice evidence and Water Bear film sources |
| [efd6fec](https://github.com/Abishek-805/Reel-Studio/commit/efd6fec0e60d55f4a32076cbffce1a5793fe0e80) | Lock approved local Ming narration, gate first-watch clarity and rebuild water bear 009 v3 |

### Further reading

- [Development handover](DEVELOPMENT-COMPLETE.md), [environment](ENVIRONMENT.md), [cleanup inventory](docs/CLEANUP_INVENTORY.md) and [channel style](production/channel-style.md).
- [Editorial workflow](production/production-workflow.md), [platform and timing references](references/short-form-direction.md) and [skill comparison](references/github-skill-comparison-report.md).
- [Ming weights](https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B) and [pinned runtime](https://github.com/inclusionAI/Ming-3.0-tts/tree/c88c023ea6ccc08fd1e7a1d289cb6246c21deff1) listed in the local calibration record.
- [Halberg and colleagues on tun formation](https://pmc.ncbi.nlm.nih.gov/articles/PMC3877342/) and [Carleton’s tardigrade habitat overview](https://serc.carleton.edu/microbelife/topics/tardigrade/index.html) underpin the final worked example.

### Handover checks

The next owner should preserve the reference audio and local model backup, review the latest film with sound, resolve the 001 publication record and reconcile 005 before reusing its number. Future results should be recorded in the queue and logs so later reports can distinguish rendered, approved and published work.
