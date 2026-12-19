# Voice Samples Review — Aiden Narration Tests (`019-chilli-illusion`)

- **Runtime & Model:** `speech.exe` (`speech.cpp` 0.18.0, Vulkan0) with `Qwen3-TTS-12Hz-1.7B-CustomVoice-Q5_K.gguf`
- **Voice ID / Seed / Tempo:** `aiden` · `seed=1895` · natural speed (`tempo=1.0`, no SSML pitch/speed distortion)
- **Official Identity Reference:** `projects/010-popcorn/qwen-audition/aiden.wav`
- **Test Lines Spoken (`29` words):**
  > This chilli is cold. So why does it burn? The burning is real. But the chilli doesn't need to heat your mouth. It sets off your body's heat alarm!

## Objective Measurements (Whisper `cuda` + FFmpeg + Waveform F0)

| Sample | Style Direction | Exact `instruction` | `dry.wav` Duration | Active Speech | Words Aligned | Gaps `>140ms` (s) | WPM (total) | Median F0 (IQR) | Loudness / Peak |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Sample A** | Natural cinematic documentary | `"Speak as a poised, warm science documentary storyteller talking with one curious adult. State cold calmly, pause briefly, and lift naturally on burn. Keep The burning is real grounded and serious, then contrast clearly on doesn't need and land heat alarm with warm confidence. Natural American English, clear diction, no shouting."` | `9.84s` | `9.62s` | `29/29` (`100%`) | `[0.38, 0.76, 0.58, 0.72]` | `176.8` | `147.2 Hz` (`67.2 Hz`) | `-18.0 LUFS` / `-1.2 dBFS` |
| **Sample B** | Energetic curiosity & stronger contrast | `"Speak with brisk, bright curiosity and strong vocal contrast for a smart curious friend. Underscore cold cleanly, punch the surprised rise on why does it burn, pause sharply before The burning is real, emphasize doesn't need crisply, and deliver heat alarm with vivid discovery energy."` | `10.00s` | `9.74s` | `29/29` (`100%`) | `[0.72, 0.70, 0.58, 0.66]` | `174.0` | `165.5 Hz` (`72.4 Hz`) | `-18.1 LUFS` / `-1.3 dBFS` |
| **Sample C** | Intimate suspense -> satisfying revelation | `"Speak softly and intimately at first, as if sharing a strange kitchen secret close to the listener. Ask why does it burn with hushed wonder. Hold serious weight on The burning is real, then open smoothly into warm, amazed clarity and smile softly as you reveal body's heat alarm."` | `10.88s` | `10.58s` | `29/29` (`100%`) | `[0.74, 0.88, 0.58, 0.86]` | `159.9` | `154.3 Hz` (`29.9 Hz`) | `-18.6 LUFS` / `-4.8 dBFS` |

## Audio File Locations
- **Sample A:** `projects/019-chilli-illusion/samples/A/audio/dry.wav` (`native.wav` also retained)
- **Sample B:** `projects/019-chilli-illusion/samples/B/audio/dry.wav` (`native.wav` also retained)
- **Sample C:** `projects/019-chilli-illusion/samples/C/audio/dry.wav` (`native.wav` also retained)

## Review Status & Recommendation
- **Truthful Disclosure:** Only objective timing, Whisper alignment, LUFS, and F0 dispersion have been verified computationally here. Subjective ear comparison against `projects/010-popcorn/qwen-audition/aiden.wav` and vocal performance approval **require owner listening review**.
- **Preliminary Signal:** Sample B exhibits the widest pitch range (`F0 p10–p90: 105.3–235.3 Hz`, `IQR 72.4 Hz`) and clear phrase contrast at `174 WPM`, while Sample A stays slightly lower (`147.2 Hz` median, `-18.0 LUFS`, tighter opening gap `0.38s`) and Sample C pulls back into deliberate `159.9 WPM` suspense (`IQR 29.9 Hz`). Final selection waits for the owner's ear choice (`A`, `B`, or `C`).
