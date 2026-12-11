# Upstream Open-Source Attribution & Pinned Commits

Viral Reel Studio / UnknownEnergy remains local-first (`Remotion + HyperFrames + Kokoro/Chatterbox/Piper + Whisper + ComfyUI + FFmpeg`) and adapts verified **MIT-licensed** components from the pinned commits below (full upstream `LICENSE` files are preserved alongside each module):

| Capability Integrated | Upstream Repository | Pinned Commit | License | Local Location |
| :--- | :--- | :--- | :--- | :--- |
| Multi-pass SVG drawing, light/shadow & geometry audits | `arlinamid/draw-better-svg` | `5e65ee36fb4a` | MIT | `.agents/skills/draw-better-svg/` |
| Motion timing rhythm, cut-on-action & anti-slop craft | `iamaanahmad/agents-video-editing-skills` | `46b6dc3e4f8a` | MIT | `.agents/skills/motion-design-craft/` |
| Zero-dep Python hook scoring & spoken script hygiene | `utillayer/youtube-agent-skill` | `e0ac1e7476e7` | MIT | `scripts/studio_tools/{hookscore.py,scriptcheck.py}` |
| `Idle×Morph` damping, ground pivots & unified face offset | `molauu/svg-character-animator` | `5ee1e7845cae` | MIT | `video-engine/src/components/SvgCharacterRig.tsx` |
| Deterministic project audit & audiovisual acceptance gates | `ZetaZeroHub/agentic-video-foundry` | `10226bd24005` | MIT | `scripts/studio_tools/audit_studio_project.mjs`, `.agents/skills/unknownenergy-studio/` |
| Measured SVG contrast, warm-light/cool-shadow & value craft | `MengTo/Skills` | `ff2e339f75fc` | MIT | Referenced in `visual-director` & `draw-better-svg` workflows |

*Note: Full evaluation details of all 22 inspected repositories (including rejected copyleft `AGPL-3.0`, unlicensed `NONE`, separate Next.js studio apps, and cloud paid-API packages) are recorded in `references/github-skill-comparison-report.md`.*

## Additional consolidated adaptations (2026-12-12)

- Vyral hook-layer and payoff review: `scriptwriter`, MIT notice in
  `scripts/studio_tools/LICENSE_vyral-content-skills.txt`.
- Skill TTS manifest/cache concepts: `voice-production/references/local-audio-contract.md`,
  MIT notice in `scripts/studio_tools/LICENSE_skill-tts.txt`. No launcher installed.
- MengTo MIT copyright notice is now retained explicitly in
  `scripts/studio_tools/LICENSE_mengto-skills.txt`; example assets are not shipped.

Full verified revisions and reviewed source hashes are in
`references/upstream-pins.json` and `references/upstream-review-evidence.json`.
Local skill instructions are adapted for the user's Windows, local inference,
frame-driven Remotion and human MP4 approval workflow. No upstream runtime is
installed merely because its technique is referenced.
