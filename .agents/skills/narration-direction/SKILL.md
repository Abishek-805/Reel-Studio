---
name: narration-direction
description: Direct warm, curious, conversational edutainment narration (~140-165 WPM with purposeful visual pauses) cleanly for offline TTS engines without spoken direction leaks or fake excitement.
---

# Narration Direction (UnknownEnergy V4 · Curious Educator)

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the temporary Michael profile until a replacement is explicitly approved.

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
- Keep blocks coherent (`~1–2` sentences, `<= 22` words when targeting CPU Chatterbox to avoid EOS token truncation).
- Write numbers phonetically (`five thousand degrees`, `nearly boiling water`, `two thirds`) so pronunciation never stumbles.
- Use only genuinely supported engine settings (`Kokoro` per-cue `speed ~0.86–0.96`; `Chatterbox` reference, spoken phrasing and pause_after only). Never pretend speed tweaks create emotional range by themselves — **write conversational emotional rhythm into the sentences first**.
