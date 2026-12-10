---
name: scriptwriter
description: Write tight, curiosity-driven 30-45 second voiceover scripts and structured storyboards for animated educational Shorts.
---

# Educational Shorts Scriptwriter & Storyboarder

Use this skill during Stage 3 (Script) and Stage 4 (Storyboard).

## Script Guidelines
- **Length:** ~75–100 spoken words for a 30–45s Short (measured against actual TTS duration at ~140–155 WPM).
- **Hook (0–2s):** Open immediately with a vivid visual surprise or curiosity gap. No "Hey guys", no channel intros, no clickbait exaggeration.
- **Clarity:** Accessible, crisp English; every sentence must map directly to an animated visual demonstration.
- **Payoff:** End with a sharp scientific insight or natural narrative loop.

## Deliverables
1. `projects/<slug>/script.md` — Final narration text + word count + estimated/measured duration.
2. `projects/<slug>/storyboard.json` — Array of scenes with:
   - `sceneId`, `startSec`, `endSec`
   - `narration`
   - `visualConcept` (must demonstrate the narrated concept, never generic decoration)
   - `animationType` (`2d-vector`, `2.5d-parallax`, `cutaway`, `kinetic-type`, `lightweight-3d`)
   - `objectMovement`, `cameraMovement`
   - `captionText`, `transition`, `soundEffects`, `assetRequirements`, `scientificAccuracyNotes`
