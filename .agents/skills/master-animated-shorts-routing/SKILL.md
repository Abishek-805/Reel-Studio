---
name: master-animated-shorts-routing
description: Concise workspace router for the preserved local Master Animated Shorts package (3D/hybrid Remotion + Three.js lighting, DOF/bloom/reflection LightKit, Hermite camera choreography, procedural textures, and picture/collision audits), with UnknownEnergy precedence rules.
---

# Master Animated Shorts — Workspace Routing

## Permanent Local Package Location (Git-Ignored)

All original files live unmodified outside Git tracking at:
`references/external/master-animated-shorts/`

- **Skill & Docs:** `references/external/master-animated-shorts/skill/SKILL.md`, `README.md`, `LICENSE.md`, `brand.example.json`, `original/Master-Animated-Shorts_Guide.pdf`
- **Reference Implementation (`source/`):** `skill/references/source/src/` (`Scene.tsx`, `cues.ts`, `world.tsx`, `envkit.tsx`, `lookworld.tsx`, `draw.ts`, `cast.ts`, `lookmotion.ts`, `tex2.ts`, `tex3.ts`, `nature.ts`)
- **Lighting & Post (`light-kit/`):** `skill/references/light-kit/LIGHT.md`, `lightkit.tsx` (`LitCard`, `setCardLights`, `LightPost`), `img/four_changes.jpg`, `img/by_time_of_day.jpg`
- **Acting & Motion (`acting/`):** `skill/references/acting/ACTING.md`, `LOOK_MOTION.md`, `track_head.py`, `img/face_kit.jpg`, `img/film_faces.jpg`
- **Audits (`audit/`):** `skill/references/audit/README.md`, `audit.mjs`, `audit.tsx`, `cam_check.ts`, `overlap_check.example.ts`, `audit_overlay.py`
- **Complex Example (`camo-tree/`) & Templates:** `skill/references/camo-tree/`, `skill/references/nature/`, `skill/references/templates/` (`PRODUCTION_TEMPLATE_v4.md`, `realistic-environments-template.md`)

## When to Use

Use this resource for **project-local cinematic 3D or hybrid 2D/3D** episodes (via installed `remotion`, `@remotion/three`, `@react-three/fiber`, `three`):
- Miniature/environmental 3D geometry and procedural surface/bump textures (`tex3.ts` `tm()`).
- Motivated key light + cool ambient fill + `LightPost` gather DOF, pre-tonemap bloom, and floor/metal reflections (`lightkit.tsx`, `LIGHT.md`).
- Monotone Hermite word-timed camera choreography (`cues.ts`) and critically damped motion (`lookmotion.ts`).
- Camera-in-set collision checks (`cam_check.ts`, `run-ts.mjs`), overlap checks, and depth-buffer picture audits (`audit.tsx`).

## UnknownEnergy Rule Precedence

`AGENTS.md`, `STUDIO-PRODUCTION-CONTRACT.md`, and `UNKNOWNENERGY-PRODUCTION-STANDARD.md` always override external defaults:
- **Preserve:** `StudioMaster.tsx`, `Wordmark`, `KineticCaptions.tsx`, scientific `Label`, local **Aiden** narration at natural speed (`production/voice-profile.json`), `scripts/sound_design.py` (`-16 ±1 LUFS`, `<= -1 dBTP`), `Engagement.tsx` (`78`-frame ending), existing `Thumbnail.tsx` workflow, and human approval gates.
- **Do NOT adopt:** `200-230 WPM` speed targets, single-word captions, `-14 LUFS` mastering, ElevenLabs/`earshot` dependencies, or the external skill's no-CTA policy.
- **Git & Licence Protection:** Never copy external skill files or restricted derived code into tracked Git paths (`references/external/` and project `vendor/` dirs are excluded via `.gitignore`). Keep `LICENSE.md` and attributions intact; never redistribute or push to GitHub.
