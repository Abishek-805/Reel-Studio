---
name: create-short
description: End-to-end master orchestrator skill for /create-short [topic] and natural-language Short requests to produce complete, researched, animated 1080x1920 educational Shorts.
---

# Create Short — Autonomous Production Pipeline

Activate when the user invokes `/create-short [topic]` or asks to produce an animated science Short / Instagram Reel. Execute all steps end-to-end — **never stop after planning, scripting, or generating frames**, and **never auto-publish**.

## Permanent Channel Defaults (`UnknownEnergy`)
- **Format:** `1080x1920` (9:16), `30 FPS`, H.264 MP4, AAC stereo (`30–40s`, **`30–38s` preferred tight sweet spot**).
- **Visual Identity:** Moderately detailed, polished, stylized **2D & 2.5D organic SVG + atmospheric ComfyUI backgrounds + unboxed shaded scientific cutaways** matching the approved `001-crocodile-hidden-abilities` v2 / `002` v3 baseline.
- **Narrator:** Local CPU **Chatterbox-Turbo-ONNX `q8`** (`ResembleAI/chatterbox-turbo-ONNX`, MIT) using permanent **Michael** voice reference (`chatterbox_michael_ref.wav`), directed via `narration-direction.json` (Kokoro `am_michael` fallback, Piper CC BY 4.0 secondary fallback).
- **Primary Engine:** Remotion (`video-engine/`, `--concurrency=2`). HyperFrames remains available as alternative.

## 16-Step Automated Production Pipeline
Update `production/production-queue.json` status at each transition (`Research` -> `Scripting` -> `Animation` -> `Rendering` -> `Quality review` -> `Awaiting approval`):

1. **Initialize Project:** Assign next sequential ID (`002`, `003`, ...), scaffold `projects/<NNN>-<slug>/` from `templates/short-project-template/`, and create `video-engine/src/projects/<NNN>-<slug>/` + `video-engine/public/<slug>/`.
2. **Research (`science-fact-check`):** Gather peer-reviewed, university, museum, or government science sources -> `research.md` & `claim-verification.md`.
3. **Angle Selection (`viral-research`, `visual-director`):** Lead immediately with the most surprising fact (`0–2s`), then explain why it happens visuals-first (**`30–38s`** tight story sweet spot; never pad a crisp story).
4. **Hook Evaluation (`scriptwriter`):** Generate **5+ distinct hooks**, evaluate curiosity/surprise/accuracy/visual action, pick the strongest `0–2s` surprise hook -> `hooks.md`.
5. **Conversational Script & Voice Direction (`scriptwriter`, `narration-direction`):** Write `85–108` spoken words for the listener (varied hooks, contractions, cause-and-effect storytelling, zero paragraph recitation) and group into **2–3 coherent multi-sentence blocks** (`narration-direction.json`).
6. **Chatterbox Michael Narration (`voice-production`):** Synthesize approved Chatterbox Michael narration via `scripts/voice_pipeline.py chatterbox --direction-json ... --normalize --captions` (caching per block on disk, auto-fallback to Kokoro `am_michael` if needed), verify Whisper pronunciation accuracy, `ffprobe` duration, and natural cadence (**`~160–175 WPM`**) before moving to animation.
7. **Storyboard Sync (`scriptwriter`):** Inspect `narration.captions.json` word timestamps and build exact `storyboard.json` timed to real spoken boundaries.
8. **Support Backgrounds (`comfyui-art`):** Generate atmospheric SD 1.5 parallax backgrounds/layers (`--lowvram`, cached & logged in `assets-manifest.json`) when beneficial.
9. **Animate Scenes (`animation-2d`, `animation-3d`, `remotion-markup`):** Build organic articulated SVG rigs, cutaways, parallax motion, and camera framing inside `video-engine/src/projects/<NNN>-<slug>/` and register in `video-engine/src/Root.tsx`. Explain processes visually, avoid unnecessary dashboard-like info boxes, keep labels `>= 22px`, and never invent numerical metrics for counters/bars.
10. **Captions (`captions`):** Verify word-level synchronization (`narration.captions.json` -> `projects/<NNN>-<slug>/captions.srt`) and safe-zone placement via `KineticCaptions.tsx`.
11. **Sound Design (`sound-design`):** Create `sfx_cues.json` synced to visual beats and mix procedural ambient bed + ambience + SFX below normalized narration via `scripts/sound_design.py`.
12. **Draft & Still Check (`remotion-render`):** Run `npm run lint`, render representative stills across every scene/beat (`frame-0` plus key cutaways/transitions), and inspect via `read_file`.
13. **Correct Glitches:** Fix any clipping, label collisions, caption spacing, anatomy issues, or lighting mismatches immediately and re-verify affected frames.
14. **Full Review Render (`remotion-render`):** Render `projects/<NNN>-<slug>/renders/review.mp4` (or `review.mp4`) with `--concurrency=2` (version revisions as `review-v2.mp4`, never overwriting approved renders).
15. **Quality Control (`video-quality-check`):** Run `ffprobe`, `ffmpeg volumedetect`, and inspect extracted frames directly from the rendered MP4 -> `quality-report.md`.
16. **Delivery (`Awaiting approval`):** Populate complete `publishing.md` (Recommended YouTube title, 3–5 title alternatives, description with sources, `#` hashtags, comma-separated YouTube tags, Instagram caption, suggested pinned comment, cover-frame suggestion), finalize `assets-manifest.json`, update `production/production-queue.json`, and present deliverables to the user. Wait for approval before copying into `exports/`.
