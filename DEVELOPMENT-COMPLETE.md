> Historical development record. [V1.0 approved production contract](STUDIO-PRODUCTION-CONTRACT.md) supersedes earlier configuration and status.

# Viral Reel Studio — Development Complete & Production Transition

**Development Closed:** `2026-12-10` · **Baseline Approved:** `001-crocodile-hidden-abilities` (`review-v2.mp4`)

## 1. Completed Capabilities
- **Autonomous Skill Pipeline (`.agents/skills/`):** `/create-short`, `narration-direction`, `voice-production`, `scriptwriter`, `science-fact-check`, `viral-research`, `visual-director`, `comfyui-art`, `animation-2d`, `animation-3d`, `captions`, `sound-design`, and `video-quality-check`, plus official Remotion skills.
- **Primary Rendering Engine (`video-engine/`):** Remotion `4.0.549` + Three.js (`@remotion/three`), deterministic animation primitives, organic articulated SVG components (`ArticulatedCrocodile`, `AnatomicalCallout`, `KineticCaptions`), unboxed shaded cutaways, and `2.5D` parallax scenes (`--concurrency=2`).
- **Alternative Engine (`compositions/`, `index.html`):** HyperFrames `0.10.28` retained and passing checks.
- **Offline AI Narration & Direction:** CPU Kokoro-82M (`kokoro-onnx` in isolated `.venv-kokoro`, channel voice `am_fenrir`, **Apache-2.0**) with sentence/phrase direction via `scripts/kokoro_tts.py --direction-json`; Piper (`en_US-libritts_r-medium`) and Edge TTS fallbacks.
- **Captions & Sound Mix:** `faster-whisper` word timestamps reconciled against script text + procedural ambient beds, water ambience, and synchronized SFX via `scripts/sound_design.py` + FFmpeg `-16 LUFS` mastering.
- **Local AI Artwork Support (`scripts/comfy_pipeline.py`):** Automated ComfyUI `--lowvram` (CUDA `cu128` on RTX 3050 4 GB VRAM) supporting SD 1.5 (`DreamShaper_8`), `StoryBookRedmond` LoRA, Canny ControlNet, RealESRGAN 4x upscaling, and CPU `rembg` extraction with SHA-256 caching and license manifests.

## 2. Known Limitations
- **4 GB VRAM:** Do not run ComfyUI image generation simultaneously with heavy Remotion/Three.js rendering or attempt SDXL/FLUX/AI video diffusion models.
- **Kokoro Expression Scope:** `kokoro-onnx` has no neural emotion tags; natural vocal variety relies on spoken-for-the-ear script writing, punctuation cues, phrase-level `speed` (`0.94..1.05`), and pause durations (`<= 0.40s`).
- **Manual Publishing & Analytics:** Videos are never auto-published; upload manually and enter live URLs/metrics into `production/publishing-log.csv` and `production/performance-log.csv`.

## 3. Permanent Production Settings
- **Output:** `1080x1920` (9:16), `30 FPS`, H.264 MP4, AAC stereo, `30–45s` (`38–42s` target).
- **Narrator:** Kokoro-82M `am_fenrir` (`narration-direction.json`).
- **Visual Style:** Moderately detailed, polished, stylized 2D & 2.5D organic SVG + atmospheric ComfyUI backgrounds + unboxed radial-vignette cutaways.

## 4. Workspace Organization
- `.agents/` — Skills & rules
- `video-engine/` — Remotion engine (`src/animations/`, `src/components/`, `src/projects/<NNN>-<slug>/`, `src/archive/`, `public/<slug>/`)
- `scripts/` — TTS, captions, ComfyUI, audio mixing, and Windows setup automation
- `tools/` & `assets/` — ComfyUI + shared asset/model library (`assets/assets-manifest.json`)
- `templates/short-project-template/` — Reusable template for every new Short
- `projects/` — Sequential Short project folders (`crocodile-hidden-abilities` baseline `001`, `002-...`, etc.)
- `exports/` — Approved final videos only
- `archive/` — Completed development smoke tests (`archive/projects/`)
- `production/` — Editorial ideas, queue statuses, channel style, publishing & performance logs
- `docs/` — Setup and recovery guides (`docs/SETUP_AND_RECOVERY.md`)

## 5. How to Create, Revise, Approve, and Restore

### Create a New Short
Prompt Antigravity naturally or with `/create-short`:
> *Create a 40-second animated Short explaining [science topic] using our approved workflow.*

Antigravity automatically updates `production/production-queue.json`, runs research, scripts with `narration-direction`, generates `am_fenrir` audio + Whisper captions, animates in `video-engine/`, mixes sound, renders and visually inspects frames + `ffprobe`, and delivers `review.mp4` (`Awaiting approval`).

### Revise a Short
Request targeted changes (e.g., *"Adjust the third scene label size and regenerate narration pace"*). Revisions render as `review-v2.mp4`, `review-v3.mp4`, preserving prior review files.

### Approve & Export
Reply: *"Approve [project/version] and save to exports."* Antigravity copies the approved render into `exports/<NNN>-<slug>-<version>.mp4` without overwriting prior exports and marks the project `Approved` in `production/`.

### Restore Environment
See `docs/SETUP_AND_RECOVERY.md` and run `scripts\setup_windows.ps1`.
