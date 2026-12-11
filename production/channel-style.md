# Channel Style Guide — UnknownEnergy (Viral Reel Studio)

## Content Niche & Language
- **Channel:** **UnknownEnergy** (English animated science & surprising facts Shorts / Reels).
- **Topics:** Surprising scientific facts across animal biology, human physiology, space & astronomy, physics, chemistry, nature, engineering, psychology, and scientific discoveries.
- **Language:** English (energetic, conversational storytelling for the ear via `narration-direction`).
- **Duration:** `30–40 seconds` (**`30–38s` preferred tight sweet spot** — prefer a sharp `30–38s` story over an artificially stretched 40–45s video).

## Storytelling & Pacing Grammar
- **Write for the Listener, Not the Reader:** Write natural spoken stories using short connected sentences, contractions, contrasts, questions, and revelations — never textbook explanations or memorized paragraph recitation.
- **0–2s Hook First:** Lead immediately with curiosity or a surprising visual action. Avoid generic openings (*"Did you know"*, *"Today we'll learn"*) or mechanically repeating one rigid hook formula across every Short.
- **2–6s Curiosity Gap:** Pull the viewer forward cleanly with cause-and-effect curiosity.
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
- **Narrator:** Offline CPU **Chatterbox-Turbo-ONNX `q8`** (`ResembleAI/chatterbox-turbo-ONNX`, **MIT**) with the permanent **Michael** voice reference (`assets/voice-samples/chatterbox_michael_ref.wav`, Apache-2.0 `am_michael` prompt), synthesized in coherent paragraph/sentence blocks targeting **`~160–175 WPM` measured** (prioritising natural conversational delivery over fixed speed targets, trimming dead air, and applying only gentle pitch-preserving `atempo` if needed; fallback: **Kokoro `am_michael`**).
- **Master Format:** `1080x1920` (9:16), `30 FPS`, H.264 MP4, AAC `48 kHz` stereo (`-16 LUFS` target narration).
- **Required Publishing Package (`publishing.md`):** Recommended YouTube title, 3–5 title alternatives, description with verified sources, `#` hashtags, comma-separated YouTube tags, Instagram caption, suggested pinned comment, and thumbnail/cover-frame suggestion.
