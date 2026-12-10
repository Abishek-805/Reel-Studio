---
name: visual-director
description: Direct cinematic 2D and 2.5D vector art direction, color palettes, lighting, camera framing, and engine selection (Remotion primary, HyperFrames alternative).
---

# Visual Director (2D & 2.5D Cinematic Vector Style)

Use this skill before building scenes in either Remotion (`video-engine/`) or HyperFrames.

## Signature Channel Identity
- **Primary Style:** Clean, stylized, moderately detailed **2D & 2.5D educational vector animation** — organic articulated SVG subjects with natural proportions, subtle rim lighting/shading, parallax atmospheric backdrops, and integrated scientific cutaways that explain mechanisms visually on mobile screens.
- **Visual Pacing (`1.5–3s` Developments):** Never linger on static diagrams or lecture slides. Drive attention with purposeful camera push-ins, cutaway reveals, blood/particle flow, object state changes, and SFX sync every `1.5–3 seconds`, revealing the hook surprise visually inside the first `0–2 seconds`.
- **Default Palette:** Deep navy/teal/charcoal grounds (`#040b14`, `#0b2430`), natural subject-accurate colors, warm yellow (`#facc15`) or lime (`#a3e635`) / cyan (`#38bdf8`) accents for focal callouts.
- **Anti-Patterns (Forbidden):**
  - Inventing unverified percentages, numerical counters, or fake telemetry bars (use qualitative indicators when exact data isn't scientifically cited)
  - Excessive dashboard-like information cards where visual animation can show the mechanism directly
  - Small unreadable callouts or subtitles (`< 22px` on `1080x1920`) or text outside platform safe zones (`x: 70..900`, `y: 220..1500`)
  - Overly geometric/boxy subjects next to rich backgrounds, or boxed slide/PowerPoint rectangles framing diagrams
  - Hyper-detailed/painterly assets that clip rigidly or break animation smoothness
  - Generic floating circles, static slideshows, or blank Frame 0 (Frame 0 must open with an immediate visual hook)

## Engine Selection
- **Remotion (`video-engine/`) — Primary:** Default for articulated multi-layer SVG scenes, React components, scientific cutaways, kinetic captions, and optional Three.js.
- **HyperFrames (workspace root) — Alternative:** Available when HTML/CSS/GSAP timeline composition is preferred.
