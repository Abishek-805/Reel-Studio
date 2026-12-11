---
name: unknownenergy-studio
description: Master studio coordinator for UnknownEnergy animated science Shorts and Reels (1080x1920, 30 FPS). Routes studio direction, scientific fact verification, hook scoring, V4 edutainment storytelling, multi-pass SVG craft, organic character rigging, offline local narration (Kokoro/Chatterbox/Piper), motion design craft, topic-matched sound design, deterministic audits, and human-gated publishing.
---

# UnknownEnergy Studio — Master Coordinator

This master skill coordinates all specialist skills inside Viral Reel Studio without creating conflicting workflows, paid API dependencies, or duplicate pipelines. Follow `create-short` for the full 17-stage edutainment production checklist.

## Specialist Routing Map

| Domain | Canonical Skill / Tool | Source / Standard |
| :--- | :--- | :--- |
| **1. Studio Direction & Workflow** | `unknownenergy-studio` + `create-short` | Adapts `Agentic Video Foundry` end-to-end evidence-gated flow locally |
| **2. Research & Fact Verification** | `science-fact-check` + `viral-research` | Peer-reviewed/university/museum sources + `research.md` + `claim-verification.md` |
| **3. Short-Form Storytelling & Scripts** | `scriptwriter` + `scripts/studio_tools/hookscore.py` & `scriptcheck.py` | V4 `25–120s` story-led edutainment (`8-question brief`, 6 structures `A`–`F`, 0 jargon VO) |
| **4. Vector Artwork & Palette Craft** | `draw-better-svg` + `visual-director` + `comfyui-art` | 4-pass construction (solids -> cross-contours -> warm light / cool shadow), `audit_svg.py` / `path_audit.py` |
| **5. Character Animation & Rigging** | `animation-2d` + `SvgCharacterRig.tsx` (+ `animation-3d` selective) | Adapted from `svg-character-animator`: `Idle×Morph` blend (`0.1` over `40%` sine), `50% 100%` pivots, face-group sync, joint arcs |
| **6. Video Production & Compositing** | `remotion-best-practices` (`remotion-markup`, `remotion-render`) & HyperFrames | Audio is clock; cue timestamps drive React visuals inside `video-engine/` (`--concurrency=2`) |
| **7. Expressive Local Narration** | `narration-direction` + `voice-production` (`scripts/voice_pipeline.py`) | Offline CPU `Kokoro-82M` / `Chatterbox-Turbo-ONNX` / `Piper` ONLY; strict Whisper raw `verify_spoken_completeness` |
| **8. Editing Rhythm & Sound Design** | `motion-design-craft` + `sound-design` (`scripts/sound_design.py --mood`) + `captions` | Cut on action, exits ~70% faster than entrances, anti-AI-slop rules, `-16 LUFS` voice + mood-matched ducked BGM |
| **9. Quality Control & Security Gate** | `video-quality-check` + `scripts/studio_tools/audit_studio_project.mjs` | Child/Student/Adult comprehension + 15-criterion scorecard + zero `Math.random()` + `ffprobe` + PNG frame inspection |
| **10. Publishing & Studio Management** | `production/production-queue.json` + `publishing.md` | Never auto-publish; copy to `exports/` or mark `Published` strictly after explicit human confirmation |

## Studio Rules & Hardware Guardrails (`RTX 3050 4 GB` · `16 GB RAM`)
- **Zero Paid APIs / Zero Auto-Publish:** Never invoke ElevenLabs, HeyGen, Fal, Runway, Cartesia, or remote publishing APIs.
- **No Unaudited Script Runs:** Review third-party tools before running; pinned MIT upstream commits live in `references/upstream-pins.json`.
- **Preflight Command Checklist Before Delivery:**
  1. `.\.venv\Scripts\python.exe scripts\studio_tools\hookscore.py --hook "<opening line>"`
  2. `.\.venv\Scripts\python.exe scripts\studio_tools\scriptcheck.py projects\<slug>\script.txt --words 45-220`
  3. `.\.venv\Scripts\python.exe .agents\skills\draw-better-svg\scripts\audit_svg.py <svg_path> --json` *(when generating standalone SVGs)*
  4. `cd video-engine && npm run lint`
  5. `node scripts\studio_tools\audit_studio_project.mjs --project projects\<slug> --comp-dir video-engine\src\projects\<slug> --video projects\<slug>\renders\<file>.mp4`
