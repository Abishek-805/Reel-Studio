---
name: create-short
description: End-to-end 17-stage edutainment pipeline for /create-short [topic] producing accessible, joyful, scientifically verified 1080x1920 UnknownEnergy animated Shorts (25-120s topic-led).
---

# Create Short — UnknownEnergy V4 Edutainment Pipeline

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Ming profile. Complete the first-watch review before synthesis.

Simple narration. Detailed visuals. Meaningful science. The agent writes two drafts around one question for a first-time viewer. Prefer 75–100 words in 30–45 seconds. Grade 4–6 is advisory. Connect one concrete idea at a time, explain useful terms immediately and end with the answer. Keep essential qualifications. Cut filler and optional numbers before changing runtime. Show the mechanism with articulated movement, detailed environments, cutaways and motivated comparisons.

Use approved local Ming from production/voice-profile.json with topic-specific direction. Keep GPU tasks sequential. Never auto-adjust speech speed or switch narrators. Before synthesis complete first-watch.json as described in production/topic-to-post.md.

Execute sequentially; never auto-publish or copy unapproved renders to `exports/`.

## Core V4 Mandate
Make **zero-prior-knowledge edutainment**: clear and joyful for a **10-year-old** without ever feeling patronizing to teens or adults. Let explanation clarity dictate duration (**`25–120s` range; `~30–45s` typical sweet spot at `~140–165 WPM` with breathing pauses**). Never compress stories into rushed `~20s` recaps.

## 17-Stage Workflow Checklist
1. **Init & Queue (`production-queue.json`):** Scaffold `projects/<NNN>-<slug>/` from `templates/short-project-template/`.
2. **Research (`science-fact-check`):** Gather peer-reviewed/university/museum sources -> `research.md` + `claim-verification.md`.
3. **8-Question Brief (`project-brief.md`):** Define one-sentence core idea, relatable hook angle, everyday analogy + honest caveat, plain concept steps, and visual proof demos.
4. **Select Structure (`A`–`F`) & Story Runtime:** Match narrative arc (`Everyday Mystery`, `Fact -> How?`, `Thought Experiment`, `Hidden Mechanism`, `Comparison`, `Sequence`).
5. **Explore Hooks (`hooks.md`):** Draft `5+` genuinely varied hooks (`2+` on revisions); zero cliché openers.
6. **Conversational Script (`script.md` & `script.txt`):** Plain English, contractions, 1 idea per beat, explain useful scientific terms in voiceover.
7. **Comprehension Audit:** Confirm Child / Student / Adult clarity before generating audio.
8. **Narration Direction (`narration-direction.json`):** Map beat emotion, sentence purpose, emphasis words, pause gaps, rhythm, and visual cue cleanly.
9. **Voice Synthesis & Completeness (`voice-production`):** Run `voice_pipeline.py`, verify raw Whisper `verify_spoken_completeness` (`max_missing_run == 0`), check WPM & captions.
10. **Storyboard (`storyboard.json`):** Assign clear educational visual mechanisms (`ComparisonSplit`, `MagnifierLens`, `CauseEffectArrow`, 2D rigs, cutaways, ComfyUI backdrops).
11. **Visual Assets:** Source/generate cleanly (`assets-manifest.json`); never run ComfyUI while Remotion renders.
12. **Remotion Implementation (`video-engine/src/projects/<NNN>-<slug>/`):** Register in `Root.tsx`, align visuals tightly to narration cues, enforce safe zones (`x: 80..900, y: 180..1500`).
13. **Opening Preview Check (`--frames=0-240`):** Render first ~8s and inspect stills (`read_file`) to catch framing/pacing defects early.
14. **Topic-Matched Audio Mix (`sound-design`):** Mix `-16 LUFS` voice + mood-matched BGM (`--mood`) + restrained SFX.
15. **Full Render (`--concurrency=2`):** Save versioned render (`review.mp4` or `review-v4.mp4`), preserving all previous versions.
16. **Dual Quality Gate (`video-quality-check`):** Pass Comprehension Review + 15-Criterion Creative Review (`>= 4/5`) + `npm run lint` + `ffprobe` + `ebur128` + frame inspection across timeline -> `quality-report*.md`.
17. **Deliver Packaging (`publishing.md`):** Present MP4 + full metadata/sources + honest limitations (`Awaiting approval`).

## Evidence for new productions
Use the permanent standard sections C through H. Complete visual-bible.md and manifest.json. Check three full-size key stills, then run contract.py and performance.py as specified in topic-to-post.md. Record the 15 editorial observations under the eight weighted categories. Never assign an aggregate with unknown voice or sound scores. Review copy only until actual user approval.
