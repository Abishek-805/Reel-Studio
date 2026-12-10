---
name: create-short
description: End-to-end orchestrator skill for /create-short [topic] and natural-language requests to produce an original, researched, animated 1080x1920 science Short or Reel.
---

# Create Short — Autonomous Production Pipeline

Activate when the user invokes `/create-short [topic]` or asks to create an animated science Short / Instagram Reel.

## Output Target
- **Format:** `1080x1920` (9:16), `30 FPS`, H.264 MP4, AAC audio, `30–45s` duration.
- **Visual Direction:** Premium cinematic 2D & 2.5D vector animation (Remotion primary in `video-engine/`, HyperFrames alternative at workspace root).
- **Never publish automatically.** Always deliver `review.mp4` inside `projects/<slug>/` for user approval; only copy to `exports/` once approved.

## 11-Stage Resumable Pipeline
Save all artifacts under `projects/<slug>/` so any stage can resume independently:

1. **Research (`science-fact-check`):** Gather verified claims & authoritative URLs -> `projects/<slug>/research.md`.
2. **Creative Direction (`viral-research`, `visual-director`):** Pick strongest accurate hook & 40s retention arc.
3. **Script (`scriptwriter`):** Write 75–100 spoken words -> `projects/<slug>/script.md` + `script.txt`.
4. **Storyboard (`scriptwriter`):** Scene-by-scene spec -> `projects/<slug>/storyboard.json`.
5. **Voice Production (`voice-production`):** Synthesize natural local Kokoro-82M WAV with approved channel narrator `am_fenrir` (`kokoro-onnx` on CPU via `scripts/voice_pipeline.py kokoro`, with natural punctuation and pauses; Piper/Edge TTS as fallbacks) -> measure duration via `ffprobe` -> adjust script/timeline and recalculate scene frames if needed.
6. **Artwork & Animation Production (`comfyui-art`, `animation-2d`, `animation-3d`, `remotion-markup`):** Optionally generate upscaled parallax BG/MG/FG layers or character reference sheets via local ComfyUI SD 1.5 (`--lowvram`, cached & manifest-logged), then build polished, moderately detailed articulated organic SVG subjects, cohesive lighting/camera parallax, water/lighting effects, and shaded unboxed scientific cutaways in `video-engine/src/`.
7. **Captions (`captions`):** Transcribe & reconcile word timestamps -> `captions.srt` + `.captions.json`.
8. **Sound Design (`sound-design`):** Mix narration, subtle music, and synced SFX; update `projects/<slug>/assets-manifest.json`.
9. **Rendering (`remotion-render`):** Preview in Remotion Studio (`npm run dev`), render test frames / half-res check if needed, then full `1080x1920` with `--concurrency=2` -> `projects/<slug>/review.mp4`.
10. **Quality Control (`video-quality-check`):** Run `npm run lint`, `ffprobe`, and inspect extracted frames visually -> `projects/<slug>/quality-report.md`.
11. **Delivery:** Save `suggested-title.txt`, `suggested-description.txt`, `suggested-hashtags.txt` alongside `review.mp4`, report file paths, and ask the user for feedback or approval to copy to `exports/`.
