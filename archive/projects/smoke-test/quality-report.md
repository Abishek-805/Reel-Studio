# Smoke Test Quality Report — `CrocodileSmoke` & `ThreeTest`

## 1. Technical Validation (`ffprobe`)
- **Primary Smoke Test (`projects/smoke-test/review.mp4`):**
  - Video: `h264`, `1080x1920` (9:16), `30/1` FPS
  - Audio: `aac`, `48000 Hz`, `2` channels (from Piper TTS `en_US-libritts_r-medium`, CC BY 4.0)
  - Duration: `5.013s` (`150` frames), Size: `2,463,084` bytes (~`2.46 MB`)
  - Render Concurrency: `2` (configured in `video-engine/remotion.config.ts`)
- **Three.js Lightweight 3D Test (`projects/smoke-test/three-test.mp4`):**
  - Video: `h264`, `1080x1920` (9:16), `30/1` FPS
  - Duration: `3.000s` (`90` frames), Size: `535,459` bytes (~`535.5 KB`)

## 2. Visual Frame Inspection (`projects/smoke-test/frames/`)
Inspected `element-000.png`, `element-045.png`, `element-090.png`, `element-135.png`, and `three-frame-45.png`:
- **Frame 0:** Atmospheric twilight swamp, layered cypress silhouettes, underwater caustic shafts, crocodile eyes/snout at the waterline, topic badge, and word-synchronised captions visible immediately (no blank frame 0).
- **Mid/End Frames:** Smooth upward emergence, concentric expanding ripples, 2.5D parallax background shift, camera push-in, and animated anatomical callouts (`HIGH ORBITS`, `DORSAL NOSTRILS`, `DOME RECEPTORS`) with zero card overlap and clean caption word spacing.
- **3D Frame 45:** Faceted low-poly icosahedron renders cleanly with warm/teal lighting and zero artifacts.

## 3. Voice & Caption Pipeline Verification
- **Piper TTS (Primary Offline):** `en_US-libritts_r-medium` synthesized `video-engine/public/smoke/narration.wav` (`4.011s`, `-16 LUFS` normalized).
- **Whisper + Script Reconciliation:** `faster-whisper` + `difflib.SequenceMatcher` aligned all 13 words cleanly into `narration.captions.json`, `narration.srt`, and `narration.vtt`.
- **Edge TTS (Fallback):** Tested independently (`en-US-AndrewNeural`) -> `projects/smoke-test/edge_test.mp3` (`4.896s`) + captions.
