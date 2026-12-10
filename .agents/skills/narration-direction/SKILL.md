---
name: narration-direction
description: Write conversational, curiosity-driven spoken narration scripts and phrase-level pacing/pause cues tailored for Kokoro-82M (`am_fenrir`) without artificial pitch processing or unsupported emotion tags.
---

# Narration Direction (Writing for the Ear · Kokoro-82M `am_fenrir`)

Use this skill alongside `scriptwriter` and `voice-production` before generating voiceover audio.

## Core Principles
1. **Write for speaking, not reading:** Replace textbook sentences with conversational English, short punchy statements, and clear transitions.
   - Textbook: *"Crocodiles have eyes positioned high on their heads and can replace their teeth."*
   - Spoken: *"That floating log? It's watching you. And losing a tooth? Not even a problem."*
2. **Honest Kokoro Capabilities:** Kokoro-82M (`kokoro-onnx`) has **no neural emotion/style tags** and we do **not** apply artificial pitch shifting. Natural expression comes strictly from:
   - Punctuation cues (`?`, `...`, em-dash breaks, short sentence boundaries)
   - Strategic silence (`pause_after` in `narration-direction.json`, `--sentence-pause`, `--clause-pause`)
   - Subtle phrase-by-phrase pace variation (`speed` within `0.94..1.05`) via `--direction-json`
3. **Avoid Over-Processing:** Keep `speed` in `0.94..1.05`, avoid dead-air pauses over `0.45s`, and let FFmpeg loudness normalization (`-16 LUFS`) keep speech natural and intelligible.

## Beat-by-Beat Direction Arc (30–45s Short)
| Beat | Intent | Text Pattern | Speed | Pause After |
| :--- | :--- | :--- | :--- | :--- |
| **1. Hook (0–3s)** | Immediate curiosity | Short visual question or contrast | `1.03–1.05` | `0.28–0.36s` |
| **2. Explanation** | Clear & conversational | Friendly cause-and-effect clauses | `0.99–1.02` | `0.22–0.28s` |
| **3. Surprising Reveal** | Weight & discovery | Brief setup before numerical/biological punch | `0.94–0.98` | `0.30–0.38s` |
| **4. Transition Bridge** | Curiosity gap | *"But here is where it gets stranger."* | `1.00–1.03` | `0.26–0.32s` |
| **5. Payoff** | Confident takeaway | Crisp 3-beat wrap connecting back to hook | `0.96–1.00` | `0.00s` |

## Phrase Cue Format (`narration-direction.json`)
```json
{
  "voice": "am_fenrir",
  "cues": [
    {
      "beat": "hook",
      "text": "That floating log? It's actually watching you.",
      "speed": 1.03,
      "pause_after": 0.34
    },
    {
      "beat": "reveal-1",
      "text": "High-mounted eyes and nostrils let a crocodile hide ninety percent underwater.",
      "speed": 0.99,
      "pause_after": 0.28
    }
  ]
}
```

Execute via:
```powershell
.\.venv\Scripts\python.exe scripts\voice_pipeline.py kokoro --direction-json projects\<slug>\narration-direction.json --voice am_fenrir --name narration --out-dir video-engine\public\<slug> --normalize --captions
```
