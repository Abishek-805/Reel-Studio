# Kokoro-82M Voice Audition Comparison (`crocodile-hidden-abilities`)

All 5 auditions were generated offline on CPU via `kokoro-onnx` (`kokoro-v1.0.onnx` + `voices-v1.0.bin`, Apache License 2.0) using identical settings (`--speed 0.96 --sentence-pause 0.38 --clause-pause 0.14`, FFmpeg `-16 LUFS` loudness normalization).

**Audition Excerpt:**
> *"What looks like a drifting log is actually an ambush engine built for water. First, periscope eyes and top-mounted nostrils let a crocodile hide ninety percent underwater."*

| Voice ID | Accent & Profile | File | Measured Duration | Best Fit & Listening Notes |
| :--- | :--- | :--- | :--- | :--- |
| **`am_michael`** | American Male | [am_michael.wav](file:///c:/Users/ashek/Videos/Viral%20Reel%20Studio/assets/voice-samples/crocodile/am_michael.wav) | `12.48s` | Measured, warm documentary cadence (`~115 WPM` with natural pauses). Clear consonant articulation and calm authority — great baseline for science explainers. |
| **`bm_george`** | British Male (`en-gb`) | [bm_george.wav](file:///c:/Users/ashek/Videos/Viral%20Reel%20Studio/assets/voice-samples/crocodile/bm_george.wav) | `12.139s` | Classic natural-history documentary feel with crisp diction and relaxed gravity. Fits wildlife/anatomy topics especially well. |
| **`am_fenrir`** | American Male | [am_fenrir.wav](file:///c:/Users/ashek/Videos/Viral%20Reel%20Studio/assets/voice-samples/crocodile/am_fenrir.wav) | `11.563s` | Slightly brighter, more energetic storytelling pace than `am_michael`. Holds retention well for curiosity hooks without sounding rushed. |
| **`af_heart`** | American Female | [af_heart.wav](file:///c:/Users/ashek/Videos/Viral%20Reel%20Studio/assets/voice-samples/crocodile/af_heart.wav) | `11.221s` | Expressive, approachable modern explainer tone with smooth inflection across clauses. Strong option for general science channels. |
| **`am_onyx`** | American Male | [am_onyx.wav](file:///c:/Users/ashek/Videos/Viral%20Reel%20Studio/assets/voice-samples/crocodile/am_onyx.wav) | `10.453s` | Deeper chest resonance and brisker forward momentum (`~138 WPM`). Punchier delivery, slightly tighter between clauses. |

## Next Action
Listen to the WAV files in `assets/voice-samples/crocodile/` and reply with your preferred voice ID (e.g., `bm_george`, `am_michael`, `am_fenrir`, `af_heart`, or `am_onyx`) along with approval or feedback on the revised test frames in `projects/crocodile-hidden-abilities/frames-v2/` before rendering `review-v2.mp4`.
