# Environment Verification Report

Verified on **2026-12-10** inside `c:\Users\ashek\Videos\Viral Reel Studio`.

## Hardware
- **OS:** Windows 11
- **CPU:** 13th Gen Intel(R) Core(TM) i5-13450HX (16 cores)
- **GPU:** NVIDIA GeForce RTX 3050 Laptop GPU (4094 MiB VRAM, Driver 617.71 / CUDA 13.4)
- **RAM:** 15.7 GB total
- **Storage (`C:`):** `125.43 GB` free (`349.29 GB` used after full installation of Remotion, HyperFrames, ComfyUI, CUDA PyTorch, SD 1.5, LoRA, ControlNet, RealESRGAN, Piper, and Whisper)

## Core Tools & Runtimes

| Tool | Verified Version | Executable / Location |
|---|---|---|
| **Node.js** | `v24.19.0` | `node` (system PATH) |
| **npm** | `11.17.0` | `npm` (system PATH) |
| **Python (Primary)** | `3.14.7` | `C:\Python314\python.exe` · `.venv\Scripts\python.exe` |
| **Python (ComfyUI)** | `3.12.16` | `tools\ComfyUI\.venv\Scripts\python.exe` (via `uv`) |
| **Python (Kokoro TTS)** | `3.12.16` | `.venv-kokoro\Scripts\python.exe` (via `uv`, isolated CPU runtime) |
| **Python (Chatterbox TTS)** | `3.12.16` | `.venv-chatterbox\Scripts\python.exe` (via `uv`, isolated CPU ONNX runtime) |
| **uv** | `0.13.13` | `uv` (system PATH) |
| **Git** | `2.55.0.windows.5` | `git` (system PATH) |
| **FFmpeg** | `9.0.2-full_build-www.gyan.dev` | `C:\Users\ashek\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg.Shared_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-full_build-shared\bin\ffmpeg.exe` (`libx264`, `h264_nvenc`, `hevc_nvenc`, `aac`) |
| **FFprobe** | `9.0.2-full_build-www.gyan.dev` | `ffprobe.exe` (same WinGet directory) |

## Video, 3D, AI Art, Voice & Caption Engines

| Component | Status / Version | Location |
|---|---|---|
| **Remotion (Primary)** | `4.0.549` (`@remotion/cli`, `@remotion/media`, `@remotion/captions`, `@remotion/three`, `@remotion/shapes`) | `video-engine/` |
| **Three.js / R3F** | Installed (`three`, `@types/three`, `@react-three/fiber`) | `video-engine/node_modules/` |
| **HyperFrames (Alternative)** | `0.10.28` + `chrome-headless-shell 158.0.8127.107` | `node_modules/hyperframes/` · `C:\Users\ashek\.cache\hyperframes\chrome\...` |
| **ComfyUI** | `0.47.0` (`torch 2.11.0+cu128`, `--lowvram`) | `tools/ComfyUI/` (`scripts/comfy_pipeline.py`) |
| **SD 1.5 Checkpoint** | `DreamShaper_8_pruned.safetensors` (`1.99 GiB`, CreativeML Open RAIL-M) | `assets/models/checkpoints/` |
| **SD 1.5 LoRA** | `StoryBookRedmond15-KidsRedmAF-KidsBook.safetensors` (`26.0 MiB`) | `assets/models/loras/` |
| **SD 1.5 ControlNet** | `control_v11p_sd15_canny_fp16.safetensors` (`689.1 MiB`, CreativeML Open RAIL-M) | `assets/models/controlnet/` |
| **Upscaler** | `RealESRGAN_x4plus_anime_6B.pth` (`17.1 MiB`, BSD-3-Clause) | `assets/models/upscale_models/` |
| **Background Removal** | `rembg 2.0.91` (`onnxruntime 1.32.0`, `u2net.onnx`) | `tools/ComfyUI/.venv` · `assets/models/rembg/` |
| **Chatterbox-Turbo ONNX (Primary Offline)** | `ResembleAI/chatterbox-turbo-ONNX` (`q8`, **MIT**, CPU `CPUExecutionProvider`) | `.venv-chatterbox` · `assets/models/chatterbox-turbo-onnx/` (`~1.07 GB`) · `scripts/chatterbox_tts.py` |
| **Kokoro-82M TTS (Offline Fallback)** | `kokoro-onnx 0.6.1` (`kokoro-v1.0.onnx` + `voices-v1.0.bin`, **Apache-2.0**, CPU `CPUExecutionProvider`) | `.venv-kokoro` · `assets/models/kokoro/` · `scripts/kokoro_tts.py` (`am_michael` fallback) |
| **Piper TTS (Offline Fallback)** | `piper-tts 1.9.0` + `en_US-libritts_r-medium` (**CC BY 4.0**) | `.venv` · `assets/models/piper/` |
| **Edge TTS (Cloud Fallback)** | `edge-tts 7.4.2` | `.venv` |
| **Whisper (`whisper.cpp`)** | `b5907` (`whisper-cli.exe`) | `C:\Users\ashek\AppData\Local\Programs\whisper-cpp\Release\whisper-cli.exe` & `C:\Users\ashek\.cache\hyperframes\whisper\whisper.cpp\build\bin\Release\whisper-cli.exe` |
| **Whisper (Python)** | `faster-whisper 1.2.1` | `.venv` (`scripts/voice_pipeline.py`) |

## Notes & Constraints
- **4 GB VRAM:** Run ComfyUI with `--lowvram` (already automated in `scripts/comfy_pipeline.py`) and run `rembg` on CPU `onnxruntime` to avoid VRAM contention.
- **16 GB RAM:** Keep Remotion render concurrency at `2` (`video-engine/remotion.config.ts`).
- **Not installed yet (optional):** Blender, Manim, SDXL, FLUX, and Wan/video models remain uninstalled by design.
