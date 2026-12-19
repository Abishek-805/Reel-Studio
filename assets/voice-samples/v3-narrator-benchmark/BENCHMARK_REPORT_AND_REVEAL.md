# UnknownEnergy V3 — Narrator Benchmark Technical Report & Answer Reveal

> **Stop!** Listen to `blind/Candidate_A.wav` .. `Candidate_J.wav` (or `blind_listening_reel.wav`) first before reading this reveal table!

## 1. Benchmark Matrix & Blind Identity Key

All 10 clips were normalized to **`-16 LUFS`** and verified with raw `faster-whisper small.en` completeness analysis (`100.0%` word coverage, `0` dropped runs, `0` repeated tokens across every candidate).

| Blind ID | Engine | Configuration / Voice | Duration | Measured WPM | Gen Time (CPU) | Whisper Cov | License |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Candidate A** | Chatterbox-Turbo-ONNX `q8` | `am_puck` ref + `[surprised]` token | `9.07s` | `198.4 WPM` | `622.52s` (`10m 23s`) | `100.0%` | MIT + Apache-2.0 ref |
| **Candidate B** | Kokoro-82M CPU ONNX | `bm_fable` (`speed=0.96`, UK) | `8.96s` | `200.9 WPM` | `44.63s` | `100.0%` | Apache-2.0 |
| **Candidate C** | Kokoro-82M CPU ONNX | `am_puck` (`speed=1.00`, US) | `9.49s` | `189.6 WPM` | `56.99s` | `100.0%` | Apache-2.0 |
| **Candidate D** | Kokoro-82M CPU ONNX | `am_michael` (`speed=1.03`, US baseline) | `10.07s` | `178.8 WPM` | `48.06s` | `100.0%` | Apache-2.0 |
| **Candidate E** | Kokoro-82M CPU ONNX | `am_fenrir` (`speed=1.00`, US) | `9.20s` | `195.8 WPM` | `46.02s` | `100.0%` | Apache-2.0 |
| **Candidate F** | Piper (`LibriTTS-R medium`) | `speaker_id=10` (human-corpus trained) | `6.90s` | `261.0 WPM` | `1.20s` | `100.0%` | CC BY 4.0 |
| **Candidate G** | Chatterbox-Turbo-ONNX `q8` | `am_puck` young-adult ref | `8.98s` | `200.5 WPM` | `388.48s` (`6m 28s`) | `100.0%` | MIT + Apache-2.0 ref |
| **Candidate H** | Kokoro-82M CPU ONNX | `am_liam` (`speed=0.96`, US) | `8.34s` | `215.8 WPM` | `61.52s` | `100.0%` | Apache-2.0 |
| **Candidate I** | Kokoro-82M CPU ONNX | `am_echo` (`speed=0.96`, US) | `8.79s` | `204.8 WPM` | `54.35s` | `100.0%` | Apache-2.0 |
| **Candidate J** | Chatterbox-Turbo-ONNX `q8` | `am_michael` V2 AI ref | `10.09s` | `178.5 WPM` | `1091.92s` (`18m 12s`) | `100.0%` | MIT + Apache-2.0 ref |

## 2. Technical & Hardware Findings
1. **Tokenizer Support Confirmed (`chatterbox-turbo-ONNX`):** Inspected `ResembleAI/chatterbox-turbo-ONNX` tokenizer locally (`vocab=50276`) and confirmed 19 native paralinguistic special tokens including `[surprised]`, `[happy]`, `[narration]`, `[chuckle]`, `[laugh]`, `[gasp]` (tested in **Candidate A**).
2. **Original PyTorch Chatterbox & External Human Voice Datasets:** Could not be downloaded in this environment because outbound HuggingFace requests return `HTTP 502 Bad Gateway` (`lookup huggingface.co: no such host`). All 10 tested candidates run **100% locally offline** with verified commercial-friendly open licenses (MIT / Apache-2.0 / CC BY 4.0). If you supply your own clean `8–10s` human voice recording (`.wav`) later, Chatterbox Turbo can condition directly on it without downloading new weights.
3. **Speed & Iteration Practicality (`i5-13450HX` CPU):** Kokoro-82M finishes a `10s` block in **`44–61s`** (`~2–5s` warm), whereas Chatterbox Turbo `q8` takes **`6m 28s – 18m 12s`** per `9–10s` block under sustained CPU load (`~1.2–1.9 GB` RAM).
4. **Spoken Completeness Verification Added:** Fixed silent truncation risks in `scripts/chatterbox_tts.py` (refusing to cache token-cap timeouts, compressing multi-second dead silence, matching per-block RMS + raised-cosine joins) and `scripts/voice_pipeline.py` (`verify_spoken_completeness` comparing raw Whisper output BEFORE timestamp reconciliation).
