---
name: voice-production
description: Generate natural local offline English narration with Kokoro-82M (primary, CPU via kokoro-onnx), OHF-Voice Piper TTS (offline fallback), or Edge TTS (cloud fallback), with loudness normalization and duration measurement.
---

# Voice Production (Kokoro-82M Primary · Piper & Edge TTS Fallbacks)

Use this skill during Stage 5 (Voice Production) via `.\.venv\Scripts\python.exe scripts\voice_pipeline.py`.

## Primary Engine: Kokoro-82M (`kokoro-onnx` on CPU)
- **Runtime:** Isolated Python 3.12 virtual environment `.venv-kokoro` (`ONNX_PROVIDER=CPUExecutionProvider`, leaves RTX 3050 VRAM free).
- **Models & Licensing:** `assets/models/kokoro/kokoro-v1.0.onnx` and `voices-v1.0.bin` (**Apache-2.0**, commercial use permitted; `kokoro-onnx` wrapper is **MIT**).
- **Selected Channel Narrator:** **`am_fenrir`** (energetic, engaging American male storytelling voice, approved by user).
- **Other Auditioned Voices:**
  - `am_michael` — Measured, calm documentary narration (American male)
  - `bm_george` — Natural-history documentary cadence (British male, auto-selects `en-gb`)
  - `af_heart` — Clear, conversational explainer tone (American female)
  - `am_onyx` — Deeper punchy delivery (American male)
- **Pacing & Direction (`narration-direction`):** Kokoro exposes speech `speed` (`0.94..1.05`), punctuation cadence, and inter-phrase pauses rather than emotion tags. Use `narration-direction.json` with `--direction-json` for subtle beat-by-beat pacing, avoiding artificial pitch shifting or pauses longer than `0.45s`.
- **Standard Command:**
  ```powershell
  .\.venv\Scripts\python.exe scripts\voice_pipeline.py kokoro --direction-json projects\<slug>\narration-direction.json --voice am_fenrir --name narration --out-dir video-engine\public\<slug> --normalize --captions
  ```
  (Or `--file projects\<slug>\script.txt --speed 1.0 --sentence-pause 0.28 --clause-pause 0.11` for plain text.)

## Fallback Engine 1: OHF-Voice Piper (Offline)
- **Default Voice Model:** `assets/models/piper/en_US-libritts_r-medium.onnx` (**CC BY 4.0** — commercial use permitted). Never use non-commercial `lessac` or `ryan`.
```powershell
.\.venv\Scripts\python.exe scripts\voice_pipeline.py piper --file projects\<slug>\script.txt --name narration --out-dir video-engine\public\<slug> --speed 1.05 --sentence-silence 0.22 --normalize --captions
```

## Fallback Engine 2: Edge TTS
```powershell
.\.venv\Scripts\python.exe scripts\voice_pipeline.py tts --file projects\<slug>\script.txt --voice en-US-AndrewNeural --name narration --out-dir video-engine\public\<slug> --normalize
```

## Timing Rule
Measure the generated audio duration via `ffprobe` (printed automatically by `voice_pipeline.py`), recalculate scene boundaries/timings, and regenerate caption alignment (`--captions`) whenever narration changes. Never clip narration mid-sentence.
