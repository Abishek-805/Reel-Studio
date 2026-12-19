# Aiden Narration Audition Review — `023-raisins` (`v2`)

**Script Hash (59 words):** `e2f177716acf2e5bf9a711b7d2ac27d8afde413fd78e33388eced6510bfc4083`  
**Engine / Voice:** Approved local `Qwen3-TTS-1.7B-Aiden` (`production/voice-profile.json`, `Vulkan0`, seed `1895`, natural speed `tempo = 1.0`)  
**Alignment:** `scripts/experimental_whisper.py --device cuda` (`100%` word completeness across all 3 candidates)

---

## Reference Benchmarks (Measured Acoustics Only)
| Reference / Take | Duration | RMS / Peak (dBFS) | Voiced % | F0 P10 / P50 / P90 (Hz) | Whisper Coverage | Max Missing Run |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `010-popcorn` approved ref (`qwen-audition/aiden.wav`) | `31.76s` | `-18.41 / -1.31` | `49.0%` | `129.7 / 192.0 / 258.1` | ref | `0` |
| `020-chilli-codex` (`audio/dry.wav`) | `27.60s` | `-18.28 / -1.31` | `56.3%` | `98.8 / 157.9 / 233.0` | `1.0` | `0` |
| `023-raisins` `v1` (`audio/dry.wav`) | `27.92s` | `-18.31 / -1.31` | `56.9%` | `105.7 / 167.8 / 229.9` | ref | `0` |
| **`v2` `take-a`** (`projects/023-raisins/v2/samples/take-a/audio/dry.wav`) | `26.80s` | `-17.95 / -1.31` | `50.2%` | `103.2 / 144.1 / 231.9` | `1.0` | `0` |
| **`v2` `take-b`** (`projects/023-raisins/v2/samples/take-b/audio/dry.wav`) | `26.48s` | `-18.26 / -1.31` | `50.2%` | `95.8 / 139.1 / 195.1` | `1.0` | `0` |
| **`v2` `take-c`** (`projects/023-raisins/v2/samples/take-c/audio/dry.wav`) | `27.68s` | `-18.26 / -1.31` | `~50%` | `101.3 / 130.1 / 161.6` | `1.0` | `0` |

---

## Beat-by-Beat Acoustic Comparison
- **`take-a` (Recommended First Listen for Curiosity Contrast):** Widest expressive pitch sweep (`P50 = 144.1 Hz`, `P90 = 231.9 Hz`): bright `225.4 Hz` hook on *"dancing!"*, drops into hushed `139.1 Hz` (`-17.2 dBFS`) anticipation on *"But watch what happens next"*, enunciates *"carbon dioxide"* cleanly at `8.16–8.62s`, lifts strongly onto *"lifting"* (`246.2 Hz`, `+4.5 dB`) and *"life jackets"*, and settles warmly at `137.9 Hz` on *"tiny underwater elevator"*. Includes 3 slightly wider clause gaps (`1.03s` before macro reveal, `0.87s` at beats 5->6->7).
- **`take-b` (Tightest Pacing & Crisp Peak on Repeat):** `26.48s` total with only 1 intentional pause observation (`1.03s` reveal pause before *"Tiny carbon dioxide..."*); crisp transition gaps (`0.47s`, `0.57s`, `0.77s`, `0.57s`) and strong celebratory punch on *"Then the cycle repeats!"* (`173.9 Hz`, `-12.2 dBFS`). Slightly deeper/steadier middle register (`P50 = 139.1 Hz`).
- **`take-c` (Zero Added Pause-After / Calm Connected Storytelling):** Uses `pause_after: 0` across all cues matching `020-chilli-codex` clause continuity (`27.68s`), deep warm anticipation drop (`106.7 Hz`, `-17.7 dBFS`) right before macro reveal, smooth lift onto *"lifting"* (`180.8 Hz`, `+5.3 dB`). Lower overall pitch center (`P50 = 130.1 Hz`).

> **Owner Listening Gate Status:** `listening: "unverified"` (`performance.py`). Acoustic completeness, loudness matching, and pitch sweeps are verified, and final subjective approval of Aiden identity match, pronunciation of *"carbon dioxide"*, and emotional delivery requires owner listening before synthesizing/locking the final master take.
