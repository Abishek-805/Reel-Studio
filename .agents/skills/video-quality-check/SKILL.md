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
   Extract representative frames (frame 0, every ~2–4s, and key transitions) via `npx remotion render/still` or `ffmpeg`, and inspect them with `read_file` to verify:
   - **Opening Hook & First Reveal:** Frame 0 launches directly into the surprising visual without intros; first reveal lands inside `0–3s`.
   - **Visual Pacing & Clarity:** Meaningful visual development every `1.5–3s` (no lingering static diagrams or bloated dashboard cards); labels `>= 22px` inside safe zones with zero collisions.
   - **Audio & Storytelling:** Chatterbox Michael (or approved fallback) sounds like a confident adult storyteller (`~160–175 WPM`, dead air trimmed, zero artificial pitch shifting), Whisper pronunciation passes, zero unnecessary repetition, and a crisp topic-specific ending.
5. **Write `projects/<NNN>-<slug>/quality-report.md`** summarizing technical, audio WPM/loudness, storytelling, scientific, and license checks before asking the user for approval (note creative standards are refined later via real retention metrics, never framed as viral guarantees).
