# UnknownEnergy | Permanent topic-to-Short production standard
**Version 1.0 • 12 December 2026 • Proposed integration specification**

This is the controlling creative and technical specification for the existing Viral Reel Studio repository. It is not a new application, new rendering engine or proof that a Windows installation has been tested. Codex/Antigravity must inspect the actual repository, integrate these requirements into existing skills and execute a real acceptance production before treating the new workflow as validated.

## 1. Operating contract

- Input: a topic in ordinary English, or a request for the next two Shorts. Output: a complete, original, fact-checked vertical MP4 with a publishing package and actual quality evidence. Do not ask the user to write the script, design shots, choose music, place objects, assign emotions or operate tools. The master agent owns all of these choices.
- Channel: UnknownEnergy. Audience: general English-speaking viewers across ages; accessible but not infantilized. Science, nature, space, anatomy, technology and interesting mechanisms. Preserve scientific depth while explaining it through plain language and visually accurate mechanisms.
- Target 30–45 seconds (usually 85–115 spoken words, adjusted to actual natural delivery); 1080×1920, 30 fps, H.264, AAC, 48 kHz. Longer or shorter only for a genuine editorial reason. A preview is not the final deliverable.
- Use existing Windows 11 workspace, i5-13450HX, RTX 3050 4 GB VRAM, 16 GB RAM, 512 GB SSD. Keep local-first and no mandatory recurring cost. No paid billing, cloud credential creation, unauthorized upload, celebrity voice cloning, automatic publishing or destructive cleanup. Cloud speech generation/review is optional and requires permission, suitable terms and quota. Never silently use a different narrator.
- Creative baseline: recover the visual richness and educational depth of the crocodile/octopus/shrimp productions; retain the stronger astronaut illustration qualities in project 008 where useful. Project 006's primitive avatar and empty background are a negative reference. Earlier approved exports and all original renders remain untouched. Do not assume any previous video is approved for publication unless the user confirmed it.
- Do not add overlapping skills, a new UI, or an unrelated dependency stack. Use the existing master `unknownenergy-studio` and `/create-short`, specialist skills, `scripts/studio_tools/short.py`, templates and tools if present; inspect paths and APIs rather than invent them. Reconcile conflicts in AGENTS.md and active SKILL.md files. Official technical skills remain intact.

## 2. One-time integration and narrator calibration

### Voice choices (ordered tests, not automatic upgrades)

1. Baseline: existing Chatterbox Turbo ONNX Q8, Candidate 06 Michael reference, with verified voice rights. This is temporary, not a quality guarantee.
2. Cloud candidate: Gemini 3.8 Flash TTS via official Gemini API if authorized; confirm model ID, API availability, no-billing quotas, generated-output usage terms and privacy. Google AI Pro is not an API entitlement. Use supported speech metadata/style controls, separating transcript from directions. A free plan can change or be rate-limited. Do not use a consumer UI as an unofficial production API.
3. Local candidate: Ming-3.0-tts-0.5B (MIT model). Supports free-form performance directions. Official runtime tested on large GPUs, not this laptop. Review pinned code and dependencies (including remote-code execution), isolate environment, inspect download and peak RAM/VRAM, and run one short test. The name 0.5B does not mean the full pipeline fits 4 GB VRAM. If unsupported, OOM or unreasonably slow, stop that branch and preserve baseline.
4. Conditional alternatives, only when needed: Qwen3-TTS 1.7B CustomVoice (Apache 2.0, explicit style instructions; native GPU fit uncertain); standard non-Turbo Chatterbox (MIT, supported exaggeration and CFG controls, not arbitrary acting instructions); Phonon 31M English (Apache 2.0) or Pocket TTS (CC BY 4.0 model, voice rights checked) for fast CPU fallback. Do not download all of these. Qwen 0.6B variants are not documented as supporting the same instruction control as 1.7B CustomVoice. Kokoro Michael remains installed as last resort but never silently substitutes for the approved voice.
5. ElevenLabs is a commercial-quality comparison option, not a free monetized production engine; its free plan is non-commercial. Fish Audio Drama 3 has conditional commercial terms and a 35B total-parameter model, not a practical native 4 GB GPU target. Breeze TTS 2 weights have non-commercial restrictions. Do not install these for production.

### A bounded calibration

- Use the same two short, original test scripts, written by the agent: one natural question/explanation, one surprise/mechanism/reveal. Include a tricky scientific term and a number in at least one. Compare the existing baseline and at most two new viable candidates. Test at least one connected passage, not isolated words. Use one consistent mature adult voice per candidate. No fake deepening or blanket speed-up.
- Loudness match samples for comparison, preserve the original dry WAV, and save results under `assets/voice-samples/studio-calibration/`. Measure generation time, peak RAM/VRAM, retries, transcript errors, stability and perceived expression. Review all candidate model, voice, recording and dependency licenses separately. Use built-in licensed voices or explicit consent; never assume publicly accessible audio authorizes cloning.
- Independent audio-capable critic receives the WAV and expected performance brief. It must identify time-coded strengths/defects and compare candidates blind to model identity where feasible. A human preference decision is needed once for a new permanent voice. No need for routine per-project auditions after voice lock. If audio review cannot run, say so and mark performance unverified; do not simulate listening from a transcript.
- Stop after a viable improvement or the bounded tests. No endless voice experiments. Persist a versioned voice profile (engine/model/revision, voice ID/reference hash, supported controls, actual sample rate, rights, processing settings and approved example). Cache audio by text+voice+directions+engine revision+seed when supported. A model or voice change needs new approval.

## 3. Autonomous pipeline (every topic)

### A. Research and editorial brief

Use reputable original research, institutional science sources or expert-reviewed references. Read the sources, not just snippets. Record claim IDs, exact URLs/DOIs, dates, supporting passages, limits and uncertainty. Cross-check important or surprising claims when possible. Do not invent numbers, citations, behavior or anatomy. For a contentious or uncertain finding, use qualified language or change the angle. If the premise is false, find a scientifically defensible related angle and note the change.

Choose one central question and one memorable takeaway. Generate five distinctly different hook concepts with the opening spoken line AND a matching opening visual; compare relevance, accuracy, immediate clarity, curiosity and visual potential. Avoid generic suspense filler, introductions, recycled templates and forced cliffhangers. A natural question (e.g. why a visible apple does not fall to the floor in orbit) is often stronger than an artificial reveal. Hook scores are advisory, not predictions.

Deliver internally: `research.md`, `claim-verification.md`, `hooks.md`, `project-brief.md`. Every scientific detail in captions, art and narration maps to evidence, including diagrams and quantities.

### B. Script and story direction

The agent writes the entire script. Read it aloud in principle: would an enthusiastic adult say it to another person? Prefer concrete verbs, contractions, connected sentences, varied sentence lengths and clear cause-and-effect. Keep a useful technical term if it earns its place; explain it in everyday words on first use and illustrate it. No grade-level target may erase a necessary scientific fact. Avoid infantilizing analogies or misleading shortcuts.

Use an adaptable arc: immediate question/observation → answer or tension → mechanism shown in 2–4 beats → consequence or surprising insight → specific payoff. Do not impose the same five phrases on all topics. Give viewers an answer early enough that the hook feels honest. Cut repeated summaries. No generic outro or unnecessary subscribe speech. A natural loop is optional.

Write two internal versions and critique them. Lock the better one after fact-checking. Plan a rough visual beat for every sentence. Aim for 30–45 seconds based on measured delivery, not mechanically fixed WPM. Natural energy and intelligibility outrank pace targets. If long, rewrite redundancies; if short, add a meaningful explanatory beat rather than silence. Save `script.md` and the exact spoken `script.txt`.

### C. Voice performance and audio review

For each meaningful passage, define: intention (question, explain, contrast, reveal, resolve), emphasis words, connection to previous passage, relative energy, appropriate pace and optional pause. This is a directing brief, not text to be spoken. Map only to controls the chosen engine actually supports. Use connected paragraphs or short coherent blocks, not word-by-word assembly. Maintain consistent timbre and accent; preserve natural breaths and sentence connections. Pronunciation guidance must not appear in captions.

Generate at most two takes initially for a new script when needed; reuse a good take. First check with Faster-Whisper word timestamps and compare against the exact script, ignoring punctuation and legitimate number normalization. Manually/independently resolve omissions, repetitions, added stage directions and consequential mispronunciations. Never substitute expected text into captions to conceal bad audio.

Then send the actual dry audio to a configured, authorized audio-capable model (for example Gemini with audio input; verify it can assess acoustic properties, not only recognize words). Request timestamps and concrete evidence for question intonation, stress, monotone cadence, unnatural gaps, rushed/dragging phrases, repeated falling endings, emotion matching, glitches and identity consistency. Compare with the approved reference where permitted. Ask it to report uncertainty. Local pitch/energy/silence measurements and optional emotion2vec+ are corroboration only: voiced F0 range/contour, pauses and loudness trends should be compared against accepted channel takes, not universal thresholds. Emotion categories cannot prove curiosity or authenticity. Automated MOS or speech completeness cannot certify acting.

A critic should flag a problem with `start_s`, `end_s`, `observed`, `desired`, `severity`, `fix`, `confidence`. Regenerate a coherent affected passage, or the whole take if a splice would sound unnatural. Limit corrective passes to two before reporting a genuine blocker. Check transitions and voice identity after any edit. No automatic global atempo/pitch effects. Lock the final WAV and aligned word timings before frame timing is finalized. Recheck the final mixed audio, not only the dry voice.

### D. Art direction and asset production

Create a shot list, visual bible and reference sheet BEFORE coding scenes. Channel style: premium moderately detailed vector / 2.5D illustrated science, with readable silhouettes, organic shapes, restrained outlines, layered form shading, texture accents and cinematic environments. Not basic emoji/clip art, not a toy avatar, not photorealism, not a dashboard. Art quality of the best earlier projects is a floor, not permission to reuse their exact compositions. A simple concept can still have rich visual detail.

For each subject establish species/object anatomy, silhouette, scale, material, colors, light direction, perspective and 2–3 key poses or views where appropriate. Plan the environment, foreground/midground/background, props, atmospheric details and focal hierarchy. For all art, use original assets or licensed references; record source, prompt/model/seed/revision, license and attribution. Do not copy the signature characters or exact scenes of a reference creator. Generated anatomy is not a scientific source.

Use the existing ComfyUI SD1.5 DreamShaper 8, approved LoRA(s), ControlNet, image isolation and upscaling only when useful and licensed. Design a matching SVG rig for moving parts, or isolate/paint layers from a cohesive generated illustration. Draw exact scientific cutaways and mechanisms as editable vectors; use generated assets for environments, detail and texture, not unverified anatomy. Match color temperature, shadows, lighting direction, detail density, edges and scale so no subject looks pasted on. Prefer coherent compositions with contact/ambient shadows and depth. Do not force pure SVG or pure AI stills if either lowers quality. New art models are not required for this upgrade. A larger SDXL/FLUX/video diffusion stack is a future optional test only if existing tools demonstrably cannot meet a specific need and memory permits.

Render and visually inspect three representative full-size stills before committing to a full render (opening, mechanism and payoff). Repair poor silhouettes, wrong anatomy, disconnected lighting, excessive empty space and illegible text. Do not stop for user approval for routine stills unless there is a real unresolved preference.

### E. Composition, placement and mobile typography

Canvas: 1080×1920. Starting cross-platform conservative action/text safe region: x=80–900, y=180–1500. Caption center usually around y=1250–1430; reserve rightmost 180 px and bottom 420 px for overlays, avoid top 180 px for essential text. These are studio defaults, NOT universal platform specifications. Verify current Shorts/Reels/TikTok UI previews and adjust per shot/platform. Artwork can bleed to the edges; essential subject/action and text cannot be obscured. Do not leave the reserved areas as black voids: use visual environment or nonessential details.

Use a single focal point at a time. Keep subject and important mechanism large enough on a phone; often center-left to avoid right-hand UI. Compose for intentional negative space, not empty gradient backgrounds. Include scale cues, varied wide/medium/macro/cutaway shots and clear spatial continuity. Use captions 2–5 words per group, max two lines, one readable sans-serif family with licensed fonts, approximately 56–76 px starting size at 1080 width; adjust for measured text fit and small-screen readability. High contrast, restrained outline/shadow and one accent color for meaningful emphasis. Do not make every word bounce. Essential anatomical labels may be concise, clearly attached to the correct part and readable; if technical labels add educational value, retain them at the correct moment. Avoid simultaneous competing text layers and decorative HUDs. Brand mark optional, discreet, no intro card.

### F. Motion, camera and editing

Build a narration-driven storyboard with actual word/phrase times, start/end frames, shot purpose, camera/framing, focal object, action, entry/exit, relevant claim IDs, assets, layering and sound cue. One meaningful visual change per story beat, typically every 1.5–3 seconds, with enough time for a complex mechanism. Typically 6–10 shots in a 30–45-second story; flexible, not a quota. Every major scientific claim must be visibly demonstrated when practicable. Show the mechanism actually happening rather than replacing it with a diagram label.

Use deterministic Remotion keyframes (`useCurrentFrame`, interpolation/springs, seeded randomness) and existing SVG/React rigs. Articulate joints with correct pivots; plan poses, arcs, easing, anticipation, contact, follow-through, overlap, secondary motion, physical inertia and appropriate timing. Animate objects and camera independently. For technical motion use physical fidelity, not arbitrary elastic effects (e.g. orbital paths must curve consistently; blood must flow through the correct chambers). Use masks, layered parallax, particles, cutaways and transformations to explain; no static slideshow, constant same pose or zoom-only solution. Preserve subject continuity across cuts and use directional screen movement intentionally. Cut on action or meaning; transitions should not compete with narration. Use slow motion only to reveal a fast process; label illustrative time scales if needed. Use 3D/Three.js sparingly when spatial geometry genuinely helps.

Generate a low-resolution internal opening/complex-shot draft if needed. Inspect actual motion at sequential frames and representative video snippets, not just a single contact sheet. Detect static holds, clipping, intersections, discontinuities, mismatched motion and unnecessary movements. Fix the relevant shot; avoid re-rendering all assets.

### G. Audio, captions and final render

Create time-coded cues for actual events: e.g. claw snap, water movement, heart beat, ice crack, camera transition when useful. Music is original or commercially cleared across all platforms. Optional music and ambience support the narration, not constant distracting impacts. Keep music well below speech, duck selectively at reveals, check actual mix on a small speaker. Aim for integrated final loudness about -16 to -14 LUFS and true peak at or below -1 dBTP (studio targets, not platform mandates). Avoid aggressive compression, pitch alteration, unnatural trimming or removing required watermarks. Never portray sound in a vacuum as a scientifically literal event unless clearly stylized.

Generate captions from verified spoken audio, synchronize word cues to actual timing, render the visual caption layer plus SRT. Final composition duration follows the actual edited voice and a brief useful ending hold. Run lint, TypeScript, composition registration and the project auditor. Render versioned MP4 using existing tool. FFprobe and decode scan verify dimensions, frame rate, streams, duration and absence of corrupt frames; inspect final frame sequence and final mix. No blank/frozen accidental frames, missing assets, clipped text, overlaps, or unexplained silence. Keep final clean of third-party watermarks except required disclosure/watermarking.

### H. Independent acceptance and recovery

Separate author and reviewer contexts if tools permit. The critic receives sources, final script, actual audio, storyboard, and video frames/clips. Require evidence rather than simply asking whether the video is good. A technical pass is not a creative pass.

Hard gates (must pass): factual claims and diagrams supported; rights cleared; spoken words faithful; captions aligned; final render playable and compliant; no severe visual/audio defects; no unapproved voice change. If any gate fails, fix or report blocker. Voice naturalness and motion can be marked unverified when actual media review is unavailable. Never label unverified output approved. User retains final approval.

Creative rubric (internal 0–5, with timestamped reasons, not measured audience outcomes): hook 15%, script/clarity 15%, voice performance 20%, art 15%, animation 15%, staging/editing 10%, sound 5%, payoff 5%. Target at least 4/5 on each core category and 80/100 overall as an editorial goal. Do not invent scores; record unknown when evidence is missing. Any serious defect requires correction even if average is high. Compare key images and motion to the best prior relevant projects, not to the rejected blink preview alone. At most two focused correction cycles; then give the best real output and clear unresolved issues. No infinite self-review, fake listening, fake tests or automatic publication.

### I. Publishing and learning

Deliver a full MP4 plus recommended title and alternatives, concise source-backed description, relevant hashtags with #, comma-separated tags, Instagram/TikTok captions if requested, pinned-comment idea, cover frame, source URLs and rights credits. Preserve the approved export separately and only mark published with confirmed platform URL/date. Check platform AI-disclosure, audience and rights rules for each actual video; do not claim an animation is made for kids just because it is accessible. Do not guarantee virality or stuff keywords. Keep each topic original and substantively distinct to avoid mass-produced low-value content.

Track actual YouTube chose-to-view/swiped, engaged views, average duration/percentage viewed, and Instagram watch time/sends/likes if supplied. Review after a reasonable sample of posts and revise specific hooks/visual approaches. Never fabricate analytics or promise a ranking threshold.

## 4. Technical workflow and artifact contracts

Reuse existing files when present. Suggested logical project layout (map to actual repository; avoid moving existing paths gratuitously):

```
projects/<next-id>-<topic>/
  project-brief.md  research.md  claim-verification.md  hooks.md
  script.md  script.txt  narration-direction.json  storyboard.json
  visual-bible.md  assets-manifest.json  sfx_cues.json
  audio/  captions/  illustrations/  renders/
  quality-report.md  publishing.md  cover.png
```

Persist a per-project manifest with `project_id`, `topic`, `status`, `version`, `script_hash`, `voice_profile_id`, `voice_hash`, `duration_s`, `fps`, `composition_id`, `artifact_paths`, `source_ids`, `stage_status`, `warnings`. Save shot timing as contiguous frame intervals `[start,end)` and derived seconds; ensure no gaps or overlaps unless intentional compositing. Each shot includes `claim_ids`, `narration_word_range`, `shot_size`, `camera`, `subject`, `action`, `asset_ids`, `caption_zone`, `sfx_ids`, `transition`. Each voice beat includes `text`, `intent`, `emphasis`, `pace`, `pause_note`, `start_s`, `end_s`. Store review outcomes as `pass`, `fail`, or `unverified` with evidence paths, actual measurements, defects, remediation and time stamps. Preserve raw ASR output. Check for missing references, file existence and mismatches before render. Adapt to current schemas rather than making competing file formats.

Resource orchestration: one large GPU stage at a time; release workers and ComfyUI allocations before loading the next. Use verified CUDA providers or CPU fallback, Faster-Whisper `int8_float16` only if supported, and NVENC/ANGLE only after actual compatibility benchmarks. Do not kill unrelated apps or disable TLS/security. Use cache keys and atomic writes, resume interrupted stages, preserve prior versions, and keep previous renders unchanged. Benchmark on the laptop; no theoretical runtime promises. Preserve existing venvs, model files and source asset paths. Before a new optional model, check available disk and memory; enforce a sensible user-adjustable limit. No repeated setup checks on every production: preflight once, rerun only on changes/errors.

## 5. Integration and acceptance tests (once, then routine production)

1. Checkpoint existing Git state; never discard uncommitted user changes. Inspect active skills and existing runner/templates. Add a concise routing rule to the master skill and link this specification; update existing scriptwriter, narration-direction, voice-production, visual-director, animation-2d, sound/editing, quality-check and publishing skills as applicable. Use the current repository's actual names. Avoid installing more external skills.
2. Make provider adapters expose actual supported capabilities and log model/voice/seed/settings. Use mock providers for deterministic unit tests, not as real generation evidence. Add tests for quota/credentials unavailable, OOM, invalid audio, wrong/missing words, voice change, cache invalidation, incomplete shot plan, caption safe area, missing asset/license, render failure, resume, and approval hold. Never silently fallback to a different voice or pretend the cloud reviewer ran. Verify no secrets in Git.
3. Run bounded voice calibration, one-time approval for a new permanent voice; otherwise use authorized baseline with honest caveats. Then create ONE complete new 30–45-second topic from the queue without user writing or shot direction. Preserve projects 003, 006 and 008; use next available ID, not overwrite. Pick a visually demonstrable, distinct science topic. No separate 12-second benchmark presented as final.
4. Inspect real final media, compare against earlier richer videos, complete source/rights and audio/visual QC reports. Deliver actual MP4 and publishing files; state remaining creative/audio verification limits. Do not claim acceptance until user sees/hears it. If successful, lock this version of the standard and produce two per batch sequentially when requested. Regression tests use representative projects from animals, anatomy and physics; avoid full re-renders unless relevant changes require them.
5. Commit reviewed code/documentation only. Keep models, private recordings, secrets, venvs, generated media and large caches out of Git; follow existing ignore rules and attribution. Update recovery documentation. Do not publish automatically.

## 6. Source index (research checked 12 December 2026)

- Human preference rankings: https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice — blind pairwise votes; not creator market share or guaranteed channel-specific preference.
- Community accounts: https://www.reddit.com/r/ElevenLabs/comments/1x7jnjt/eleven_v4_vs_gemini_38_which_sounds_more_human/ ; https://www.reddit.com/r/LocalLLaMA/comments/1ssugid/qwen3_tts_is_seriously_underrated_i_got_it/ ; https://www.reddit.com/r/LocalLLaMA/comments/1wbpyp7/best_open_source_tts_right_now_for_narration/ — anecdotal, not a representative survey.
- Gemini TTS and audio review: https://ai.google.dev/gemini-api/docs/speech-generation ; https://ai.google.dev/gemini-api/docs/audio ; https://ai.google.dev/gemini-api/docs/pricing — free quotas, terms and API version subject to change; free-tier data may be used for product improvement.
- Ming: https://github.com/inclusionAI/Ming-3.0-tts ; https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B ; https://nomorecoding.github.io/Ming-3.0-tts/ — model/license and examples; local GPU fit not verified.
- Qwen: https://github.com/QwenLM/Qwen3-TTS ; https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice
- Chatterbox: https://github.com/resemble-ai/chatterbox ; https://huggingface.co/ResembleAI/chatterbox-turbo-ONNX
- Lightweight local options: https://huggingface.co/kyutai/pocket-tts ; https://huggingface.co/gradium/phonon-31m-en
- Commercial constraints: https://elevenlabs.io/text-to-speech ; https://huggingface.co/BreezeBlue/Breeze-TTS-2/blob/main/LICENSE ; https://huggingface.co/fishaudio/drama-3/blob/main/LICENSE
- Emotion classifier: https://huggingface.co/emotion2vec/emotion2vec_plus_base ; alignment: https://github.com/SYSTRAN/faster-whisper
- Artwork and animation: https://huggingface.co/Lykon/dreamshaper-8 ; https://www.remotion.dev/docs/agents ; https://www.remotion.dev/docs/license/pricing ; https://www.adobe.com/in/creativecloud/roc/blog/video/animation-principles.html
- Platform guidance: https://support.google.com/youtube/answer/11914225 ; https://support.google.com/youtube/answer/1311392 ; https://support.google.com/youtube/answer/14328491 ; https://about.fb.com/news/2023/04/instagram-reels-trending-audio-and-gifts-updates/ ; https://ads.tiktok.com/business/en/creative-codes (ad guidance, useful creative principles rather than organic ranking rules).

No model has been installed or executed on the user's laptop by the author of this specification. No source establishes universal perfect voice quality, a guaranteed 4 GB inference fit, or guaranteed viral reach. Validate actual outputs and licenses before production use.
