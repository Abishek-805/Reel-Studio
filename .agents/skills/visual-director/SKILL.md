---
name: visual-director
description: Direct cinematic 2D and 2.5D vector art direction, color palettes, lighting, camera framing, and engine selection (Remotion primary, HyperFrames alternative).
---

# Visual Director (2D & 2.5D Cinematic Vector Style)

Use this skill before building scenes in either Remotion (`video-engine/`) or HyperFrames.

## Signature Channel Identity
- **Primary Style:** Clean, stylized, moderately detailed **2D & 2.5D educational vector animation** — organic articulated SVG subjects with natural proportions, subtle rim lighting/shading matched to the environment, parallax atmospheric backdrops, and integrated scientific cutaways that stay crisp and readable on mobile screens.
- **Default Palette:** Deep navy/teal/charcoal grounds (`#040b14`, `#0b2430`), natural subject-accurate colors, warm yellow (`#facc15`) or lime (`#a3e635`) / cyan (`#38bdf8`) accents for focal callouts.
- **Anti-Patterns (Forbidden):**
  - Overly geometric/boxy subjects next to rich backgrounds, or boxed slide/PowerPoint rectangles framing diagrams
  - Hyper-detailed/painterly assets that clip rigidly or break animation smoothness
  - Generic floating circles or unrelated stock slideshows
  - Videos where only captions move over a static background
  - Tiny unreadable labels or text outside platform safe zones (`x: 70..900`, `y: 220..1500` on `1080x1920`)
  - Blank Frame 0 (Frame 0 is the social thumbnail — always render an atmospheric visual hook immediately)

## Engine Selection
- **Remotion (`video-engine/`) — Primary:** Default for articulated multi-layer SVG scenes, React components, scientific cutaways, kinetic captions, and optional Three.js.
- **HyperFrames (workspace root) — Alternative:** Available when HTML/CSS/GSAP timeline composition is preferred.
