# Setup & Recovery Guide — Viral Reel Studio

## 1. Verified Runtime Versions (Windows 11 · i5-13450HX · RTX 3050 4 GB · 16 GB RAM)
- **Node.js / npm:** `v24.19.0` / `11.17.0`
- **Remotion (`video-engine/`):** `4.0.549` (`@remotion/cli`, `@remotion/media`, `@remotion/captions`, `@remotion/three`, `@remotion/shapes`) + `three` / `@react-three/fiber`
- **HyperFrames (root alternative):** `0.10.28` + `chrome-headless-shell 158.0.8127.107`
- **FFmpeg / FFprobe:** `9.0.2-full_build-www.gyan.dev`
- **Whisper:** `whisper.cpp b5907` (`whisper-cli.exe`) + `faster-whisper 1.2.1`
- **Python Environments (`uv 0.13.13`):**
  - `.venv` (Python `3.14.7`): `faster-whisper==1.2.1`, `piper-tts==1.9.0`, `edge-tts==7.4.2`, `numpy==2.5.5`, `truststore==0.10.5` (full list in `requirements.txt`)
  - `.venv-kokoro` (Python `3.12.16`, CPU): `kokoro-onnx==0.6.1`, `soundfile==0.14.0`, `onnxruntime==1.32.0`, `espeakng-loader==0.2.4`, `phonemizer==3.6.0`, `numpy==2.5.5`, `truststore==0.10.5`
  - `.venv-chatterbox` (Python `3.12.16`, CPU): `onnxruntime==1.32.0`, `transformers==5.27.0`, `huggingface-hub==2.7.0`, `librosa==1.0.1`, `soundfile==0.14.0`, `numpy==2.5.5`, `tqdm==4.70.1`, `truststore==0.10.5`
  - `tools/ComfyUI/.venv` (Python `3.12.16`): ComfyUI `0.47.0`, `torch 2.11.0+cu128`, `rembg 2.0.91` (`--lowvram`)

## 2. Model Weights, Sources & Licenses (Not Tracked in Git)
Download into `assets/models/` when setting up a fresh machine:

| Asset | Local Path | Source URL | License |
| :--- | :--- | :--- | :--- |
| **Chatterbox-Turbo ONNX (`q8`)** | `assets/models/chatterbox-turbo-onnx/onnx/*_quantized.onnx*` | `https://huggingface.co/ResembleAI/chatterbox-turbo-ONNX` | **MIT** (speaker prompt `chatterbox_michael_ref.wav` from **Apache-2.0** Kokoro `am_michael`) |
| **Kokoro-82M ONNX & Voices** | `assets/models/kokoro/kokoro-v1.0.onnx`, `voices-v1.0.bin` | `https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0` | **Apache-2.0** (wrapper: MIT) |
| **Piper Offline Voice** | `assets/models/piper/en_US-libritts_r-medium.onnx` | `https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/libritts_r/medium` | **CC BY 4.0** |
| **DreamShaper 8 (SD 1.5)** | `assets/models/checkpoints/DreamShaper_8_pruned.safetensors` | `https://huggingface.co/Lykon/DreamShaper` | **CreativeML Open RAIL-M** |
| **StoryBookRedmond LoRA** | `assets/models/loras/StoryBookRedmond15-KidsRedmAF-KidsBook.safetensors` | `https://huggingface.co/artificialguybr/storybookredmond-1-5-version-storybook-kids-lora-style-for-sd-1-5` | Bespoke LoRA Trained License |
| **SD 1.5 Canny ControlNet** | `assets/models/controlnet/control_v11p_sd15_canny_fp16.safetensors` | `https://huggingface.co/comfyanonymous/ControlNet-v1-1_fp16_safetensors` | **CreativeML Open RAIL-M** |
| **RealESRGAN Anime 4x** | `assets/models/upscale_models/RealESRGAN_x4plus_anime_6B.pth` | `https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.2.4` | **BSD-3-Clause** |

## 3. Clean Machine Restore Steps
1. Install Node.js LTS, Python 3.12 + 3.14, Git, `uv`, and FFmpeg.
2. Clone the repository: `git -c http.sslBackend=openssl clone https://github.com/Abishek-805/Reel-Studio.git`
3. Run the Windows bootstrap script:
   ```powershell
   powershell -ExecutionPolicy Bypass -File scripts\setup_windows.ps1
   ```
4. Re-download the model weights listed in Section 2 into `assets/models/`.
5. For Windows Git SSL issues behind SChannel proxies, use `-c http.sslBackend=openssl`; in Python scripts on locked-down networks, use `truststore.inject_into_ssl()`.
