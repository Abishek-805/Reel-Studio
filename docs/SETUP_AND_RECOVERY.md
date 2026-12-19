# Setup & Recovery Guide — Viral Reel Studio

## Approved V1.0 recovery

Use [Aiden](AIDEN.md) and the [studio contract](../STUDIO-PRODUCTION-CONTRACT.md). Restore the local .cache/qvoice model and win runtime from trusted backup using the hashes in production/voice-profile.json. Check production/local-audio-sha256.json against the local backup. Preserve the local Aiden audition files, video-engine/public, projects, exports, original field recordings and ComfyUI model directories. Also back up `references/external/master-animated-shorts/` privately offline alongside model/audio archives (verify `verification/sha256.txt`; excluded from Git and subject to `skill/LICENSE.md` non-redistribution terms). Run scripts/studio_tools/check_template.py. The active Python environments are .venv and tools/ComfyUI/.venv. Experimental virtual environments and the retired Hugging Face audition cache are outside production.

## Historical Ming recovery only

Restore the original local .cache/ming-local folder including venv, weights and the pinned runtime, plus assets/voice-samples/studio-calibration/ming-match.wav from trusted local backup. Git excludes models and audio. Match production/voice-profile.json and its file hashes. The audition used a written prompt and seed. New takes add the approved WAV and transcript for speaker conditioning. No fixed speaker ID or exact acoustic match is implied.

Run .venv/Scripts/python.exe scripts/voice_pipeline.py ming PROJECT after the first-watch review. On GPU failure close other GPU workloads and retry sequentially. After an interruption clear production.lock only after confirming the worker exited. Restore changed files from backup, never rewrite hashes to bypass validation. Preserve takes in separate version folders. Michael is archived in production/voice-michael-v1.json for historical records and explicit emergency approval only.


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

## Permanent workflow recovery

Read UNKNOWNENERGY-PRODUCTION-STANDARD.md and production/topic-to-post.md. Use production/voice-profile.json and confirm the local reference and graph hashes. No cloud narration or external review. Keep 006 rejected and preserve 003 and 008. Queue idea 007 was corrected into production 009.

Restore ignored media from the local archive before opening compositions. Git contains code and metadata only. For 009 reproduce dew.png using assets/assets-manifest.json entry comfy-dew-9ae8d1e9, DreamShaper 8, 576x960, 26 steps, seed 90421, no LoRA. Negative prompt is landscape, trees, river, horizon, sky, animals, insect, flower, text, letters, logo. Preserve the original dry and mixed WAVs, calibration samples and reference separately. A regenerated take needs alignment and new timing.

From root use .venv/Scripts/python.exe scripts/studio_tools/contract.py PROJECT for preflight, then append --render only with a new version or matching intact render. Stage evidence is atomic. After a failure, fix the named cause, keep previous media, choose fresh paths for partial outputs and run again. Use short.py qc into a fresh folder, performance.py on dry and mix, and review actual frames. Re-run unittest discovery under scripts/studio_tools after changes. No technical result can promote an export.

Optional Ming test is isolated under .cache/ming-local. Code c88c023ea6ccc08fd1e7a1d289cb6246c21deff1, weights ffd36ab5764c39c7e5565dfed66a3aeeced58ab9. Use pinned upstream requirements, Python 3.12 and torch/torchaudio 2.6.0+cu124. Use only local verified safetensors, offline mode and tokenizer remote code disabled. Do not use untrusted speaker pickle files. Calibration used FREEFORM en, seed 1895, no text normalization, max_decode_steps 400. This test is optional and never a silent fallback.
