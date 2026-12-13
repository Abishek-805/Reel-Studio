---
name: comfyui-art
description: Generate lightweight SD 1.5 illustrations, LoRA style-consistent artwork, ControlNet-guided poses, character sheets, upscaled layers, and transparent foreground cutouts via local ComfyUI API (optimized for 4 GB VRAM).
---

# ComfyUI Hybrid Art Pipeline (4 GB VRAM Optimized)

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Use this skill during Stage 6 (Animation Production) whenever bespoke painterly/illustrated backgrounds, textures, character reference sheets, or separated foreground/midground/background layers enrich a Remotion or HyperFrames Short.

**Rule:** Use ComfyUI to elevate visual artwork quality — **never** to replace real animation. Every generated layer must still be animated in Remotion/HyperFrames (parallax camera movement, articulated SVG overlays, water ripples, lighting/caustics, cutaways, kinetic captions).

## Local Stack (`tools/ComfyUI/` & `assets/models/`)
- **Server:** `tools\ComfyUI\.venv\Scripts\python.exe tools\ComfyUI\main.py --lowvram --preview-method auto --listen 127.0.0.1 --port 8188`
- **Base Checkpoint (SD 1.5 fp16):** `assets/models/checkpoints/DreamShaper_8_pruned.safetensors` (CreativeML Open RAIL-M)
- **Style LoRA:** `assets/models/loras/StoryBookRedmond15-KidsRedmAF-KidsBook.safetensors` (trigger: `KidsRedmAF`)
- **ControlNet (SD 1.5 fp16):** `assets/models/controlnet/control_v11p_sd15_canny_fp16.safetensors`
- **Memory-Efficient Upscaler:** `assets/models/upscale_models/RealESRGAN_x4plus_anime_6B.pth`
- **Local Background Removal:** `rembg` (CPU `onnxruntime` so it never contends with SD 1.5 in 4 GB VRAM)

## Hardware Guardrails (RTX 3050 4 GB VRAM · 16 GB RAM)
- Always run ComfyUI with `--lowvram`.
- Keep base generation resolution modest (`512x768`, `576x1024`, or `512x512`) and upscale cleanly via `RealESRGAN_x4plus_anime_6B.pth` + `ImageScale` to target `1080x1920` / sprite dimensions.
- Avoid SDXL, FLUX, or video diffusion models unless explicitly testing later.

## Automation Script (`scripts/comfy_pipeline.py`)
```powershell
# Generate a single upscaled, transparent foreground sprite
tools\ComfyUI\.venv\Scripts\python.exe scripts\comfy_pipeline.py generate "detailed illustrated Nile crocodile emerging from swamp water, side view, clean dark teal background" --lora --upscale --remove-bg --out video-engine\public\<slug>\crocodile_fg.png

# Generate coordinated FG/MG/BG parallax layers for Remotion
tools\ComfyUI\.venv\Scripts\python.exe scripts\comfy_pipeline.py parallax-layers --subject "Nile crocodile emerging" --environment "misty twilight cypress swamp" --out-dir video-engine\public\<slug>

# Generate a character reference sheet with locked seed
tools\ComfyUI\.venv\Scripts\python.exe scripts\comfy_pipeline.py character-sheet "armored green Nile crocodile character" --seed 42101 --out assets\illustrations\<slug>_sheet.png
```

## Caching & Licensing
- `scripts/comfy_pipeline.py` hashes prompt + seed + model + LoRA + ControlNet + flags (`SHA-256`) and returns cached assets automatically.
- Every generated asset is logged with model/license metadata in `assets/assets-manifest.json`.
