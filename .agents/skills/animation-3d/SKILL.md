---
name: animation-3d
description: Add lightweight, deterministic Three.js and React Three Fiber 3D animations in Remotion optimized for 4 GB VRAM (RTX 3050) and 16 GB RAM.
---

# Lightweight 3D Animation (`@remotion/three`)

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Use this skill only when 3D spatial rotation, anatomy, or geometry genuinely improves educational clarity over 2D/2.5D SVG.

## Hardware Guardrails (RTX 3050 4 GB VRAM · 16 GB RAM)
- Keep polygon counts low (`flatShading`, low-poly meshes, simple `meshStandardMaterial` / `meshBasicMaterial`).
- Avoid heavy post-processing passes, volumetric fog shaders, or high-resolution PBR shadow maps.
- Render with `concurrency: 2` (`video-engine/remotion.config.ts`).

## Remotion Rules
1. Wrap 3D content in `<ThreeCanvas width={width} height={height}>` from `@remotion/three`.
2. **Never** use `useFrame()` from `@react-three/fiber` — drive all rotation, position, and scale strictly from `useCurrentFrame()`.
3. Any `<Sequence>` inside `<ThreeCanvas>` must set `layout="none"`.
4. Reference `video-engine/src/components/ThreeDemoScene.tsx` as the baseline template.
