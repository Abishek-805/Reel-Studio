---
name: voice-production
description: Synthesize and verify local offline edutainment narration (Kokoro-82M Apache-2.0, Chatterbox-Turbo-ONNX MIT, or Piper CC BY 4.0) with strict completeness verification and honest hardware performance reporting.
---

# Voice Production (UnknownEnergy V4 · Offline Reliability & Benchmarking)

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the temporary Michael profile until a replacement is explicitly approved.

Invoke via `.\.venv\Scripts\python.exe scripts\voice_pipeline.py`.

Read the [local audio contract](references/local-audio-contract.md) for reusable
takes and narration-driven visuals. Keep production intact; measured experimental
Qwen, standard Chatterbox and hybrid ONNX workers remain opt-in and isolated.

## Narrator Selection Status & Policy
- **Benchmarked Candidates (`45–60s` Full-Story Edutainment Testing):**
  - **Candidate H (`Kokoro-82M` CPU ONNX `am_liam`):** Apache-2.0 weights, `~1–5s` warm synthesis per cue (`~45s` cold model load), crisp US English, consistent tone across long `50s` stories.
  - **Candidate B (`Kokoro-82M` CPU ONNX `bm_fable`):** Apache-2.0 weights, `~1–5s` warm synthesis, warm expressive UK storytelling tone.
  - **Candidate A (`Chatterbox-Turbo-ONNX q8` CPU + `ref_puck_8s.wav`):** MIT weights + Apache-2.0 ref; expressive timbre with `[surprised]` token, **slow on CPU (~6–10 min per ~9s chunk / ~30–45 min for a full 50s story)** — historical benchmark only, do not switch narrators for hooks unless GPU/faster inference is available, and always log measured runtime honestly.
- **No Unnecessary Model Downloads:** Only investigate additional free offline engines if benchmarked candidates fail genuine clarity/naturalness testing. Never finalize permanent channel voice without explicit human user approval.

## Mandatory Completeness & Audio Quality Guardrails
1. **Raw Whisper Completeness Check (`verify_spoken_completeness`):** Runs BEFORE script-text reconciliation inside `voice_pipeline.py` so dropped sentences (`max_missing_run > 0`), `< 90%` coverage, or garbled repetitions fail loudly instead of hiding behind fuzzy matching.
2. **Chatterbox Safety (`scripts/chatterbox_tts.py`):** Rejects cached chunks hitting `token_cap` without `STOP_SPEECH_TOKEN`, auto-splits long cues at sentence boundaries, caps runaway internal silences, and matches per-cue RMS cleanly.
3. **Pronunciation & Pacing Check:** Measure spoken `WPM` across full voice track (`~140–165 WPM` sweet spot including story pauses) and inspect actual audible cues/captions before building visuals.

## Commercial License Rules
- Approved offline models: **Kokoro-82M** (Apache-2.0 weights / MIT `kokoro-onnx`), **Chatterbox-Turbo-ONNX** (MIT + Apache-2.0 / CC0 / recorded custom reference), **Piper `en_US-libritts_r-medium`** (CC BY 4.0).
- Never use consumer Edge TTS (`en-US-*`) for monetized commercial releases without paid Azure AI Speech S0, and never clone real creators' voices without explicit written permission.

## Current recovery direction — user correction

Candidate 06, Chatterbox Turbo ONNX Michael with
`assets/voice-samples/chatterbox_michael_ref.wav`, is the temporary baseline.
Do not substitute Puck, Ryan or another narrator without user approval. Permanent
narrator approval remains separate. Produce complete approximately 30–45s stories
unless clarity benefits from another length. Project 006 is rejected. Project 003 remains unapproved and does not block other productions. Keep calibration bounded to the authorized candidates.
Preserve useful tools; use scores only as supplementary checks. Prefer rich cached
ComfyUI environments plus polished articulated vectors, not empty gradients or
pure SVG at the expense of art quality. No publishing without explicit approval.
