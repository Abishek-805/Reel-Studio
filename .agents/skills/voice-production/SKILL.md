---
name: voice-production
description: Produce approved local Aiden narration, verify identity, check raw words and measure delivery.
---

# Voice production

For scripts and voice use [.agents/skills/spoken-short/SKILL.md](../../../.agents/skills/spoken-short/SKILL.md). For an audio-only test use the private audition route there, with no queue, approval, video or publishing changes. Production retains the V2 listening gates.


[Six-stage pilot and activation rule](../../../production/production-workflow.md#2-six-stages-for-everyday-science). Official voice: `projects/010-popcorn/qwen-audition/aiden.wav` at natural speed. Compare generated speech directly with this recording. Identity and expression require listening. The reference hash alone cannot approve a take.


Simple narration. Detailed visuals. Meaningful science. The agent writes two drafts around one question for a first-time viewer. Prefer 26–30 seconds including the ending. Grade 4–6 is advisory. Connect one concrete idea at a time, explain useful terms immediately and end with the answer. Keep essential qualifications. Cut filler and optional numbers before changing runtime. Show the mechanism with articulated movement, detailed environments, cutaways and motivated comparisons.

Use approved local Aiden from production/voice-profile.json with topic-specific direction. Keep GPU tasks sequential. Never auto-adjust speech speed or switch narrators. Before synthesis complete first-watch.json as described in production/topic-to-post.md.

Read [the production sequence](../../../production/topic-to-post.md) and [recovery notes](../../../docs/SETUP_AND_RECOVERY.md). Run scripts/voice_pipeline.py aiden PROJECT. Preserve the take and receipt. Inspect raw Whisper output for omissions, additions, numbers, repetitions and pronunciation before alignment. Recheck edited audio and the final encode. Record time-coded spacing, pitch and level observations. Without listening, leave performance unverified. Never send speech or scripts to an external reviewer.
