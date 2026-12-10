# Channel Style Guide — Viral Reel Studio

## Content Niche & Language
- **Topics:** Surprising scientific facts across animal biology, human physiology, space & astronomy, physics, chemistry, nature, engineering, psychology, and scientific discoveries.
- **Language:** English (energetic, conversational storytelling for the ear via `narration-direction`).
- **Duration:** `30–45 seconds` (`34–40s` target sweet spot — never stretch a tight 34s story just to pad time).

## Storytelling & Pacing Grammar
- **0–3s Hook First:** Lead immediately with the most surprising fact and animate it happening on screen. Never open with generic phrases (*"Did you know"*, *"Today we'll learn"*) or slow background chemistry lectures.
- **3–6s Curiosity Gap:** Ask the clear question the hook creates.
- **Every 1.5–3s Meaningful Visual Development:** Use camera push-ins, mask/cutaway reveals, animated blood/energy flow, object state transformations, and SFX synchronization rather than lingering on static diagrams.
- **Memorable Ending:** Close on a crisp punchy insight or loop back cleanly without sluggish multi-card recaps.

## Visual Identity (Baseline: `001-crocodile-hidden-abilities` v2 & `002` v3)
- **Style:** Moderately detailed, polished, stylized **2D & 2.5D educational vector animation**.
- **Core Elements:**
  - Organic articulated SVG characters & anatomy with teal/moonlight rim highlights
  - ComfyUI SD 1.5 + StoryBookRedmond atmospheric backgrounds with 2.5D parallax where beneficial
  - Unboxed shaded scientific cutaways over soft radial vignette backdrops (zero boxy dashboard frames)
  - Minimal dashboard-like boxes — demonstrate biological/physical mechanisms visually (`>= 22–24px` labels inside `x: 70..900`, `y: 220..1500`; **never invent percentages, counters, or unverified metrics**)
  - Word-synchronised kinetic captions (`KineticCaptions.tsx`) with flex gap spacing + procedural SFX (`sound_design.py`)

## Voice & Technical Output
- **Narrator:** Offline Kokoro-82M (`am_fenrir`, Apache-2.0 weights, CPU) synthesized in coherent paragraph/sentence blocks targeting **165–185 WPM measured** (`--sentence-pause 0.14..0.18`, `--clause-pause 0.06..0.08`, speed tuned by actual `ffprobe` measurement).
- **Master Format:** `1080x1920` (9:16), `30 FPS`, H.264 MP4, AAC `48 kHz` stereo (`-16 LUFS` target narration).
