# Production Workflow — UnknownEnergy (`Viral Reel Studio` V4 — 17-Stage Edutainment Pipeline)

Read [the permanent standard](../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Ming profile. Complete the first-watch review before synthesis.

## 1. Queue Lifecycle Statuses (`production/production-queue.json`)
`Idea` -> `Research` -> `Scripting` -> `Animation` -> `Rendering` -> `Quality review` -> `Awaiting approval` -> `Approved` -> `Published` -> `Archived`

## 2. Standard 17-Stage End-to-End Execution
1. **Select Topic & Queue Init:** Pick topic in `production/production-queue.json`, create `projects/<NNN>-<slug>/` from `templates/short-project-template/`.
2. **Gather Verified Scientific Research (`science-fact-check`):** Collect peer-reviewed, university, museum, or government sources (`research.md` + `claim-verification.md`).
3. **8-Question Pre-Script Brief (`project-brief.md`):** Define core message, relatable entry point, analogy + caveat, concepts needing plain breakdown, visual demos, and curiosity payoff.
4. **Select Storytelling Structure (`A`–`F`) & Story-Led Runtime:** Match structure (`Everyday Mystery`, `Fact -> How?`, `Thought Experiment`, `Hidden Mechanism`, `Comparison`, or `Sequence`) and runtime (`25–120s`, `~30–45s` typical) to comprehension needs.
5. **Explore Hooks (`hooks.md`):** Write `5+` distinct curiosity hooks (`2+` for revisions) avoiding cliché phrases (*"Did you know..."*, *"Have you ever wondered..."*).
6. **Write Conversational Script (`script.md` & `script.txt`):** Friendly spoken language (`~140–165 WPM` pace budget + pauses), one concept per beat, child-intuitive without feeling juvenile.
7. **Comprehension Audit Pre-Check:** Verify a 10yo, teen, and adult with zero background can follow the logic effortlessly and double-check scientific claims (`claim-verification.md`).
8. **Narration Direction (`narration-direction.json`):** Specify beat emotion, sentence purpose, emphasized words, natural pause durations, rhythm, and corresponding visual action without leaking directions into spoken text.
9. **Generate & Verify Narration (`voice-production`):** Synthesize offline audio (`voice_pipeline.py`), confirm Whisper raw `verify_spoken_completeness` (`0` missing runs/truncations), check pronunciation, and generate word-level `captions.json` / `.srt`.
10. **Visual Direction & Storyboard (`storyboard.json`):** Pair every beat with explanatory visual method (2D rig, cutaway, `ComparisonSplit`, `MagnifierLens`, `CauseEffectArrow`, ComfyUI environment, or low-poly Three.js).
11. **Source / Generate Visual Assets:** Record licenses and sources in `assets-manifest.json` (`ComfyUI --lowvram` only when Remotion is NOT rendering).
12. **Build Remotion Composition (`video-engine/src/projects/<NNN>-<slug>/`):** Register in `Root.tsx`, sequence visuals cleanly to spoken audio timings, ensure `1080x1920` safe-zone captions (`x: 80..900, y: 180..1500`).
13. **Opening Preview Render (`--frames=0-240`):** Render first ~8s hook + transition and inspect stills (`read_file`) to catch visual framing/pacing issues early.
14. **Topic-Matched Audio Mix (`sound_design.py --mood`):** Mix `-16 LUFS` voice + gently ducked mood-appropriate BGM (`curiosity`, `playful`, `wonder`, `mystery`, `dramatic`) + subtle event-tied SFX (`<= -1.0 dBTP`).
15. **Full Render (`--concurrency=2`):** Save versioned MP4 (`review.mp4` or `review-v4.mp4`), never overwriting prior versions.
16. **Dual Quality Gate (`video-quality-check`):** Pass **Child/Student/Adult Comprehension Review**, **15-Criterion Creative Scorecard (`>= 4/5` target)**, and **Technical Verification** (`npm run lint`, `ffprobe`, `ebur128`, Whisper completeness, PNG frame inspection across full timeline -> delete temp stills afterward).
17. **Deliver Packaging (`publishing.md`):** Present MP4 + metadata/sources/quality report -> set status `Awaiting approval` (**never auto-publish or invent live metrics**).

## 3. Operational Guardrails
- Produce renders & heavy ComfyUI tasks strictly sequentially (RTX 3050 4 GB VRAM / 16 GB RAM).
- Preserve all prior `review*.mp4` versions until the user approves `exports/` archiving.

## Evidence for new productions
Use the permanent standard sections C through H. Complete visual-bible.md and manifest.json. Check three full-size key stills, then run contract.py and performance.py as specified in topic-to-post.md. Record the 15 editorial observations under the eight weighted categories. Never assign an aggregate with unknown voice or sound scores. Review copy only until actual user approval.
