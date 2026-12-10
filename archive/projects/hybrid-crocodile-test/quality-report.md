# Hybrid Pipeline Quality Report — `CrocodileHybrid` vs `CrocodileSmoke`

## 1. Technical Validation (`ffprobe`)
- **Hybrid MP4 (`projects/hybrid-crocodile-test/review.mp4`):**
  - Video: `h264`, `1080x1920` (9:16), `30/1` FPS
  - Audio: `aac`, `48000 Hz`, stereo (Piper `en_US-libritts_r-medium`)
  - Duration: `5.013s` (`150` frames), Size: `~7.3 MB` (`7,297,269` bytes prior to leader-line fix; re-rendered cleanly at `7.3 MB`)
  - Render Concurrency: `2`

## 2. Visual Comparison: SVG-Only vs ComfyUI + Remotion Hybrid

| Aspect | `CrocodileSmoke` (SVG-Only) | `CrocodileHybrid` (ComfyUI + Remotion) |
|---|---|---|
| **Visual Detail** | Crisp flat/gradient vector shapes, clean silhouettes | Painterly storybook textures, detailed crocodile scales, rich misty cypress environment |
| **Articulation & Cutaways** | Full per-part SVG rigging (blinking slit eyes, individual teeth, nostril flare, tail wave) | Parallax 2.5D BG/MG/FG image motion + SVG waterline cutaway, ripples, and callouts |
| **Render Time (`150` frames)** | Faster (`~15–20s` render) | Slightly heavier (`~25–30s` render due to 1080x1920 PNG compositing) |
| **Best Use Case** | Anatomical cutaways, moving internal organs, diagrams, articulated side-views | Atmospheric wildlife environments, richly illustrated characters, cinematic establishing shots |

## 3. ComfyUI Features Verified on RTX 3050 (4 GB VRAM, `--lowvram`)
- **SD 1.5 + Style LoRA (`DreamShaper_8_pruned` + `StoryBookRedmond15`):** Verified (`bg_layer.png`, `mg_layer.png`, `fg_subject.png`).
- **RealESRGAN Upscaling (`RealESRGAN_x4plus_anime_6B.pth`):** Verified (`1080x1920` BG, `1280x1024` FG).
- **Local CPU Background Removal (`rembg` `u2net`):** Verified (`mg_layer.png`, `fg_subject.png` RGBA cutouts).
- **ControlNet Canny (`control_v11p_sd15_canny_fp16.safetensors`):** Verified (`assets/illustrations/crocodile_controlnet_test.png`).
- **Character Reference Sheet & SHA-256 Cache:** Verified (`crocodile_sheet.png` -> `[cache hit]`).
