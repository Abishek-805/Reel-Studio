# Production Workflow — UnknownEnergy (`Viral Reel Studio` everyday science pilot)

Read [the permanent standard](../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

## 1. Queue Lifecycle Statuses (`production/production-queue.json`)
`Idea` -> `Research` -> `Scripting` -> `Animation` -> `Rendering` -> `Quality review` -> `Awaiting approval` -> `Approved` -> `Published` -> `Archived`

## 2. Six stages for everyday science

Pilot: 010. Use this route by default once the owner approves the benchmark. Until then the [previous checklist](legacy-production-checklist.md) remains available. Queue statuses track progress, not extra creative stages. Use [topic-to-post](topic-to-post.md) for commands. Load specialists only for the current task. Reuse existing evidence rather than repeating it in reports.

1. **Research and storytelling** — science-fact-check and scriptwriter. Pick one familiar question with a visible cause. Check claims against sources, compare two drafts and complete first-watch before speech. Prefer 65–100 words in 25–40 seconds when clear.
2. **Expressive narration** — narration-direction and voice-production. Official anchor: `projects/010-popcorn/qwen-audition/aiden.wav`. Verify profile, direct the thought, compare with the actual reference at matched volume. A different or robotic read fails even with perfect transcription. Use one connected CustomVoice request. Revise the script if rushed. Keep the same voice. No routine speed-up. Align the winning dry take locally.
3. **Art direction and storyboard** — visual-director and motion-art-direction. Record one hero, supporting movement, light, palette, scale and what stays still. Link shots to claims and timed words. Start essentials at x 80–900, y 230–1480. Use real layers where a depth warp damages edges.
4. **Animation and motion graphics** — animation-2d and animation-principles. Use filmMotion for controlled arcs, curves and compliant settling. Animate the mechanism. Inspect adjacent frames around contact and compare with the previous version. Keep poseTrack for existing rigs. Use 3D only for spatial questions.
5. **Editing and sound** — captions and sound-design. Match phrase groups and recorded transients to the selected read. Use the field index, verify rights and hashes, then meter the encoded master. Keep GPU work sequential.
6. **Quality review and delivery** — video-quality-check. Verify freshness, science, frames, motion, captions, listening and platform copy. Limit routine corrective passes to two. Deliver pending checks explicitly. Hold for owner approval and never publish automatically.

## 3. Operational Guardrails
- Produce renders & heavy ComfyUI tasks strictly sequentially (RTX 3050 4 GB VRAM / 16 GB RAM).
- Preserve all prior `review*.mp4` versions until the user approves `exports/` archiving.

## Evidence for new productions
Use the permanent standard sections C through H. Complete visual-bible.md and manifest.json. Check three full-size key stills, then run contract.py and performance.py as specified in topic-to-post.md. Record the 15 editorial observations under the eight weighted categories. Never assign an aggregate with unknown voice or sound scores. Review copy only until actual user approval.
