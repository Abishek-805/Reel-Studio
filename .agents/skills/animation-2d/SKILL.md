---
name: animation-2d
description: Build deterministic, frame-synchronized 2D/2.5D vector animations, articulated SVG rigs, scientific cutaways, parallax environments, and kinetic typography.
---

# 2D & 2.5D Vector Animation Engineering

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Use this skill when implementing scenes in `video-engine/src/` (Remotion) or `compositions/` (HyperFrames).

## Core Capabilities & Reusable Primitives
Located in `video-engine/src/animations/primitives.ts` and `video-engine/src/components/`:
- **Articulated SVG Rigs (`SvgCharacterRig.tsx`, `ArticulatedCrocodile`, etc.):** Build from volumetric 3D solids + cross-contours per `draw-better-svg` (`form-and-light.md`: warm light / cool shadow, never flat black shadows). Rig characters with `SvgCharacterRig` (`Idle×Morph` blend damping to `0.1` over `40%` sine easing during active transitions, bottom-center `50% 100%` ground pivots, synchronized blink cycles, unified face feature translate offsets, and follow-through joint arcs so bodies never move like stiff cardboard cutouts).
- **Motion Craft (`motion-design-craft`):** Cut on action, keep exits ~70% faster than entrances, vary easing by intent (`ease-out` enter, `ease-in` exit), avoid robotic linear transitions and dark purple-blob AI defaults.
- **Organic Scientific Cutaways:** Integrate anatomy diagrams directly over soft radial vignette backdrops (`radialGradient` fading to transparent) rather than boxed slide rectangles. Use contoured bone/tissue silhouettes, subtle texture cues (e.g., trabecular bone pores, mucosal folds, periodontal ligaments), `<clipPath>` / `<mask>` reveals, and cleanly spaced labels.
- **2.5D Parallax & Camera:** Multi-plane backgrounds moving at distinct depth ratios (`parallaxShift`), paired with smooth camera zoom/pan (`interpolate` with `easeInOutCubic` / `easeOutExpo`).
- **Procedural Effects:** Deterministic `waveCycle()` ripples, caustics, breathing flares, and suspended particles (zero `Math.random()` or CSS `@keyframes`).
- **Callouts & Diagrams:** `AnatomicalCallout` with animated SVG leader-line drawing (`drawPathOffset`) and pulsing anchors.

## Remotion Rules
- Drive all motion with `useCurrentFrame()` and `interpolate()` / `spring()`.
- Never use CSS transitions/animations or `Math.random()`.
- Inspect `remotion-markup` skill before modifying Remotion JSX.
