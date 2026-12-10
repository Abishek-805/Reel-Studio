---
name: scriptwriter
description: Write tight, curiosity-driven 30-45 second conversational voiceover scripts, 5+ evaluated hook options, and fast-paced storyboards for animated educational Shorts.
---

# Educational Shorts Scriptwriter & Storyboarder

Use this skill during Stage 3 (Script) and Stage 4 (Storyboard), paired with `narration-direction`.

## Hook-First Storytelling Structure (30–38s Preferred Target)
1. **0–2s Scroll-Stopping Hook:** Reveal the single most surprising fact immediately — no intros, no "Did you know?", no slow background lecture.
2. **2–6s Curiosity Gap:** Pose the crisp question viewers want answered.
3. **6–18s Animated Visual Explanation:** Demonstrate the core mechanism in motion, introducing jargon only when essential.
4. **18–29s Main Payoff / Escalation:** Reveal the sharpest twist visually happening in action.
5. **29–38s Memorable Ending:** Close cleanly with a topic-specific punchy takeaway rather than a generic ending or sluggish recap.

## Script & Verification Rules
- **Write for the Ear (`narration-direction`):** Conversational English as if explaining something astonishing to a friend (`85–115` spoken words targeting **`170–190 WPM`** measured, adjusted for clarity; never pad a crisp 30–38s story).
- **Hook Engineering (`hooks.md`):** Generate **at least 5 alternative hooks**, scoring curiosity, surprise, accuracy, visual action potential, `0–2s` clarity, and payoff fit before choosing the opener.
- **Visual Pacing:** Plan a meaningful visual development every **`1.5–3 seconds`** (camera push-ins, cutaway transitions, animated flow, character motion).
- **Fact Discipline:** Never invent percentages, counters, or over-absolute claims ("exclusively", "always"); use qualitative indicators unless verified by a cited study.

## Deliverables (`projects/<NNN>-<slug>/`)
1. `hooks.md` — 5+ evaluated hook alternatives + visual pairings.
2. `script.md` & `script.txt` — Final conversational script, word count, measured duration & WPM.
3. `narration-direction.json` — Coherent multi-sentence cue blocks (`165–185 WPM` target, minimal dead-air pauses).
4. `storyboard.json` — Timed to measured Whisper timestamps with `1.5–3s` visual beats per scene.
