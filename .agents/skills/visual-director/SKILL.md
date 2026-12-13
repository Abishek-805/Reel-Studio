---
name: visual-director
description: Direct purposeful, intuitive 2D and 2.5D visual explanations, everyday comparisons, zoom reveals, and clear mobile framing in Remotion (primary) or HyperFrames without PowerPoint clutter.
---

# Visual Director (UnknownEnergy V4 · Clarity-Driven Edutainment)

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Use before building scenes in Remotion (`video-engine/`) or HyperFrames.

## Core V4 Philosophy: Teach With Eyes First
Never build visuals just to fill space or mimic a narrated slideshow. Every frame must do **at least one teaching job**:
1. Introduce a recognizable subject or familiar everyday feeling (`Frame 0` hook)
2. Compare familiar scale, speed, heat, or size side-by-side
3. Zoom inside or peel back a layer (`MagnifierLens` / cutaway) to expose hidden physics or biology
4. Show clear **cause -> effect** motion (`CauseEffectArrow`, heat conduction waves, fluid jet bubbles)
5. Deliver before/after contrast (`ComparisonSplit`) or clear step-by-step progression (`ProcessSequenceBar`)

## Reusable V4 Educational Primitives (`video-engine/src/components/`)
- `ComparisonSplit.tsx` — Side-by-side or before/after visual contrast (e.g., Wood vs Metal heat pull; Frozen Winter vs Thawed Spring)
- `MagnifierLens.tsx` — Smooth circular optical zoom highlighting microscopic cells, bubble cores, or grain texture without dashboard cards
- `CauseEffectArrow.tsx` — Animated clean curved flow arrows & concise labels tracing forces, heat flow, or signal pathways
- `ProcessSequenceBar.tsx` — Minimal unobtrusive visual chain (`Trigger -> Mechanism -> Result`) when multi-step sequencing aids memory
- `KineticCaptions.tsx` — Bold mobile-safe 3–6 word highlighted captions (`x: 80..900, y: 180..1500`)

## Art & Palette Standards
- Select palette, mood, and technique per topic (`Everyday Science` tactile scenes, `Space` deep-field parallax + scale spheres, `Animals` full-bleed natural habitats + articulated rigs, `Human Body` clean layered cutaways, `Low-Poly Three.js` strictly when 3D rotation clarifies spatial geometry).
- Minimum readable callouts `>= 24px`, high contrast inside safe zones (`x: 80..900, y: 180..1500`). Zero invented numbers, zero boxed slide headers, zero decorative spinning junk.

## Cohesive vector scene contract

Selected MengTo illustration techniques are adapted under MIT (see root attribution):
use a common edge hierarchy, limited material palette, and light/shadow treatment
across character, props and habitat. Pick one recipe per scene. Do not inherit the
examples' pink backgrounds, UI cards or decorative sparkles. Review silhouette and
two-tone values before final shading. Keep continuity notes for light direction,
limb lengths, joint positions, hero scale and camera axis. Make cutaways visibly
illustrative; do not invent a measured neural circuit or exact anatomical site.

## Recovery correction

Hybrid artwork is preferred when it gives richer cohesive scenes: existing ComfyUI
environments, organic shaded vector rigs, foreground/midground/background depth.
Do not interpret style consistency as a pure-vector requirement. Every major VO
beat needs a visible event; change action and viewpoint, not only camera scale.
The rejected 006 avatar/gradient preview is not a style template.
