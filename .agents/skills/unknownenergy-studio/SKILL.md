---
name: unknownenergy-studio
description: Master studio coordinator for UnknownEnergy animated science Shorts and Reels (1080x1920, 30 FPS). Routes studio direction, scientific fact verification, hook scoring, V4 edutainment storytelling, multi-pass SVG craft, organic character rigging, offline local narration (Aiden), motion design craft, topic-matched sound design, deterministic audits, and human-gated publishing.
---

# UnknownEnergy Studio — Master Coordinator

For every new Short apply the [V2.0 production workflow](../../../production/academy/V2.md) with three hook alternatives, two drafts, explicit full-take listening selection and existing V1.0 locks. Never publish automatically.


[Six-stage pilot and activation rule](../../../production/production-workflow.md#2-six-stages-for-everyday-science). Official voice: `projects/010-popcorn/qwen-audition/aiden.wav` at natural speed. Compare generated speech directly with this recording. Identity and expression require listening. The reference hash alone cannot approve a take.


Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Simple narration. Detailed visuals. Meaningful science. The agent writes two drafts around one question for a first-time viewer. Prefer 26–30 seconds including the ending. Grade 4–6 is advisory. Connect one concrete idea at a time, explain useful terms immediately and end with the answer. Keep essential qualifications. Cut filler and optional numbers before changing runtime. Show the mechanism with articulated movement, detailed environments, cutaways and motivated comparisons.

Use approved local Aiden from production/voice-profile.json with topic-specific direction. Keep GPU tasks sequential. Never auto-adjust speech speed or switch narrators. Before synthesis complete first-watch.json as described in production/topic-to-post.md.

This master skill coordinates all specialist skills inside Viral Reel Studio without creating conflicting workflows, paid API dependencies, or duplicate pipelines. Follow `create-short` for the command reference and six-stage routing after approval.

## Specialist Routing Map

| Domain | Canonical Skill / Tool | Source / Standard |
| :--- | :--- | :--- |
| **1. Studio Direction & Workflow** | `unknownenergy-studio` + `create-short` | Adapts `Agentic Video Foundry` end-to-end evidence-gated flow locally |
| **2. Research & Fact Verification** | `science-fact-check` + `viral-research` | Peer-reviewed/university/museum sources + `research.md` + `claim-verification.md` |
| **3. Short-Form Storytelling & Scripts** | `scriptwriter` + `scripts/studio_tools/hookscore.py` & `scriptcheck.py` | V4 `26–30s including ending` story-led edutainment (`8-question brief`, 6 structures `A`–`F`, explain useful terminology) |
| **4. Vector Artwork & Palette Craft** | `draw-better-svg` + `visual-director` + `comfyui-art` | 4-pass construction (solids -> cross-contours -> warm light / cool shadow), `audit_svg.py` / `path_audit.py` |
| **5. Character Animation & Rigging** | `animation-2d` + `SvgCharacterRig.tsx` (+ `animation-3d` selective) | Adapted from `svg-character-animator`: `Idle×Morph` blend (`0.1` over `40%` sine), `50% 100%` pivots, face-group sync, joint arcs |
| **6. Video Production & Compositing** | `remotion-best-practices` (`remotion-markup`, `remotion-render`) & `master-animated-shorts-routing` & HyperFrames | Audio is clock; cue timestamps drive React/Three visuals inside `video-engine/` (`--concurrency=2`). External 3D/LightKit reference lives git-ignored in `references/external/master-animated-shorts/` under UnknownEnergy precedence |
| **7. Expressive Local Narration** | `narration-direction` + `voice-production` (`scripts/voice_pipeline.py`) | Run approved Aiden locally on GPU. Raw completeness before reconciliation; separate listening review |
| **8. Editing Rhythm & Sound Design** | `motion-design-craft` + `sound-design` (`scripts/sound_design.py --mood`) + `captions` | Cut on action, exits ~70% faster than entrances, anti-AI-slop rules, `-16 LUFS` voice + mood-matched ducked BGM |
| **9. Quality Control & Security Gate** | `video-quality-check` + `scripts/studio_tools/audit_studio_project.mjs` | Child/Student/Adult comprehension + 15-criterion scorecard + zero `Math.random()` + `ffprobe` + PNG frame inspection |
| **10. Publishing & Studio Management** | `production/production-queue.json` + `publishing.md` | Never auto-publish; copy to `exports/` or mark `Published` strictly after explicit human confirmation |

## Studio Rules & Hardware Guardrails (`RTX 3050 4 GB` · `16 GB RAM`)
- **Zero Paid APIs / Zero Auto-Publish:** Never invoke ElevenLabs, HeyGen, Fal, Runway, Cartesia, or remote publishing APIs.
- **No Unaudited Script Runs:** Review third-party tools before running; pinned MIT upstream commits live in `references/upstream-pins.json`.
- **Production checks:** run lint/typecheck once after source changes, then measure
  the finished MP4 and inspect representative frames across the complete timeline.
  Hook scores, SVG geometry scripts and integration validators are optional aids
  when their findings can improve this production; never substitute them for art
  direction, a complete story or actual listening.

## Integration and rule precedence

- For repository decisions, licenses, example-review limits and exact source pins,
  read [the comparison report](../../../references/github-skill-comparison-report.md).
- Verify skills and pins with `python scripts/studio_tools/check_skill_integration.py`.
  Project-local `.agents/skills/<name>/SKILL.md` is the discovery location; new
  skills become available on the next turn. Do not duplicate them globally.
- The user brief and workspace guardrails govern adaptations. Story-led clarity
  takes priority over marketing formulas, fixed durations or hook-tool scores.
  A 10–15s integration preview does not change full-story duration guidance.
- Audio timestamps govern cuts and captions; music beats support that clock.
  Exit timing is a motion recipe, not a rule for biological motion. Use frame-driven
  joints rather than upstream rAF/GSAP loops.
- Use components only when they explain. No mandatory cards, progress bars,
  CTA endings, paid-provider setup, separate review servers or cloud publishing.
- Draft publishing metadata and source notes locally. Publish only with explicit
  authorization; record actual supplied analytics only. Preflight is not approval.
- The pistol-shrimp benchmark retains its pending narrator/style gates. This
  integration preview does not approve it or authorize other-project rerenders.

Hook lint is advisory for science: when a clear visual question scores poorly on
marketing stakes/numbers, document the editorial reason and use scriptcheck
`--hook-min 0` for spoken-text hygiene. Never add false stakes or rates to pass.

## Current recovery direction — user correction

Aiden is approved. Project 006 is rejected. Project 003 remains unapproved.
Preserve useful tools; use scores only as supplementary checks. Prefer rich cached
ComfyUI environments plus polished articulated vectors, not empty gradients or
pure SVG at the expense of art quality. No publishing without explicit approval.

## Evidence for new productions
Use the permanent standard sections C through H. Complete visual-bible.md and manifest.json. Check three full-size key stills, then run contract.py and performance.py as specified in topic-to-post.md. Record the 15 editorial observations under the eight weighted categories. Never assign an aggregate with unknown voice or sound scores. Review copy only until actual user approval.
