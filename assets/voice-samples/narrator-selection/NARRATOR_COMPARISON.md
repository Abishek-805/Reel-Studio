# UnknownEnergy — Narrator Replacement Auditions & Benchmarks

- **Audition Folder:** `assets/voice-samples/narrator-selection/`
- **Compilation Audio (Loudness-Matched `-16 LUFS`):** `assets/voice-samples/narrator-selection/narrator_comparison.wav`
- **Compilation Video (with Candidate Slates & Waveforms):** `assets/voice-samples/narrator-selection/narrator_comparison.mp4`
- **Audition Script (`44` words):**
  > *"See that tiny shrimp? It has a weapon you'd never expect. A bubble. When its claw snaps shut, it blasts a jet of water so fast that a bubble forms. But the bubble itself isn't the dangerous part. It's what happens when it collapses."*

---

## 1. Complete Audition Matrix (Measured on This Machine)

| # | Voice / Take | File | Engine | Duration | Measured Rate | Gen Time | License Status | Known Limitations |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `am_michael` (conv, `1.00`) | `kokoro_am_michael_conv.wav` | Kokoro-82M CPU ONNX | `15.94s` | `165.7 WPM` | `5.24s` | **Apache-2.0** weights / MIT | Uniform paragraph prosody; needs punctuation/phrasing tweaks for suspense |
| 1b | `am_michael` (energetic, `1.06`) | `kokoro_am_michael_energetic.wav` | Kokoro-82M CPU ONNX | `15.23s` | `173.3 WPM` | `4.56s` | **Apache-2.0** weights / MIT | Same 82M model prosody limits; slightly more brisk cadence |
| 2 | `am_onyx` (conv, `1.00`) | `kokoro_am_onyx_conv.wav` | Kokoro-82M CPU ONNX | `12.78s` | `206.6 WPM` | `3.74s` | **Apache-2.0** weights / MIT | Naturally fast cadence (`> 200 WPM` at `1.00`) |
| 2b | `am_onyx` (energetic, `1.06`) | `kokoro_am_onyx_energetic.wav` | Kokoro-82M CPU ONNX | `12.20s` | `216.3 WPM` | `3.54s` | **Apache-2.0** weights / MIT | Too rushed at `1.06` |
| 2c | `am_onyx` (measured, `0.90`) | `kokoro_am_onyx_measured.wav` | Kokoro-82M CPU ONNX | `13.55s` | `194.9 WPM` | `4.29s` | **Apache-2.0** weights / MIT | Deeper resonance, still brisk; finite Kokoro intonation range |
| 3 | `bm_george` (conv, `1.00`) | `kokoro_bm_george_conv.wav` | Kokoro-82M CPU ONNX (`en-gb`) | `15.10s` | `174.8 WPM` | `4.65s` | **Apache-2.0** weights / MIT | Classic British documentary tone; can lean slightly formal/audiobook |
| 3b | `bm_george` (energetic, `1.06`) | `kokoro_bm_george_energetic.wav` | Kokoro-82M CPU ONNX (`en-gb`) | `14.72s` | `179.3 WPM` | `4.23s` | **Apache-2.0** weights / MIT | Crisper pacing for Shorts while keeping British maturity |
| 4 | `bm_daniel` (conv, `1.00`) | `kokoro_bm_daniel_conv.wav` | Kokoro-82M CPU ONNX (`en-gb`) | `12.29s` | `214.8 WPM` | `3.57s` | **Apache-2.0** weights / MIT | Naturally very fast at `1.00` |
| 4b | `bm_daniel` (energetic, `1.06`) | `kokoro_bm_daniel_energetic.wav` | Kokoro-82M CPU ONNX (`en-gb`) | `11.88s` | `222.2 WPM` | `3.44s` | **Apache-2.0** weights / MIT | Rushed at `1.06` |
| 4c | `bm_daniel` (measured, `0.90`) | `kokoro_bm_daniel_measured.wav` | Kokoro-82M CPU ONNX (`en-gb`) | `13.27s` | `199.0 WPM` | `4.15s` | **Apache-2.0** weights / MIT | Crisp articulation; less vocal gravity than `bm_george`/`am_onyx` |
| 5 | `en-US-AndrewNeural` (`+0%`) | `edge_andrew_natural.wav` | Edge TTS (Cloud) | `14.16s` | `186.4 WPM` | `6.68s` | **NO commercial license** (LGPL wrapper -> unofficial Edge consumer endpoint) | Requires internet; Microsoft Consumer Read Aloud ToS does not grant monetized commercial rights |
| 5b | `en-US-AndrewNeural` (`+8%`) | `edge_andrew_energetic.wav` | Edge TTS (Cloud) | `13.10s` | `201.5 WPM` | `5.98s` | **NO commercial license** | Same cloud/licensing restriction |
| 6 | **Chatterbox Turbo (`Michael` Ref)** | `chatterbox_q8_michael_ref.wav` | Chatterbox-Turbo-ONNX `q8` (CPU, 350M) | `17.16s` | `153.8 WPM` | **`266.85s`** (`4m 27s`) | **MIT** (`ResembleAI/chatterbox-turbo-ONNX`) + Apache-2.0 prompt | Slow CPU inference (`~15x` real-time for `42s` Shorts ≈ `~8–11 min` CPU); zero speed dial; requires speaker prompt WAV (`~1.94 GB` RAM) |
| 7 | **Chatterbox Turbo (`Onyx` Ref)** | `chatterbox_q8_onyx_ref.wav` | Chatterbox-Turbo-ONNX `q8` (CPU, 350M) | `12.44s` | `212.2 WPM` | **`180.84s`** (`3m 01s`) | **MIT** + Apache-2.0 prompt | Fastest Turbo take; slightly clipped `"claw"` (Whisper read `"claws"`) |
| 8 | **Chatterbox Turbo (`George` Ref)** | `chatterbox_q8_george_ref.wav` | Chatterbox-Turbo-ONNX `q8` (CPU, 350M) | `17.80s` | `148.3 WPM` | **`266.14s`** (`4m 26s`) | **MIT** + Apache-2.0 prompt | Warmest/most expressive British storytelling; slow CPU generation (`~4.5m` per `17s` clip) |

---

## 2. Transcription & Intelligibility Check (`faster-whisper small.en`)

All 15 candidate WAVs transcribed cleanly on `faster-whisper` (`small.en`), confirming zero garbled tokens or dropped phrases (only `chatterbox_q8_onyx_ref.wav` softened singular `"claw"` to sound close to `"claws"`).

## 3. Environment & Integration Notes

- **Isolated Environment Added:** `.venv-chatterbox` (Python 3.12 via `uv`, `onnxruntime`, `transformers`, `huggingface_hub`, `librosa`, `soundfile`, `truststore`) — zero impact on `.venv`, `.venv-kokoro`, or `tools/ComfyUI/.venv`.
- **Models Stored:** `assets/models/chatterbox-turbo-onnx/` (`q8` `_quantized` ONNX weights, `~1.07 GB` total, excluded from Git).
- **Important Next Step:** Listen to `narrator_comparison.mp4` (or the individual `.wav` files in `assets/voice-samples/narrator-selection/`) and tell me which candidate (`#01`–`#08`, or a specific combination/reference voice) you approve as the permanent **UnknownEnergy** narrator before I update our docs/skills and re-render `003` and `004`.
