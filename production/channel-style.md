# Channel Style Guide — UnknownEnergy (Viral Reel Studio)

## Content Niche & Language
- **Channel:** **UnknownEnergy** (English animated science & surprising facts Shorts / Reels).
- **Topics:** Surprising scientific facts across animal biology, human physiology, space & astronomy, physics, chemistry, nature, engineering, psychology, and scientific discoveries.
- **Language:** English (energetic, conversational storytelling for the ear via `narration-direction`).
- **Duration:** `30–40 seconds` (**`30–38s` preferred tight sweet spot** — prefer a sharp `30–38s` story over an artificially stretched 40–45s video).

## Storytelling & Pacing Grammar
- **0–2s Hook First:** Lead immediately with the most surprising fact and animate it happening on screen. Never open with generic phrases (*"Did you know"*, *"Today we'll learn"*) or slow background chemistry lectures.
- **2–6s Curiosity Gap:** Ask the crisp question the hook creates.
- **Every 1.5–3s Meaningful Visual Development:** Use camera push-ins, mask/cutaway reveals, animated fluid/energy flow, object state transformations, and SFX synchronization rather than lingering on static diagrams.
- **Topic-Specific Memorable Ending:** Close on a punchy, topic-specific insight rather than a generic ending or sluggish multi-card recap.

## Visual Identity (Baseline: `001-crocodile-hidden-abilities` v2 & `002` v3)
- **Style:** Moderately detailed, polished, stylized **2D & 2.5D educational vector animation**.
- **Core Elements:**
  - Organic articulated SVG characters & anatomy with teal/moonlight rim highlights
  - ComfyUI SD 1.5 + StoryBookRedmond atmospheric backgrounds with 2.5D parallax where beneficial
  - Unboxed shaded scientific cutaways over soft radial vignette backdrops (zero boxy dashboard frames)
  - Minimal dashboard-like boxes — demonstrate biological/physical mechanisms visually (`>= 22–24px` labels inside `x: 70..900`, `y: 220..1500`; **never invent percentages, counters, or unverified metrics**)
  - Word-synchronised kinetic captions (`KineticCaptions.tsx`) with flex gap spacing + procedural SFX (`sound_design.py`)

## Voice & Technical Output
- **Narrator:** Offline Kokoro-82M (`am_fenrir`, Apache-2.0 weights, CPU) synthesized in coherent paragraph/sentence blocks targeting **170–190 WPM measured** (adjusted for clarity, `--sentence-pause 0.12..0.16`, `--clause-pause 0.05..0.07`, speed tuned by actual `ffprobe` measurement).
- **Master Format:** `1080x1920` (9:16), `30 FPS`, H.264 MP4, AAC `48 kHz` stereo (`-16 LUFS` target narration).
- **Required Publishing Package (`publishing.md`):** Recommended YouTube title, 3–5 title alternatives, description with verified sources, `#` hashtags, comma-separated YouTube tags, Instagram caption, suggested pinned comment, and thumbnail/cover-frame suggestion.
