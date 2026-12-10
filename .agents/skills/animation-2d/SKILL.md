---
name: animation-2d
description: Build deterministic, frame-synchronized 2D/2.5D vector animations, articulated SVG rigs, scientific cutaways, parallax environments, and kinetic typography.
---

# 2D & 2.5D Vector Animation Engineering

Use this skill when implementing scenes in `video-engine/src/` (Remotion) or `compositions/` (HyperFrames).

## Core Capabilities & Reusable Primitives
Located in `video-engine/src/animations/primitives.ts` and `video-engine/src/components/`:
- **Articulated SVG Rigs:** Separate `<g>` layers for head, jaw, eyes, limbs, tail, and internal organs with explicit transform pivots (`transformOrigin` / `rotate(deg, cx, cy)`).
- **Scientific Cutaways:** SVG `<clipPath>` / `<mask>` reveals separating surface anatomy from internal structures (e.g. waterlines, skin/bone cross-sections, replacement teeth).
- **2.5D Parallax & Camera:** Multi-plane backgrounds moving at distinct depth ratios (`parallaxShift`), paired with smooth camera zoom/pan (`interpolate` with `easeInOutCubic` / `easeOutExpo`).
- **Procedural Effects:** Deterministic `waveCycle()` ripples, caustics, breathing flares, and suspended particles (zero `Math.random()` or CSS `@keyframes`).
- **Callouts & Diagrams:** `AnatomicalCallout` with animated SVG leader-line drawing (`drawPathOffset`) and pulsing anchors.

## Remotion Rules
- Drive all motion with `useCurrentFrame()` and `interpolate()` / `spring()`.
- Never use CSS transitions/animations or `Math.random()`.
- Inspect `remotion-markup` skill before modifying Remotion JSX.
