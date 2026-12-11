---
name: voice-production
description: Generate natural local offline English narration with Chatterbox-Turbo-ONNX Q8 using the approved Michael voice reference (primary offline storyteller, CPU), with Kokoro am_michael, Piper, or Edge TTS fallbacks, loudness normalization, caching, and duration measurement.
---

# Voice Production (Chatterbox Michael Primary · Kokoro Michael Fallback)

Use this skill during Stage 5 (Voice Production) via `.\.venv\Scripts\python.exe scripts\voice_pipeline.py`.

## Primary Engine: Chatterbox-Turbo-ONNX `q8` (`Chatterbox Michael`)
- **Runtime:** Isolated Python 3.12 virtual environment `.venv-chatterbox` (`CPUExecutionProvider`, `~1.9 GB` system RAM, leaves RTX 3050 4 GB VRAM free for ComfyUI).
- **Models & Licensing:** `ResembleAI/chatterbox-turbo-ONNX` (`assets/models/chatterbox-turbo-onnx/`, **MIT** license). Permanent voice reference `assets/voice-samples/chatterbox_michael_ref.wav` (`8.0s` prompt derived from **Apache-2.0** Kokoro `am_michael`, commercial use permitted). Never clone unconsented creators or celebrities.
- **Caching & Reproducibility:** Deterministic greedy decoding + SHA-256 per-block disk cache (`assets/voice-samples/.chatterbox_cache/`). Keep coherent 2–3 block structure in `narration-direction.json`; trim leading/trailing dead air and preserve natural speech character (`~160–175 WPM` target, using only gentle pitch-preserving `atempo` `<= 1.07x` if needed).
- **Standard Command (with automatic Kokoro `am_michael` fallback + Whisper pronunciation check):**
  ```powershell
  .\.venv\Scripts\python.exe scripts\voice_pipeline.py chatterbox --direction-json projects\<slug>\narration-direction.json --name narration --out-dir video-engine\public\<slug> --normalize --captions
  ```

## Fallback Engine 1: Kokoro-82M (`am_michael` on CPU)
- **Runtime & Licensing:** `.venv-kokoro` (`assets/models/kokoro/`, **Apache-2.0** weights, MIT `kokoro-onnx`). Approved fast fallback when Chatterbox CPU runtime is unavailable (`--fallback-kokoro` runs automatically on Chatterbox failure).
```powershell
.\.venv\Scripts\python.exe scripts\voice_pipeline.py kokoro --direction-json projects\<slug>\narration-direction.json --voice am_michael --name narration --out-dir video-engine\public\<slug> --normalize --captions
```

## Fallback Engine 2: OHF-Voice Piper (Offline)
- **Voice Model:** `assets/models/piper/en_US-libritts_r-medium.onnx` (**CC BY 4.0** — commercial use permitted). Never use non-commercial `lessac` or `ryan`.

## Non-Commercial Cloud Reference Only: Edge TTS
- `edge-tts` calls Microsoft Edge's consumer Read Aloud endpoint without a commercial ToS grant; use only for internal prototyping, never for commercial **UnknownEnergy** releases unless covered by paid Azure AI Speech.

## Timing & Pronunciation Rule
Verify `ffprobe` duration, natural WPM, and Whisper pronunciation check output (`reconciled` count), recalculate scene timings, and update captions whenever narration changes.
