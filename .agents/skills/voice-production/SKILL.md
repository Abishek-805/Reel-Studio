---
name: voice-production
description: Generate local offline English narration with OHF-Voice Piper TTS (primary) or Edge TTS (fallback), with loudness normalization and duration measurement.
---

# Voice Production (Piper Primary · Edge TTS Fallback)

Use this skill during Stage 5 (Voice Production) via `.\.venv\Scripts\python.exe scripts\voice_pipeline.py`.

## Primary Engine: OHF-Voice Piper (Local & Offline)
- **Default Voice Model:** `assets/models/piper/en_US-libritts_r-medium.onnx` (OpenSLR 141 LibriTTS-R, **CC BY 4.0** — commercial use permitted).
- **Avoid Non-Commercial Voices:** Never use `lessac` (Blizzard 2013 research-only) or `ryan` (CC BY-NC-SA) for commercial/monetized videos.
- **Command:**
  ```powershell
  .\.venv\Scripts\python.exe scripts\voice_pipeline.py piper --file projects\<slug>\script.txt --name narration --out-dir video-engine\public\<slug> --speed 1.05 --sentence-silence 0.22 --normalize --captions
  ```

## Fallback Engine: Edge TTS
Use only when a different neural voice style is explicitly requested:
```powershell
.\.venv\Scripts\python.exe scripts\voice_pipeline.py tts --file projects\<slug>\script.txt --voice en-US-AndrewNeural --name narration --out-dir video-engine\public\<slug> --normalize
```

## Timing Rule
Measure the generated audio duration via `ffprobe` (printed automatically by `voice_pipeline.py`) and adjust the composition's `durationInFrames` or script length to fit 30–45s. Never clip narration mid-sentence.
