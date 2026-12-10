# Channel Style Guide — Viral Reel Studio

## Content Niche & Language
- **Topics:** Surprising scientific facts across animal biology, human physiology, space & astronomy, physics, chemistry, nature, engineering, psychology, and scientific discoveries.
- **Language:** English (conversational, spoken-for-the-ear delivery via `narration-direction`).
- **Duration:** `30–45 seconds` (`38–42s` target sweet spot).

## Visual Identity (Baseline: `001-crocodile-hidden-abilities` v2)
- **Style:** Moderately detailed, polished, stylized **2D & 2.5D educational vector animation**.
- **Core Elements:**
  - Organic articulated SVG characters & anatomy (contoured limbs, natural proportions, subtle scales/shading, teal/moonlight rim highlights)
  - ComfyUI SD 1.5 + StoryBookRedmond atmospheric backgrounds with 2.5D parallax where beneficial
  - Unboxed shaded scientific cutaways over soft radial vignette backdrops (zero boxy dashboard frames)
  - Clean, mobile-legible scientific callouts (`>= 22–24px` inside platform safe zones `x: 70..900`, `y: 220..1500`)
  - Minimal dashboard-like boxes — prefer explaining biological/physical mechanisms directly through visual animation and qualitative indicators (**never invent percentages, counters, or unverified metrics**)
  - Word-synchronised kinetic captions (`KineticCaptions.tsx`) with generous flex gap spacing
  - Synchronized original procedural ambient pads, environmental audio, and SFX (`sound_design.py`)
- **Avoid:** Hyper-detailed photorealism, stiff slideshows, cluttered text, boxed PowerPoint-style diagrams, or static backgrounds where only captions move.

## Voice & Technical Output
- **Narrator:** Offline Kokoro-82M (`am_fenrir`, Apache-2.0 weights, CPU) using `narration-direction.json` cues (natural punctuation, strategic pauses `<= 0.40s`, subtle speed variation `0.94..1.05`).
- **Master Format:** `1080x1920` (9:16), `30 FPS`, H.264 MP4, AAC `48 kHz` stereo (`-16 LUFS` target narration).
