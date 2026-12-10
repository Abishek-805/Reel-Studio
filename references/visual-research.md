# Visual Research & Channel Style Guide

## Primary Visual Direction
- **Signature Style:** Premium cinematic **2D & 2.5D vector animation** (layered SVG illustrations with articulated body parts, parallax environments, dynamic lighting/caustics, scientific cutaways via SVG masks, kinetic typography, and word-synchronised captions).
- **Primary Engine:** Remotion (`video-engine/`, `1080x1920`, `30 FPS`, H.264 MP4 + AAC).
- **Alternative Engine:** HyperFrames (`index.html`, `compositions/`).
- **3D Policy:** Lightweight Three.js (`@remotion/three` + `@react-three/fiber`) only when 3D geometry genuinely clarifies spatial/mechanical concepts, tuned for 4 GB VRAM (`RTX 3050`) and 16 GB RAM (`concurrency: 2`).

## Reference Channel Patterns (Creative Study — Never Copy)

| Reference Channel | Key Techniques Studied | How We Adapt for Our Original Identity |
|---|---|---|
| **Zack D. Films** | Immediate visual hook in 0–2s, camera push-ins, anatomical cutaway clarity, curiosity-driven pacing | Use 2.5D layered SVG cutaways + animated callout leaders + parallax zoom instead of heavy photorealistic 3D |
| **Kurzgesagt – In a Nutshell** | Rich cohesive palettes, layered depth, smooth object transforms, crisp scientific diagrams | Deep navy/teal/charcoal grounds (`#07111a`, `#0c1f2c`), natural subject colors, warm yellow/lime accents (`#facc15`, `#a3e635`) |
| **MinuteEarth** | Visual size/scale comparisons, accessible animal & nature storytelling, clear metaphors | Keep metaphors ultra-clear, continuous motion every 2–4s, avoid clutter |
| **The Infographics Show** | Animated characters, object comparisons, kinetic counters & labels | Use articulated SVG characters/animals + kinetic counters + crisp lower-third/upper-safe captions |

## 40-Second Retention Structure
1. **0–3s Visual Hook:** Immediate unexpected visual + curiosity question on frame 0 (no intro logo).
2. **3–8s Establish Question:** Frame the mystery visually.
3. **8–17s First Scientific Reveal:** Animated mechanism / cutaway.
4. **17–26s Build Curiosity:** Second surprising detail or comparison.
5. **26–35s Strongest Reveal:** Most memorable visual explanation.
6. **35–40s Payoff / Natural Loop:** Satisfying takeaway linking back to the opening image.

## Safe-Zone Rules (1080x1920)
- Keep all captions, callouts, and essential labels inside `top >= 220px`, `bottom <= 1500px`, `left >= 70px`, `right <= 900px` (avoids TikTok/Reels/Shorts UI buttons and descriptions).
