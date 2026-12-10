---
name: narration-direction
description: Write energetic, conversational spoken scripts and coherent sentence/paragraph pacing cues for Kokoro-82M (`am_fenrir`) targeting 170-190 WPM (adjusted for clarity) without robotic micro-chopping or artificial pitch shifting.
---

# Narration Direction (Energetic Storytelling · Kokoro-82M `am_fenrir`)

Use alongside `scriptwriter` and `voice-production` before rendering audio.

## Core Principles
1. **Spoken Storytelling (`170–190 WPM`, adjusted for clarity):** Write short, rhythmic, conversational sentences with immediate curiosity — like an enthusiastic friend sharing a wild science secret, not a textbook reader.
2. **Coherent Sentence/Paragraph Synthesis:** Avoid synthesizing tiny 3–5 word fragments separately in `narration-direction.json`, which breaks prosody and inflates pauses. Group into **2–4 coherent multi-sentence blocks** (`--sentence-pause 0.12..0.16`, `--clause-pause 0.05..0.07`, inter-block `pause_after: 0.12..0.18s`).
3. **Measure Real WPM (`ffprobe`):** Do **not** assume `--speed` scales linearly; measure actual `words / duration * 60` on generated WAVs and tune `speed` (`1.04–1.18`) so real delivery hits **`170–190 WPM`** cleanly while keeping technical terms crisp and intelligible.
4. **Honest Kokoro Controls:** Kokoro has **no neural emotion tags**, and we never apply artificial pitch shifting or distortion.

## Beat-by-Beat Pacing Profile
| Narrative Beat | Intent | Text Pattern | Speed Guidance | Pause Between Blocks |
| :--- | :--- | :--- | :--- | :--- |
| **1. Hook + Question (0–6s)** | Immediate shock & question | Unexpected contrast + short question | `+0.02..+0.04` above base | `0.12–0.16s` |
| **2. Core Mechanism & Discovery** | Crisp visual flow | Plain, vivid cause-and-effect clauses | Base speed (`170–190 WPM`) | `0.14–0.18s` |
| **3. Payoff & Ending** | Punchy surprise + close | Energetic reveal -> crisp topic-specific closing sentence | Base or `-0.02` for clarity | `0.00s` |
