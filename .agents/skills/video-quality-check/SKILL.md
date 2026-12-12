---
name: video-quality-check
description: Verify Child/Student/Adult comprehension, 15-criterion creative scorecard (4/5 target), raw Whisper completeness, FFprobe specs, audio loudness, and full-timeline PNG frame inspection before delivery.
---

# Video Quality Control & Verification (UnknownEnergy V4)

Read [topic-to-post](../../../production/topic-to-post.md) and [direction guide](../../../references/short-form-direction.md) before production. These are the current defaults wherever older examples differ.

Never declare a video ready until **Comprehension Review**, **15-Criterion Creative Review**, and **Technical Verification** ALL pass.

## 1. Audience Comprehension Review (Mandatory)
- **Child (`~10yo`) Test:** Can a child follow the story without stumbling over unexplained jargon or rushed transitions?
- **Teen / Student Logic Test:** Are cause, effect, and visual comparisons unambiguous and intuition-building?
- **Adult Respect & Scientific Accuracy:** Does it feel genuinely interesting and scientifically honest (including honest analogy caveats) rather than patronizing?

## 2. 15-Criterion Creative Scorecard (`>= 4/5` Target)
Score honestly (`1–5` with specific fix notes if `< 4`):
1. Hook clarity & curiosity (`0–3s`) | 2. Relatable starting connection | 3. Everyday analogy + honest caveat | 4. Step-by-step cause & effect | 5. Zero-jargon spoken clarity | 6. Respectful tone across ages | 7. Breathing pauses & unhurried flow | 8. Structure (`A`–`F`) fit | 9. Visuals explain directly (no slides) | 10. Hero prominence & composition | 11. Safe-zone text & legibility (`x: 70..900, y: 220..1500`) | 12. Caption accuracy & sync | 13. Narrator warmth & natural emphasis | 14. Topic-matched music mood & clean SFX | 15. Satisfying payoff resolving opening curiosity.

## 3. Technical Verification Gate
1. **Lint & Typecheck:** `cd video-engine && npm run lint` (`0` errors/warnings).
2. **Render (`--concurrency=2`):** Versioned filename (`review.mp4` / `review-v4.mp4`), zero overwrites of prior revisions.
3. **FFprobe & Audio Loudness:** `1080x1920`, `30/1 FPS`, `h264`, `aac 48 kHz`, topic-led duration (`~140–165 WPM` sweet spot), `ebur128` integrated `~-16 LUFS`, true peak `<= -1.0 dBTP`.
4. **Spoken Completeness & Timeline Frame Inspection:** Confirm Whisper raw `coverage >= 90%` (`max_missing_run == 0`) AND inspect extracted PNG stills across EVERY scene (`0%`, transitions, reveals, end) via `read_file` before writing `quality-report*.md` (delete disposable extracted PNGs after verification).
