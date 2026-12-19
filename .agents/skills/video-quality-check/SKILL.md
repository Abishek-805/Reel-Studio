---
name: video-quality-check
description: Verify Child/Student/Adult comprehension, 15-criterion creative scorecard (4/5 target), raw Whisper completeness, FFprobe specs, audio loudness, and full-timeline PNG frame inspection before delivery.
---

# Video Quality Control & Verification (UnknownEnergy V4)

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Simple narration. Detailed visuals. Meaningful science. The agent writes two drafts around one question for a first-time viewer. Prefer 26–30 seconds including the ending. Grade 4–6 is advisory. Connect one concrete idea at a time, explain useful terms immediately and end with the answer. Keep essential qualifications. Cut filler and optional numbers before changing runtime. Show the mechanism with articulated movement, detailed environments, cutaways and motivated comparisons.

Use approved local Aiden from production/voice-profile.json with topic-specific direction. Keep GPU tasks sequential. Never auto-adjust speech speed or switch narrators. Before synthesis complete first-watch.json as described in production/topic-to-post.md.

Never declare a video ready until **Comprehension Review**, **15-Criterion Creative Review**, and **Technical Verification** ALL pass.

## 1. Audience Comprehension Review (Mandatory)
- **Child (`~10yo`) Test:** Can a child follow the story without stumbling over unexplained jargon or rushed transitions?
- **Teen / Student Logic Test:** Are cause, effect, and visual comparisons unambiguous and intuition-building?
- **Adult Respect & Scientific Accuracy:** Does it feel genuinely interesting and scientifically honest (including honest analogy caveats) rather than patronizing?

## 2. 15-Criterion Creative Scorecard (`>= 4/5` Target)
Score honestly (`1–5` with specific fix notes if `< 4`):
1. Hook clarity & curiosity (`0–3s`) | 2. Relatable starting connection | 3. Everyday analogy + honest caveat | 4. Step-by-step cause & effect | 5. Useful terms explained | 6. Respectful tone across ages | 7. Breathing pauses & unhurried flow | 8. Structure (`A`–`F`) fit | 9. Visuals explain directly (no slides) | 10. Hero prominence & composition | 11. Safe-zone text & legibility (`x: 80..900, y: 180..1500`) | 12. Caption accuracy & sync | 13. Narrator warmth & natural emphasis | 14. Topic-matched music mood & clean SFX | 15. Satisfying payoff resolving opening curiosity.

## 3. Technical Verification Gate
1. **Lint & Typecheck:** `cd video-engine && npm run lint` (`0` errors/warnings).
2. **Render (`--concurrency=2`):** Versioned filename (`review.mp4` / `review-v4.mp4`), zero overwrites of prior revisions.
3. **FFprobe & Audio Loudness:** `1080x1920`, `30/1 FPS`, `h264`, `aac 48 kHz`, topic-led duration (`~140–165 WPM` sweet spot), `ebur128` integrated `~-16 LUFS`, true peak `<= -1.0 dBTP`.
4. **Spoken Completeness & Timeline Frame Inspection:** Confirm Whisper raw `coverage >= 90%` (zero unresolved missing tokens after separately recording raw ASR and checking numeric formatting) AND inspect extracted PNG stills across EVERY scene (`0%`, transitions, reveals, end) via `read_file` before writing `quality-report*.md` (keep selected evidence locally).

## Evidence for new productions
Use the permanent standard sections C through H. Complete visual-bible.md and manifest.json. Check three full-size key stills, then run contract.py and performance.py as specified in topic-to-post.md. Record the 15 editorial observations under the eight weighted categories. Never assign an aggregate with unknown voice or sound scores. Review copy only until actual user approval.
