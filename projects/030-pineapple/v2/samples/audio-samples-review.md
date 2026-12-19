# Gate 2 Corrected Aiden Narration & Retained Subscribe Asset — `030-pineapple` (`v2`)

**Voice / Engine:** Approved local `Qwen3-TTS-1.7B-Aiden` (`production/voice-profile.json`, `Vulkan0`, seed `1895`, natural speed `tempo = 1.0`, zero acceleration or pitch-shift)  
**Revised Script:** `projects/030-pineapple/v2/script.txt` (`60` words, `7` phrases, `ming.review` advisory grade `6.2`, SHA-256 `1cbb1b81a6d7ae14ab148bb08205e3dffec9eedcb1bd4e25b818ad593d7fe09d`)  
**Whisper Verification:** `scripts/experimental_whisper.py --device cuda` (`coverage: 1.0`, `missing_runs: []`, `max_missing_run: 0`, `repeated_words: []`)  
**Listening Gate Status:** `"unverified"` (owner listening review required before locking timeline for full Shots 02–06 production)

---

## 1. Gate 2 Full-Script Story Narration (`story-v2`) vs Benchmarks

Delivered file: `projects/030-pineapple/v2/samples/story-v2/audio/dry.wav` (`24.320000s`, `24000 Hz` mono `pcm_s16le`, `1,167,438` bytes) + `projects/030-pineapple/v2/samples/story-v2/audio/raw.json`.

| Reference / Take | Duration | RMS / Peak (dBFS) | Voiced % | F0 P10 / P50 / P90 (Hz) | `ebur128` Integrated | Key Notes |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `010-popcorn` ref (`projects/010-popcorn/qwen-audition/aiden.wav`) | `31.76s` | `-18.43 / -1.35` | `53.9%` | `127.0 / 190.5 / 258.1` | — | Official Aiden voice baseline |
| `023-raisins` v2 approved ref (`projects/023-raisins/v2/samples/take-a/audio/dry.wav`) | `26.80s` | `-17.97 / -1.19` | `56.4%` | `103.2 / 144.1 / 231.9` | `-17.8 LUFS` | Target conversational storytelling cadence |
| **Gate 2 `story-v2`** (`projects/030-pineapple/v2/samples/story-v2/audio/dry.wav`) | **`24.32s`** | **`-18.39 / -1.22`** | **`68.9%`** | **`97.0 / 137.9 / 216.2`** | **`-18.6 LUFS`** | Conversational Raisins-style pacing; matches center register (`137.9` vs `144.1 Hz`); `coverage: 1.0`; raw ASR recognizes both `"bromelain."` & `"bromelain"` verbatim |

### Word Alignment & Beat Delivery (`raw.json` + Acoustic Contour)
- **Hook Observation (`0.00–1.74s`):** `"Both desserts contain pineapple."` (`Both` `0.00..0.26s`, `264.5 Hz`; `pineapple.` `1.22..1.74s`, `136.8 Hz`).
- **Question Contrast (`2.60–4.12s`):** `"So why does only one jiggle?"` (`So` `2.60..2.72s`, `222.2 Hz`; `one` `3.48..3.82s`; `jiggle?` `3.82..4.12s`, `111.1 Hz`).
- **Discovery (`4.68–7.22s`):** `"Fresh pineapple hides an enzyme called bromelain."` (`Fresh` `4.68..4.84s`, `271.2 Hz`; `bromelain.` `6.60..7.22s`, `p=0.9648`, `101.9 Hz`).
- **Network Explanation (`7.68–12.64s`):** `"As gelatin cools, its protein chains normally form a network that traps water."` (`cools,` `8.18..8.92s`, `181.8 Hz`).
- **Cleavage Turn (`13.08–16.98s`):** `"But bromelain cuts those chains apart, leaving the mixture runny."` (`But` `13.08..13.34s`, `141.6 Hz`; `bromelain` `13.34..14.02s`, `p=0.9988`, `113.1 Hz`; `cuts` `14.02..14.32s`, `133.3 Hz`; `apart,` `15.04..15.46s`, `168.4 Hz`).
- **Canning / Heat (`17.40–19.74s`):** `"During canning, heat disables the enzyme."` (`heat` `18.46..18.62s`, `250.0 Hz`, balanced explanatory energy without isolated announcement emphasis).
- **Payoff (`20.14–24.18s`):** `"And that's why canned pineapple gives you a wobbly dessert instead of a puddle!"` (`wobbly` `22.30..22.70s`, `131.1 Hz`; `dessert` `22.70..23.08s`, `110.0 Hz`; `puddle!` `23.94..24.18s`, `169.3 Hz`).

Estimated finished runtime with untouched `2.60s` (`78`-frame) engagement card: `~26.9s` (`~808` frames), exact timing to be locked upon owner listening approval.

---

## 2. Retained Untouched Approved Studio Subscribe Recording

Per Gate 2 direction, **none** of the Gate 1 subscribe candidates were selected. The shared studio asset remains **100% unmodified**:

- **Master Subscribe Stem Used:** `assets/audio/studio/youtube.wav` (`2.600000s`, `48000 Hz` mono, `249,644` bytes; `RMS -20.51 / peak -2.99 dBFS`, `47.7%` voiced, `F0 [94.2, 151.7, 266.7] Hz`, `ebur128` `-20.0 LUFS`).
- **Dry Source Metadata:** `assets/audio/studio/subscribe/audio/dry.wav` (`2.32s`, `RMS -18.92 / peak -1.87 dBFS`, `50.4%` voiced, `F0 [93.1, 146.8, 250.8] Hz`).
- **Synced Ending Track (`video-engine/public/030-pineapple-v2/auditions/ending-story-v2.wav`):** `7.000000s` stereo (`48000 Hz`, `1,344,078` bytes), combining Beat 6 (`20.00..24.32s`) mixed over music/SFX transitioning cleanly into untouched `assets/audio/studio/youtube.wav` (`-16.0 LUFS`, `Peak -2.7 dBFS`).

*(Note: Superseded Gate 1 audition folders `samples/story/take-{a,b,c}` and `samples/subscribe/take-{a,b,c}` remain preserved for auditability and are excluded from Gate 2 delivery.)*
