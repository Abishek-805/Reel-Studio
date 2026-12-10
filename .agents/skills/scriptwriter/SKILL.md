---
name: scriptwriter
description: Write tight, curiosity-driven 30-45 second conversational voiceover scripts, hook options, and structured storyboards for animated educational Shorts.
---

# Educational Shorts Scriptwriter & Storyboarder

Use this skill during Stage 3 (Script) and Stage 4 (Storyboard), paired with `narration-direction`.

## Script Guidelines
- **Write for the Ear (`narration-direction`):** Conversational English, short impactful statements, rhetorical questions where helpful, and natural spoken transitions (never stiff textbook prose).
- **Length:** ~75–105 spoken words for a 30–45s Short (measured against actual Kokoro `am_fenrir` audio duration via `ffprobe`).
- **Hook Evaluation:** Generate 3+ strong, punchy opening hooks internally (`0–2s`), select the strongest accurate curiosity gap, and log alternatives in `hooks.md` / `script.md`. No "Hey guys", no clickbait exaggeration.
- **Fact Discipline:** Never invent percentages, counters, or over-absolute claims ("always", "exclusively", "strictly"); keep animated readouts qualitative unless a cited study gives exact numbers.
- **Visual Binding:** Every sentence must map directly to an animated visual demonstration (`visualConcept`).
- **Payoff:** End with a memorable scientific insight or natural loop back to the opening frame.

## Deliverables (`projects/<id>-<slug>/`)
1. `hooks.md` — Hook alternatives & rationale for the chosen opener.
2. `script.md` & `script.txt` — Final spoken text + word count + measured narration duration.
3. `narration-direction.json` — Per-phrase speed (`0.94..1.05`) and post-phrase pauses (`pause_after`) for Kokoro `am_fenrir`.
4. `storyboard.json` — Scene-by-scene spec timed to actual narration timestamps (`sceneId`, `startSec`, `endSec`, `narration`, `visualConcept`, `animationType`, `objectMovement`, `cameraMovement`, `captionText`, `transition`, `soundEffects`, `assetRequirements`, `scientificAccuracyNotes`).
