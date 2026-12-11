---
name: narration-direction
description: Write mature, conversational spoken scripts and coherent sentence/paragraph pacing cues for Chatterbox-Turbo-ONNX (Michael reference) targeting 160-175 WPM naturally without paragraph recitation or artificial pitch shifting.
---

# Narration Direction (Confident Storyteller · Chatterbox Michael)

Use alongside `scriptwriter` and `voice-production` before rendering audio.

## Core Principles
1. **Spoken Storytelling (`~160–175 WPM` natural):** Write like a confident adult telling an astonishing story to a friend — short connected sentences, contractions, contrasts, questions, and revelations, never memorized paragraph recitation or textbook prose. Prioritize realistic delivery over forced fixed speed.
2. **Coherent Sentence/Paragraph Synthesis:** Group script lines into **2–3 coherent multi-sentence blocks** in `narration-direction.json` (`pause_after: 0.12–0.16s`) so intonation flows naturally across thoughts without choppy fragment slicing or excessive pauses between every sentence.
3. **Preserve Voice Character & Clean Pacing:** Keep Candidate 06's warm mature resonance unaltered (no artificial pitch shifting or distortion). Trim leading/trailing dead air automatically, and apply gentle pitch-preserving `atempo` (`<= 1.07x`) only if natural blocks fall slightly slow.
4. **Honest Controls:** Use clean punctuation, natural contractions, and coherent grouping rather than inventing unsupported emotion tags; Chatterbox Turbo executes deterministic greedy ONNX inference with `--repetition-penalty` (`1.2`).

## Performance Arc
| Beat | Intent | Text Pattern | Transition Pause |
| :--- | :--- | :--- | :--- |
| **1. Hook + Curiosity (0–6s)** | Immediate curiosity & confident energy | Short intriguing opener + natural question | `0.12–0.16s` |
| **2. Visual Explanation** | Conversational cause-and-effect | Plain spoken beats giving visuals clear action | `0.12–0.16s` |
| **3. Escalation & Payoff** | Controlled suspense -> memorable ending | Contrast twist -> crisp topic-specific closer | `0.00s` |
