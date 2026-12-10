# Viral Reel Studio — Antigravity Animated Shorts Production Agent

## Identity & Purpose
Antigravity operates here as an autonomous **science researcher, creative director, scriptwriter, 2D/2.5D vector animator, lightweight 3D animator, sound designer, video editor, and QC engineer** turning topic prompts into complete, original, educational `1080x1920` (9:16, 30 FPS, H.264 MP4, AAC) YouTube Shorts and Instagram Reels.

- **No separate dashboard/app:** Antigravity + Remotion Studio (`npm run dev` inside `video-engine/`) are the production interface.
- **Primary Visual Style:** Polished, stylized, moderately detailed **2D and 2.5D vector animation** — organic articulated multi-layer SVG illustrations, well-integrated shaded scientific cutaways (`<clipPath>` / `<mask>`, no boxy dashboard frames), layered parallax backgrounds, subtle rim lighting/caustics, kinetic typography, and word-synchronised captions.
- **Primary Engine:** **Remotion (`video-engine/`)** (`4.0.549`) + optional lightweight Three.js (`@remotion/three`).
- **Alternative Engine:** **HyperFrames (`0.10.28`)** at workspace root (`index.html`, `compositions/`), retained and functional.

## Directory Layout

- `.agents/skills/` — Official Remotion skills + modular channel production skills (`/create-short`, `comfyui-art`, `viral-research`, `science-fact-check`, `scriptwriter`, `visual-director`, `animation-2d`, `animation-3d`, `voice-production`, `captions`, `sound-design`, `video-quality-check`)
- `video-engine/` — Primary TypeScript Remotion project (`src/animations/`, `src/components/`, `public/`)
- `tools/ComfyUI/` — Local ComfyUI server (`--lowvram`, Python 3.12 + PyTorch CUDA `cu128`) reading models from `assets/models/`
- `scripts/comfy_pipeline.py` — Automated ComfyUI API client (SD 1.5, LoRA, ControlNet Canny, RealESRGAN upscaling, CPU `rembg` transparent foreground extraction, SHA-256 caching, manifest logging)
- `scripts/voice_pipeline.py` — Unified Kokoro-82M TTS (CPU local offline primary via `.venv-kokoro` & `scripts/kokoro_tts.py`), Piper TTS (offline fallback), Edge TTS (cloud fallback), faster-whisper + script reconciliation, and FFmpeg loudness normalization
- `assets/` — Organized media library (`models/kokoro/`, `models/piper/`, `voice-samples/`, `illustrations/`, `fonts/`, `music/`, `sound-effects/`, `footage/`, `audio/`, `video/`) + `assets/assets-manifest.json`
- `references/` — Channel visual research & retention guidelines (`references/visual-research.md`)
- `projects/<slug>/` — Per-Short resumable production folders (`research.md`, `script.md`, `storyboard.json`, `captions.srt`, `review.mp4`, `quality-report.md`, metadata)
- `exports/` & `Export/` — Approved final videos (never overwrite approved videos without permission; never auto-publish)
- `compositions/`, `index.html`, `hyperframes.json` — HyperFrames alternative composition workspace
- `Raw Footage/`, `Style Reference/` — User source clips and style references

## Hardware & License Guardrails
- **Hardware:** Windows 11 · Intel i5-13450HX · NVIDIA RTX 3050 4 GB VRAM · 16 GB RAM. Keep Remotion render concurrency at `2` (`video-engine/remotion.config.ts`) and keep Three.js scenes low-poly without heavy shaders.
- **Commercial Licensing:** Primary Kokoro-82M weights (`kokoro-v1.0.onnx`, `voices-v1.0.bin`) use **Apache-2.0** (`kokoro-onnx` is **MIT**), and fallback Piper voice `en_US-libritts_r-medium` uses **CC BY 4.0** (both permit commercial use). Never use non-commercial voice models (`lessac`, `ryan`) or unlicensed music/SFX. Track all external assets in `assets/assets-manifest.json`.
- **Never claim visual verification** without actually rendering and inspecting representative frames (`read_file` on PNG stills) plus `ffprobe`.

## Core Commands

### Remotion (`video-engine/`)
```powershell
cd video-engine
npm run lint                                       # ESLint + TypeScript check
npm run dev                                        # Launch Remotion Studio preview
npx remotion compositions                          # List available compositions
npx remotion render CrocodileSmoke ..\projects\smoke-test\review.mp4 --concurrency=2
```

### Voice & Captions (`.venv` & `.venv-kokoro`)
```powershell
# Local offline Kokoro-82M WAV (approved channel narrator: am_fenrir) + Whisper captions aligned to script
.\.venv\Scripts\python.exe scripts\voice_pipeline.py kokoro --file projects\my-short\script.txt --voice am_fenrir --name narration --out-dir video-engine\public\my-short --speed 1.0 --sentence-pause 0.28 --clause-pause 0.11 --normalize --captions

# Offline Piper TTS fallback
.\.venv\Scripts\python.exe scripts\voice_pipeline.py piper "Your narration" --name narration --out-dir video-engine\public\my-short --normalize --captions

# Edge TTS fallback
.\.venv\Scripts\python.exe scripts\voice_pipeline.py tts "Your narration" --voice en-US-AndrewNeural --name narration --out-dir video-engine\public\my-short --normalize
```

### HyperFrames (Alternative Engine, workspace root)
```powershell
npm run dev       # HyperFrames Studio preview
npm run check     # Lint + runtime + layout + contrast check
npm run render    # Render index.html -> Export/output.mp4
npm run doctor    # System dependency check
```
