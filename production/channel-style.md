# Channel Style Guide — UnknownEnergy (Viral Reel Studio V4 — Edutainment)

Read [the permanent standard](../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Simple narration. Detailed visuals. Meaningful science. The agent writes two drafts around one question for a first-time viewer. Prefer 26–30 seconds including the ending. Grade 4–6 is advisory. Connect one concrete idea at a time, explain useful terms immediately and end with the answer. Keep essential qualifications. Cut filler and optional numbers before changing runtime. Show the mechanism with articulated movement, detailed environments, cutaways and motivated comparisons.

Use approved local Aiden from production/voice-profile.json with topic-specific direction. Keep GPU tasks sequential. Never auto-adjust speech speed or switch narrators. Before synthesis complete first-watch.json as described in production/topic-to-post.md.

## 1. Identity, Audience & Mission
- **Channel:** **UnknownEnergy** — animated **educational entertainment (edutainment)** in plain, warm, conversational English across Space, Animals, Human Body, Everyday Science, Physics, Chemistry, Nature, and Technology.
- **Audience & Accessibility Rule:** Zero prior science background required. Explain clearly enough for an inquisitive **10-year-old** to grasp intuitively, while remaining respectful, accurate, and intriguing for teenagers and adults.
- **Core Rule:** Entertainment through genuine understanding (*"Wait — THAT'S how it works?!"*). Never prioritize runtime compression over clarity.

## 2. Storytelling Grammar & Duration (Story-Driven)
- **8-Question Pre-Script Brief:** Always define: (1) core idea in one simple sentence, (2) why it matters/surprises, (3) relatable starting connection, (4) everyday analogy + honest caveat, (5) unfamiliar concepts broken into bite-sized steps, (6) visual demonstrations showing cause & effect, (7) plain spoken tone with 10yo clarity check, (8) open loop / curiosity payoff.
- **Adaptable Structures (`A`–`F`):** Choose **Everyday Mystery**, **Surprising Fact -> How?**, **Thought Experiment**, **Hidden Mechanism**, **Comparison Story**, or **Journey / Sequence** based on what teaches the subject clearest (`references/edutainment-research-v4.md`).
- Prefer 26–30 seconds including the ending for one question. Allow longer explanations when necessary. Choose an adaptable structure and complete the eight-question brief.
- **Plain Spoken English:** Keep technical jargon out of voiceover unless introduced intuitively alongside an everyday picture first (put optional secondary terms in YouTube descriptions/pinned comments).

## 3. Narrator Profile & Delivery
- **Target Voice:** Enthusiastic, friendly, trustworthy storyteller who genuinely loves sharing fascinating discoveries — warm, crisp, approachable across ages, varied emphasis without shouting, fake suspense, or uniform robot cadence.
- Approved permanent narrator is local Aiden.

## 4. Visual Storytelling & Educational Primitives (Remotion Primary)
- **Purpose Over Decoration:** Every visual element introduces the subject, compares scale, demonstrates a physical/biological mechanism step-by-step, shows before/after or side-by-side contrast, or highlights a hidden detail.
- **Reusable Educational Components (`video-engine/src/components/`):** `ComparisonSplit`, `ProcessSequenceBar`, `MagnifierLens`, `CauseEffectArrow`, `KineticCaptions`, plus articulated 2D/2.5D SVG rigs and atmospheric ComfyUI backdrops.
- **Typography & Mobile Safe Zones:** Bold legible callouts (`>= 24px`, high contrast), `2–5` word highlighted captions inside `x: 80..900`, `y: 230..1480`. Zero invented stats/counters, zero boxy dashboard cards, zero empty Frame 0s.

## 5. Audio Mix & Music Mood
- **Topic-Matched Music Moods (`scripts/sound_design.py --mood`):** Use `curiosity` (light rhythmic pluck + warm bed) or `playful` (bright acoustic bell/marimba curiosity) for everyday science & animals, `wonder` (shimmering open fifths) for space/nature, `mystery` for hidden puzzles, and `dramatic` strictly when genuine stakes call for it.
- **Targets:** Voice normalized around `-16 LUFS`, BGM ducked gently (`~16–22 dB` below voice), restrained event-matched SFX only, master true peak `<= -1.0 dBTP`.

## Current recovery direction — user correction

Aiden is approved. Project 006 is rejected. Project 003 remains unapproved.
Preserve useful tools; use scores only as supplementary checks. Prefer rich cached
ComfyUI environments plus polished articulated vectors, not empty gradients or
pure SVG at the expense of art quality. No publishing without explicit approval.

## Release candidate: UnknownEnergy

Extraordinary science. Everyday questions. Use KineticCaptions and the optional Engagement card as shown in FinalTemplate. Deep navy #0B192C, amber #FFB52E, ivory #F5F4EF and cyan #36B8CB for channel elements only. Preserve environmental color and motivated lighting. Sentence-case system captions at weight 800, two lines at most with one amber accent. Keep the opening free of engagement prompts. A single optional like and subscribe or follow invitation may appear in the last 2.6 seconds after the answer. The animated press is illustrative only. Omit Engagement and its sounds from clean masters.

