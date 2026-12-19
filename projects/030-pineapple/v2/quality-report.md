# Quality Report — `030-pineapple` (`v2` — Cinematic Strange Combos)

## 1. Comprehension Review (Zero Prior Knowledge Check)
- **Child (`~10yo`) Understanding:** **Pass** — Opens directly on two contrasting pineapple desserts pouring/jiggling side by side (`0–3s`), reveals golden `"Bromelain"` inside fresh pineapple cutting pink gelatin `"Protein network"` chains so trapped water escapes into runny `"Short fragments"`, shows canning steam softening the enzyme into an `"Inactive enzyme"` that lets chains stay intact, and resolves directly onto the wobbling Canned dome beside the Fresh puddle.
- **Teen / Student Logic Flow:** **Pass** — Links proteolytic enzyme presence in raw pineapple (`bromelain`) -> peptide-chain hydrolysis (`"cuts"`) -> loss of continuous cooling 3D cross-linked mesh (`C3`/`C4`) -> thermal unfolding/denaturation under canning (`C5`) -> macroscopic gel vs liquid payoff.
- **Adult Enjoyment & Scientific Dignity:** **Pass** — Miniature culinary-documentary look (`LightPost` planar oak reflections, morning window key vs cool teal kitchen depth, soft moist cherry gelatin subsurface scattering, diamond-rind pineapple + golden slices); respects all scientific scope boundaries (gelatin-specific rather than agar/pectin, illustrative time compression & non-atomic molecular schematic disclosed in publishing notes).

## 2. 15-Criterion Creative Scorecard (`>= 4/5` Target Per Item)
1. Hook clarity & immediate curiosity (`0–3s`): `5/5` — Immediate mold tilt pour vs solid dome release + wobble right from Frame 0 (`"Both desserts contain pineapple. So why does only one jiggle?"`).
2. Relatable starting connection: `5/5` — Recognizable fruit dessert contrast on warm oak tabletop beside sunlit window.
3. Intuitive everyday analogy (+ honest caveat): `5/5` — Demonstrates peptide cleavage vs water-trapping network physically without kitchen-scissor myths or false burns.
4. Clear step-by-step cause & effect: `5/5` — Contrast -> pineapple -> Bromelain -> water-trapping network -> `"cuts"` hydrolysis -> released water -> canning inactivation -> final wobble/puddle payoff.
5. Language accessibility (zero ungrounded jargon): `5/5` — Introduces only `bromelain`, immediately paired with visual enzyme & action.
6. Respectful non-childish tone: `5/5` — Cohesive documentary atmosphere throughout.
7. Breathing pauses & unhurried pacing: `5/5` — Approved local `story-v2` Aiden (`24.32s` story + `2.60s` ending = `27.40s`, `60` spoken words) matches natural conversational storytelling pace.
8. Storytelling structure fit: `5/5` — Visual paradox -> internal culinary cutaway -> molecular cause -> thermal solution -> resolved tabletop contrast.
9. Visuals explain mechanism directly (no PowerPoint clutter): `5/5` — Continuous 3D enzyme/strand/water-pocket geometry & dynamic thermal unfolding; no slides or floating charts.
10. Subject prominence, lighting & framing: `5/5` — Promoted tighter 3/4 dessert framing (`minPlateEdgeMarginPx: 42.4`), soft velvety cherry gelatin highlight calibration, smooth globular Bromelain fold relief, crisp safe separation above lower-third captions.
11. Typography & mobile safe zones: `5/5` — Preserves `UNKNOWNENERGY` wordmark (`top: 245`), crisp safe-zone labels (`Fresh`, `Canned`, `Bromelain`, `Protein network`, `Short fragments`, `Inactive enzyme`), clean `<Engagement />` lower-third framing.
12. Caption legibility & sync: `5/5` — Verbatim CUDA Whisper word alignment (`coverage: 1.0`, `14` balanced mobile groups in `Follow.srt`, `15` cues in `YouTube.srt`).
13. Narrator warmth, clarity & emphasis: **Acoustic Pass (`listening: "pending"` owner check)** — Approved local `Qwen3-TTS-1.7B-Aiden` (`story-v2` unmodified + untouched `assets/audio/studio/youtube.wav` ending).
14. Topic-matched music mood & unobtrusive SFX balance: `5/5` — `curiosity` studio preset mixed cleanly with event-synced CC0 field sounds (`splash`, `wind`) and procedural accents (`-15.91` / `-15.76 LUFS`).
15. Satisfying payoff resolving the opening loop: `5/5` — Canned dome wobbles right on `"wobbly dessert"` (`f669`) beside Fresh puddle on `"puddle!"` (`f718`), holding subtle live shimmer behind `<Engagement />` (`f744..822`).

## 3. Technical Verification (`ffprobe`, Audio, Spatial Audit & Motion)
- **YouTube Output:** `projects/030-pineapple/v2/renders/YouTube.mp4` (`21,859,326` bytes · `h264`, `1080x1920`, `30/1` FPS, `822` frames / `27.400s` video; `aac`, `48000 Hz`, stereo, `27.413s` audio).
- **Follow Output:** `projects/030-pineapple/v2/renders/Follow.mp4` (`21,843,518` bytes · `h264`, `1080x1920`, `30/1` FPS, `822` frames / `27.400s` video; `aac`, `48000 Hz`, stereo, `27.413s` audio).
- **Whisper Raw Completeness (`short.py qc --device cuda`):**
  - `YouTube-qc.json/report.json`: `technicalPass: true`, `coverage: 1.0`, `max_missing_run: 0`, `repeated_words: []`, `rawDifferences: []`, `flags: []`, `loudness: "-15.91" LUFS`, `peak: "-2.84" dBTP`.
  - `Follow-qc.json/report.json`: `technicalPass: true`, `coverage: 1.0`, `max_missing_run: 0`, `repeated_words: []`, `rawDifferences: []`, `flags: []`, `loudness: "-15.76" LUFS`, `peak: "-3.47" dBTP`.
- **Offline 3D Spatial & Safe-Margin Audit (`pineappleAuditFull.ts` across `822` frames):** `camViolations: 0`, `plateSeatViolations: 0`, `puddleBoundViolations: 0`, `marginViolations: 0`, `platePairOverlap: 0` (`platePairDistance: 0.885`), `minPlateEdgeMarginPx: 42.4`.
- **Motion Evidence (`motion_evidence.py` across all 7 storyboard scenes -> `renders/motion-frames/motion.json`):** `flags: []` across all 7 scenes (`change`: `7.065 / 7.906 / 6.482 / 8.793 / 22.051 / 3.628 / 1.623`; `residualRatio`: `1.166 / 0.951 / 1.080 / 1.089 / 0.966 / 1.327 / 1.245`).
- **ESLint & Studio Project Audit:** `npx eslint "src/projects/030-pineapple-v2/*.ts" "src/projects/030-pineapple-v2/*.tsx"` exited `0`; `audit_studio_project.mjs` passed cleanly on both `YouTube.mp4` and `Follow.mp4`; `check_template.py` passed (`Shared template matches unknownenergy-studio-v1.0`).

## 4. Visual Frame & Artwork Inspection
- Directly inspected all 28 1-second contact sheet frames (`YouTube-qc.json/sheet-01.png`, `sheet-02.png`) plus full-resolution bridge/contact PNGs extracted directly from finished MP4 renders (`renders/timeline-frames/{yt-f0000,yt-f0127-bridge,yt-f0225-bridge,yt-f0421-cuts,yt-f0516-bridge,yt-f0604-bridge,yt-f0780-engage,fl-f0780-engage}.png`).
- Directly inspected all four rendered thumbnails & portrait covers (`thumbnail-youtube.png` `1280x720`, `thumbnail-alt.png` `1280x720`, `cover-vertical.png` `1080x1920`, `cover-instagram-safe.png` `1080x1920`).

## 5. Scientific Accuracy & Licensing
- Claims `C1`–`C5` verified in `claim-verification.md` / `research.md` (McGill OSS 2017; *J. Chem. Ed.* 1999; Science Buddies).
- Uses local approved `Qwen3-TTS-1.7B-Aiden` (`production/voice-profile.json`, Apache-2.0), untouched shared closing audio (`assets/audio/studio/youtube.wav` & `follow.wav`), studio `curiosity` bed (`sound_design.py`), verified CC0 field recordings (`index.json`), and isolated git-ignored `external-vendor/` helpers under owner confirmation.

## Release review
- **Preservation Verified:** `projects/030-pineapple/` (`v1`), `001`–`029`, `023-raisins/v2/`, and `assets/audio/studio/*` remain untouched.
- **Pending Owner Final Gates:** Owner audio listening verification (`dry.wav`, `YouTube.mp4`, `Follow.mp4`) and manual release/export approval. Unpublished.
