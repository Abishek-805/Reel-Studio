---
name: sound-design
description: Mix voice-first narration (~-16 LUFS), topic-matched music moods (curiosity, playful, wonder, mystery, dramatic), and restrained SFX using scripts/sound_design.py while tracking licenses.
---

# Sound Design & Topic-Matched Mood Mixing (UnknownEnergy V4)

[Six-stage pilot and activation rule](../../../production/production-workflow.md#2-six-stages-for-everyday-science). Official voice: `assets/voice-samples/studio-calibration/ming-match.wav` at natural speed. Compare generated speech directly with this recording. Identity and expression require listening. The reference hash alone cannot approve a take.


Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Ming profile. Complete the first-watch review before synthesis.

Use during Stage 14 via `scripts/sound_design.py`.

## Topic-Matched Music Moods (Never One Dark Pad For Every Topic)
Select `--mood` intentionally to match the story's emotional energy:
- `curiosity` *(Default for Everyday Science / Animals / Physics)* — Light rhythmic warm harmonic groove (~108 BPM felt pulse, bright airy chord shimmer)
- `playful` *(Kids-friendly wonder / Surprising animal tricks / Clever discoveries)* — Warm acoustic-style marimba/kalimba-like harmonic plucks in bright major pentatonic
- `wonder` *(Space / Nature / Cosmic scale / Thaw & renewal)* — Open shimmering fifths & gentle rising shimmer textures
- `mystery` *(Hidden mechanisms / Unexplained phenomena)* — Soft inquisitive suspended intervals, never harsh horror drone
- `dramatic` *(High-stakes collapses / Extreme planetary or biological survival)* — Deeper low sub-swell + crisp atmospheric shimmer

## Mixing & Licensing Rules
- **Narration Priority:** `-16 LUFS` voice clarity; gently duck BGM (`~16–22 dB` below narration via `sidechaincompress`), master peak `<= -1.0 dBTP` (`alimiter=limit=0.89`).
- **Restrained Event SFX:** Trigger tactile SFX (`claw_snap`, `ice_crack`, `heartbeat`, `spark_pop`, `tooth_chime`, `ripple_ping`, `whoosh`) strictly where an action happens on screen — never spam whooshes on every cut.
- **Original / Verified Free Audio:** `scripts/sound_design.py` generates pure synthesized stems cleanly (`CC0 / original workspace synthesis`); record any external stems in `assets-manifest.json`.
