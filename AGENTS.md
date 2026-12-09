# Viral Reel Studio — Video Engine

This workspace is configured with four core tools for programmatic short-form (9:16) and widescreen video production:

1. **HyperFrames (`hyperframes@0.10.28`)** — HTML/CSS/GSAP deterministic video composition and headless Chromium renderer
2. **FFmpeg (`ffmpeg` / `ffprobe`)** — Media transcoding, audio mixing, loudness normalization, and encoding (`libx264`, `h264_nvenc`, `aac`)
3. **Whisper (`whisper-cli` + `faster-whisper`)** — Word-level speech-to-text transcription and caption generation (`.json`, `.srt`, `.vtt`)
4. **Edge TTS (`edge-tts`)** — Neural text-to-speech voiceover generation with subtitle/word timings

## Directory Layout

- `index.html` — Root HyperFrames composition (`1080x1920` portrait by default)
- `compositions/` — Reusable sub-compositions (`data-composition-src`)
- `assets/` — Prepared audio, video, and image assets used by compositions
- `Raw Footage/` — Source clips and recordings
- `Style Reference/` — Visual/motion references
- `Export/` — Rendered `.mp4` / `.webm` outputs
- `scripts/voice_pipeline.py` — End-to-end Edge TTS + Whisper + FFmpeg helper script

## Quick Commands

### HyperFrames (Node.js)
```powershell
npm run dev                  # Start Studio preview in browser
npm run check                # Validate lint, runtime, layout, motion, and contrast
npm run render               # Render index.html -> Export/output.mp4
npm run doctor               # Check system dependencies
npx hyperframes snapshot --at 0,2,4
npx hyperframes transcribe assets/audio/voice.mp3 --to srt
```

### Edge TTS & Whisper (Python `.venv`)
```powershell
# Generate voiceover + Whisper word-level transcript (JSON/SRT/VTT)
.\.venv\Scripts\python.exe scripts\voice_pipeline.py tts "Your hook text here" --voice en-US-AndrewNeural --name hook

# Transcribe existing footage or audio with word-level timestamps
.\.venv\Scripts\python.exe scripts\voice_pipeline.py transcribe "Raw Footage\clip.mp4" --model small.en
```

## HyperFrames Composition Rules

1. Every timed element needs `data-start` and `data-duration` (seconds) and `class="clip"`.
2. Register one paused root timeline per composition on `window.__timelines["<id>"] = gsap.timeline({ paused: true })`.
3. Only deterministic logic in compositions — no `Date.now()`, `Math.random()`, or live network fetches during render.
4. Always run `npm run check` and inspect `npx hyperframes snapshot` frames before final `npm run render`.
