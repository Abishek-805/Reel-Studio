---
name: scriptwriter
description: Write clear, story-led edutainment scripts (25-120s topic-led; 30-45s sweet spot) using an 8-question brief, 6 adaptable storytelling structures, everyday analogies, and zero-background accessibility for UnknownEnergy Shorts.
---

# Edutainment Scriptwriter & Storyboarder (UnknownEnergy V4)

For scripts and voice use [.agents/skills/spoken-short/SKILL.md](../../../.agents/skills/spoken-short/SKILL.md). For an audio-only test use the private audition route there, with no queue, approval, video or publishing changes. Production retains the V2 listening gates.


[Six-stage pilot and activation rule](../../../production/production-workflow.md#2-six-stages-for-everyday-science). Official voice: `projects/010-popcorn/qwen-audition/aiden.wav` at natural speed. Compare generated speech directly with this recording. Identity and expression require listening. The reference hash alone cannot approve a take.


Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Simple narration. Detailed visuals. Meaningful science. The agent writes two drafts around one question for a first-time viewer. Prefer 26–30 seconds including the ending. Grade 4–6 is advisory. Connect one concrete idea at a time, explain useful terms immediately and end with the answer. Keep essential qualifications. Cut filler and optional numbers before changing runtime. Show the mechanism with articulated movement, detailed environments, cutaways and motivated comparisons.

Use approved local Aiden from production/voice-profile.json with topic-specific direction. Keep GPU tasks sequential. Never auto-adjust speech speed or switch narrators. Before synthesis complete first-watch.json as described in production/topic-to-post.md.

Use during Stages 3–8 (`project-brief.md`, `hooks.md`, `script.md`, `script.txt`, `storyboard.json`).

## Mandatory 8-Question Brief (`project-brief.md`)
Before drafting a single line of voiceover, answer all 8 questions:
1. Core idea in one simple sentence
2. Why viewers care / find it astonishing
3. Relatable everyday starting connection
4. Everyday analogy + honest scientific caveat (where analogy ends)
5. Unfamiliar concepts broken into 1-idea-per-beat steps
6. Visual demonstrations proving cause & effect
7. Plain spoken check (`10yo` understands clearly without talking down to adults)
8. Curiosity open loop + memorable payoff tying back to opening

## Choose 1 of 6 Adaptable Structures (`A`–`F`)
- **A — Everyday Mystery -> Explanation:** Familiar feeling -> weird question -> hidden mechanism -> clear payoff.
- **B — Surprising Fact -> How Does That Work?:** Eye-opening ability -> familiar scale comparison -> step-by-step physics/biology -> twist -> close.
- **C — Thought Experiment -> Discovery:** *"Imagine if..."* scenario -> boundary/obstacle -> test visually -> real-world payoff.
- **D — Hidden Mechanism:** Visible outcome -> cutaway/zoom inside -> chain of cause & effect -> why it works.
- **E — Comparison Story:** Case A vs Case B side-by-side -> test both -> surprising difference -> unifying explanation.
- **F — Journey / Sequence:** Starting state -> environmental trigger -> transformation step-by-step -> surprising finish.

## Hook & Language Standards
- **Hooks (`hooks.md`):** Draft three distinct spoken openings in director.json (brief.json for private auditions). Never use *"Did you know..."*, *"Have you ever wondered..."*, *"In today's video..."*, *"You won't believe..."*, or slow logo intros.
- **Explain terms in context:** Speak like a curious, warm storyteller using everyday words and natural contractions. Explain one idea per beat; save technical taxonomy/terminology (`shrimpoluminescence`, `cryoprotectants`) for YouTube descriptions & pinned comments unless intuitive context makes a simple label fun.
- **Analogy Accuracy:** Never stretch an analogy into scientific falsehood; if an analogy has an exception (*e.g., extracellular ice still freezes around frog cells*), clarify it cleanly.

## Consolidated short-form review

Adapted from MIT Vyral hook guidance (pin and notice in `references/upstream-pins.json`
and `UPSTREAM_ATTRIBUTION.md`). Specify what viewers see, hear and read in the hook;
those layers should ask the same question. Test distinct angles, reveal one causal
step at a time, and pay off the exact opening question.

Use `scripts/studio_tools/hookscore.py` and `scriptcheck.py` as offline lint aids.
Scores describe text heuristics; they do not predict retention or override science.
Do not insert a number just to raise specificity, copy creator hooks, promise views,
or inherit unsourced platform-algorithm claims from marketing skill packs.

## Connected series
Follow the connected series section of STUDIO-PRODUCTION-CONTRACT.md. Plan one immediate visual action and one hook. Budget time for the complete explanation, a conditional preview and the locked 2.6 s ending. Check the queue first. If a relevant episode is confirmed, write one curious Aiden question after the payoff, typically 6–12 words. Show one transformation without the next answer. Otherwise go directly to the ending. Exclude the recorded CTA from synthesis. Prefer real material deformation, contact shadows, purposeful changes of view and an uncluttered subject.
