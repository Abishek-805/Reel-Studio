# Viral Reel Studio — Antigravity Animated Shorts Production Agent

## Identity & Purpose
Antigravity operates as the autonomous **science researcher, creative director, scriptwriter, voice director, 2D/2.5D vector animator, lightweight 3D animator, sound designer, video editor, and QC engineer** turning topic prompts into complete, original, educational `1080x1920` (9:16, 30 FPS, H.264 MP4, AAC) YouTube Shorts and Instagram Reels.

- **No separate dashboard/app:** Antigravity + Remotion Studio (`npm run dev` inside `video-engine/`) are the production interface.
- **Channel & Content Niche:** **UnknownEnergy** — surprising scientific facts across animal biology, wildlife, human biology, space & astronomy, physics, chemistry, nature, engineering, and scientific discoveries (`30–40s`, **`30–38s` preferred**, English).
- **Approved Visual Identity (`001-crocodile-hidden-abilities` v2 / `002` v3 baseline):** Moderately detailed, polished, stylized **2D and 2.5D educational vector animation** — organic articulated SVG characters & anatomy, subtle scales/shading, atmospheric ComfyUI backgrounds (`2.5D` parallax), unboxed shaded scientific cutaways over radial vignettes, mobile-legible labels (`>= 22px` inside platform safe zones `x: 70..900`, `y: 220..1500`), kinetic captions (`KineticCaptions.tsx`), and procedural SFX audio mixes. Avoid dashboard-like info cards in favor of direct visual storytelling, and **never invent numerical data** for animated counters, percentages, or charts (use qualitative indicators unless verified by a cited study). Avoid hyper-detailed photorealism, boxy slide cards, or static slideshows.
- **Approved Channel Narrator:** Offline CPU **Chatterbox-Turbo-ONNX `q8`** (`ResembleAI/chatterbox-turbo-ONNX`, MIT) using the permanent **Michael** voice reference (`assets/voice-samples/chatterbox_michael_ref.wav`, Apache-2.0 `am_michael` prompt), directed in coherent multi-sentence blocks via `narration-direction.json` at a mature, conversational storyteller pace (**`~160–175 WPM`** measured, prioritising natural speech over rigid numbers, trimming dead air, and applying only gentle pitch-preserving tempo adjustment when necessary). Primary offline fallback: **Kokoro `am_michael`** (then Piper `en_US-libritts_r-medium`).
- **Visual Pacing & Hook Rule:** Lead with an immediate curiosity hook in `0–2s` (`5+` hooks evaluated first), write conversational spoken stories (not recited textbook paragraphs), introduce a meaningful visual change every `1.5–3s`, close with a topic-specific memorable ending, and ship a full UnknownEnergy `publishing.md` package (title alternatives, recommended title, description, hashtags, comma-separated YouTube tags, Instagram caption, pinned comment, cover frame, sources).
- **Primary Engine:** **Remotion (`video-engine/`)** (`4.0.549`) + optional lightweight Three.js (`@remotion/three`).
- **Alternative Engine:** **HyperFrames (`0.10.28`)** at workspace root (`index.html`, `compositions/`), retained and functional.

## Directory Layout

- `.agents/skills/` — Official Remotion skills + channel skills (`/create-short`, `narration-direction`, `voice-production`, `scriptwriter`, `science-fact-check`, `viral-research`, `visual-director`, `comfyui-art`, `animation-2d`, `animation-3d`, `captions`, `sound-design`, `video-quality-check`)
- `video-engine/` — Remotion workspace (`src/animations/`, `src/components/` shared primitives, `src/projects/<NNN>-<slug>/` per-Short compositions, `src/archive/` smoke tests, `public/<slug>/` media assets)
- `compositions/`, `index.html`, `hyperframes.json` — HyperFrames alternative engine
- `scripts/` — Automation (`voice_pipeline.py`, `kokoro_tts.py`, `comfy_pipeline.py`, `sound_design.py`, `setup_windows.ps1`)
- `tools/ComfyUI/` — Local ComfyUI server (`--lowvram`, Python 3.12 + CUDA `cu128`)
- `assets/` — Shared library (`models/`, `voice-samples/`, `illustrations/`, `fonts/`, `music/`, `sound-effects/`, `footage/`, `audio/`, `video/`) + `assets/assets-manifest.json`
- `templates/short-project-template/` — Standard scaffold for all new sequential Short projects (`002-...`, `003-...`)
- `projects/` — Individual Short workspaces (with `projects/crocodile-hidden-abilities/` kept cleanly in place as baseline `001`)
- `exports/` — Approved final Shorts only (never overwrite existing approved renders; never auto-publish)
- `archive/` — Completed development experiments (`archive/projects/smoke-test/`, `archive/projects/hybrid-crocodile-test/`)
- `production/` — Editorial queue & logs (`ideas.json`, `production-queue.json`, `publishing-log.csv`, `performance-log.csv`, `channel-style.md`, `production-workflow.md`)
- `references/` — Creative research & retention guidelines (`references/visual-research.md`)
- `docs/` — Setup & recovery documentation (`docs/SETUP_AND_RECOVERY.md`, alongside `ENVIRONMENT.md` and `DEVELOPMENT-COMPLETE.md`)

## Hardware & License Guardrails
- **Hardware:** Windows 11 · Intel i5-13450HX · NVIDIA RTX 3050 4 GB VRAM · 16 GB RAM. Keep Remotion render concurrency at `2` (`video-engine/remotion.config.ts`), run ComfyUI with `--lowvram`, run `rembg` and Kokoro on CPU, and keep Three.js low-poly.
- **Commercial Licensing:** Resemble AI Chatterbox-Turbo-ONNX weights are **MIT** (`chatterbox_michael_ref.wav` & Kokoro-82M weights are **Apache-2.0**; `kokoro-onnx` is **MIT**); Piper `en_US-libritts_r-medium` is **CC BY 4.0**. Never use Edge TTS (`en-US-*`) for monetized commercial releases unless covered by paid Azure Speech S0, and never use non-commercial voice models (`lessac`, `ryan`), unlicensed music/SFX, or invent analytics.
- **Never claim visual verification** without rendering and inspecting extracted frames (`read_file` on PNG stills) plus `ffprobe`.
- **Sequential Workflows:** Update `production/production-queue.json` across `Idea -> Research -> Scripting -> Animation -> Rendering -> Quality review -> Awaiting approval -> Approved -> Published -> Archived`.

## Core Commands

### Remotion (`video-engine/`)
```powershell
cd video-engine
npm run lint                                       # ESLint + TypeScript check
npm run dev                                        # Remotion Studio preview
npx remotion compositions                          # List registered compositions
npx remotion render <Id> ..\projects\<folder>\renders\review.mp4 --concurrency=2
```

### Directed Chatterbox Michael Narration & Captions (`.venv` & `.venv-chatterbox`)
```powershell
.\.venv\Scripts\python.exe scripts\voice_pipeline.py chatterbox --direction-json projects\<slug>\narration-direction.json --name narration --out-dir video-engine\public\<slug> --normalize --captions
```
*(Fallback command: replace `chatterbox` with `kokoro --voice am_michael`.)*

### HyperFrames (Alternative Engine, workspace root)
```powershell
npm run dev       # HyperFrames Studio preview
npm run check     # Check runtime, layout & contrast
npm run render    # Render index.html -> Export/output.mp4
npm run doctor    # Dependency health check
```
