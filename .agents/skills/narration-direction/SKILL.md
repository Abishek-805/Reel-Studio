---
name: narration-direction
description: Direct warm, curious, conversational edutainment narration (~140-165 WPM with purposeful visual pauses) cleanly for offline TTS engines without spoken direction leaks or fake excitement.
---

# Narration Direction (UnknownEnergy V4 · Curious Educator)

[Six-stage pilot and activation rule](../../../production/production-workflow.md#2-six-stages-for-everyday-science). Official voice: `assets/voice-samples/studio-calibration/ming-match.wav` at natural speed. Compare generated speech directly with this recording. Identity and expression require listening. The reference hash alone cannot approve a take.


Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Ming profile. Complete the first-watch review before synthesis.

Simple narration. Detailed visuals. Meaningful science. The agent writes two drafts around one question for a first-time viewer. Prefer 65–100 words in 25–40 seconds. Grade 4–6 is advisory. Connect one concrete idea at a time, explain useful terms immediately and end with the answer. Keep essential qualifications. Cut filler and optional numbers before changing runtime. Show the mechanism with articulated movement, detailed environments, cutaways and motivated comparisons.

Use approved local Ming from production/voice-profile.json with topic-specific direction. Keep GPU tasks sequential. Never auto-adjust speech speed or switch narrators. Before synthesis complete first-watch.json as described in production/topic-to-post.md.

Use alongside `scriptwriter` and `voice-production`.

## Target UnknownEnergy Narrator Persona
- **Personality:** A warm, approachable, enthusiastic person who genuinely loves discovering how the universe works and wants friends of all ages (from curious 10-year-olds to adults) to experience that *"aha!"* moment.
- **Avoid:** Monotone paragraph recitation, stiff newsreader cadence, loud movie-trailer baritone, rushed word cramming, repetitive upward inflections, or dramatic pauses after every single sentence.

## Per-Sentence Beat Documentation (`narration-direction.json`)
Every cue object MUST document:
1. `beat` (narrative role)
2. `emotion` (e.g., `enthusiastic curiosity`, `warm conversational teaching`, `controlled wonder`, `satisfied clarity`)
3. `purpose` (what viewer understands or feels here)
4. `emphasize` (key concept words — never emphasized via artificial pitch-shift post-FX)
5. `rhythm` & `pause_after` (`0.20–0.45s` breathing room after surprising reveals or big visual shifts; natural flowing gaps elsewhere)
6. `visual_sync` (exact animation action paired to the spoken thought)
7. `text` (strictly spoken words ONLY — verify NO emotion tags or parenthetical stage notes bleed into TTS unless intentionally validated native tokenizer cues like `[surprised]`)

## Supported Engine Controls & Clean Input Rules
- Keep blocks coherent (`~1–2` sentences, `<= 22` words per planning cue).
- Write numbers phonetically (`five thousand degrees`, `nearly boiling water`, `two thirds`) so pronunciation never stumbles.
- Ming receives one instruction for the connected read. Cue emotion, pauses and stress are editorial notes. Check them against the recording.
