---
name: video-quality-check
description: Run technical (FFprobe), visual (rendered still inspection), audio, scientific, and safe-zone quality control before delivering any rendered MP4.
---

# Video Quality Control & Verification

Use this skill during Stage 9 (Rendering) and Stage 10 (Quality Control).

## Mandatory Verification Gate
Never declare a video verified or complete until ALL of the following pass:
1. **TypeScript & Lint Check:**
   - Remotion: `cd video-engine && npm run lint`
   - HyperFrames (if used): `npm run check`
2. **Preview & Resource-Safe Render:**
   - Render with `--concurrency=2` (for 16 GB RAM / RTX 3050 4 GB VRAM).
   - Start with a low-res preview (`--scale=0.5`) if iterating on long 40s compositions, then render full `1080x1920` H.264 MP4 (`--codec=h264`).
3. **FFprobe Technical Check:**
   Verify `codec_name=h264`, `width=1080`, `height=1920`, `r_frame_rate=30/1`, `aac` audio stream, and expected duration:
   ```powershell
   ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate -show_entries format=duration -of default=noprint_wrappers=1 projects\<slug>\review.mp4
   ```
4. **Visual Frame Inspection:**
   Extract representative frames (frame 0, 25%, 50%, 75%, end, and key transitions) via `npx remotion render ... --frames=...` or `ffmpeg`, and inspect them with `read_file` to verify:
   - Frame 0 is visually engaging (not blank)
   - No clipped/overlapping text or safe-zone collisions
   - Visuals accurately demonstrate the narration
5. **Write `projects/<slug>/quality-report.md`** summarizing all checks before asking the user for approval.
