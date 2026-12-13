---
name: captions
description: Generate word-level caption timestamps using Whisper (faster-whisper / whisper-cli), reconcile spellings against the script, and render safe-zone kinetic captions.
---

# Captions & Script Reconciliation

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Use this skill during Stage 7 (Captions) for both Remotion and HyperFrames.

## Workflow
1. **Generate & Reconcile:**
   Run `scripts/voice_pipeline.py transcribe` (or pass `--captions` to `piper`), supplying `--script-file` so `difflib.SequenceMatcher` aligns any misheard scientific terms (e.g., *osteoderms*, *Crocodylus*) back to the exact script spelling while preserving word timestamps:
   ```powershell
   .\.venv\Scripts\python.exe scripts\voice_pipeline.py transcribe video-engine\public\<slug>\narration.wav --model small.en --language en --script-file projects\<slug>\script.txt
   ```
   Alternative CLI via HyperFrames (`whisper.cpp`):
   ```powershell
   npx hyperframes transcribe video-engine\public\<slug>\narration.wav --model small.en --to srt
   ```
2. **Outputs Produced:**
   - `*.captions.json` — Remotion `@remotion/captions` `Caption[]` format (used by `KineticCaptions.tsx`)
   - `*.srt` / `*.vtt` / `*.json` — Standard subtitle sidecars for `projects/<slug>/captions.srt` and HyperFrames
3. **Display Rules:**
   - Group into 3–5 words per phrase (`createTikTokStyleCaptions`).
   - Place inside `1080x1920` safe zones (`bottom: 340–420px`, `left >= 72px`, `right >= 170px`).
   - Visually verify captions against the rendered frames before approval.
