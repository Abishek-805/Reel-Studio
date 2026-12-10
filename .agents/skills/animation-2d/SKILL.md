---
name: animation-2d
description: Build deterministic, frame-synchronized 2D/2.5D vector animations, articulated SVG rigs, scientific cutaways, parallax environments, and kinetic typography.
---

# 2D & 2.5D Vector Animation Engineering

Use this skill when implementing scenes in `video-engine/src/` (Remotion) or `compositions/` (HyperFrames).

## Core Capabilities & Reusable Primitives
Located in `video-engine/src/animations/primitives.ts` and `video-engine/src/components/`:
- **Articulated SVG Rigs (`ArticulatedCrocodile`, etc.):** Separate contoured `<g>` layers for head, brow, jaw, eyes, limbs, tail, and internal organs with explicit transform pivots (`transformOrigin` / `rotate(deg, cx, cy)`), organic body silhouettes, subtle scale plates, varied conical teeth, and subtle background rim lighting — keeping characters polished, stylized, and animation-friendly rather than overly simple primitives or cluttered painterly cutouts.
- **Organic Scientific Cutaways:** Integrate anatomy diagrams directly over soft radial vignette backdrops (`radialGradient` fading to transparent) rather than boxed slide rectangles. Use contoured bone/tissue silhouettes, subtle texture cues (e.g., trabecular bone pores, mucosal folds, periodontal ligaments), `<clipPath>` / `<mask>` reveals, and cleanly spaced labels.
- **2.5D Parallax & Camera:** Multi-plane backgrounds moving at distinct depth ratios (`parallaxShift`), paired with smooth camera zoom/pan (`interpolate` with `easeInOutCubic` / `easeOutExpo`).
- **Procedural Effects:** Deterministic `waveCycle()` ripples, caustics, breathing flares, and suspended particles (zero `Math.random()` or CSS `@keyframes`).
- **Callouts & Diagrams:** `AnatomicalCallout` with animated SVG leader-line drawing (`drawPathOffset`) and pulsing anchors.

## Remotion Rules
- Drive all motion with `useCurrentFrame()` and `interpolate()` / `spring()`.
- Never use CSS transitions/animations or `Math.random()`.
- Inspect `remotion-markup` skill before modifying Remotion JSX.
