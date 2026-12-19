# Codex Handoff Report — `031-orange-balloon` (`v1`)

**Project:** `projects/031-orange-balloon` — *"Can an Orange Pop a Balloon?"*  
**Series:** *The Science of Strange Combos*  
**State:** `Awaiting approval` · `Unpublished` (`exportPath: null`)  
**QC Status:** Technical & visual QC **PASSED** (`READY_FOR_OWNER_REVIEW`); **subjective audio listening & final owner release approval pending (`never` auto-publish)**.

---

## 1. Multi-Agent Findings & Orchestration Summary

1. **Agent 1 (`research` — Creative & Retention Specialist):**
   - Mapped Aiden's `audio/raw.json` natural beat pauses (`4.64–5.20s`, `8.52–9.56s`, `12.16–12.78s`, `14.58–15.24s`, `17.82–18.24s`, `20.18–21.06s`, `22.82–23.38s`).
   - Added a recognizable halved orange beside the bent peel for instant citrus cue readability, eliminated dead holds after the Shot 01 burst (`1.83s -> 4.90s`), kept Shot 03 inside the physical rubber world (no Pineapple-style polymer diagrams), and audited `Thumbnail.tsx` mask windows.
2. **Agent 2 (`research` — Scientific Verification Researcher):**
   - Verified Claims **C1–C4** against ACS *Reactions*, CERN *Science in School* (2018 & 2022), and UNAV Museo de Ciencias (`research.md`, `claim-verification.md`).
   - Enforced zero combustion/sparks/mechanical blades, left-flank touch-free mist trajectory, simplified schematic solvent weakening, natural rubber/vulcanization/Mylar caveat, slow-mo/time-compression note, and face/eye/flame safety warning in `publishing.md`.
3. **Agent 3 (`research` — Animation & Cinematography Specialist):**
   - Audited early stills against `023-raisins-v2`, resolved table reflection blowout (`LightPost` configurable `mirror={0.26}`, `reflBlurBase={0.45}`), replaced `<instancedMesh>` single-frame blob artifacts with synchronous pooled `<mesh>` instances, fixed inner-wall droplet clipping, added grounded walnut tether weight + curling ribbons (`LandY = 0.002`), and fixed `evalBalloonRadius` crown equation (`sqrt(1 - tCap^2)` matching intact hemisphere).
4. **Agent 4 (`research` — Voice, Editing & SFX Specialist):**
   - Verified single continuous local Aiden take (`audio/dry.wav`, `25.040s`, `-19.11 LUFS` / `-3.41 dBTP` loudnorm input, `58` story words, `1.0` Whisper coverage, `~139 WPM`), calibrated `STORY_FRAMES = 762` (`25.40s` + `78`f untouched Studio `Engagement` = `840`f / `28.00s`), mixed `curiosity` music + `17` CC0/procedural SFX (`field.impact` excluded), and balanced `12` `KineticCaptions` clause pages (`captions/words.json`, `YouTube.srt`, `Follow.srt`).
5. **Agent 5 (`research` — Independent QC Specialist):**
   - **Pass 1 (`NEEDS_FIX`):** Caught Shot 04 ribbon-shell clipping (`f601–f605`), 1-frame vanishing shell (`f605 -> f606`), 12 empty trailing frames (`f606–f617`), severed cotton tether (`f55–f58` + thumbnails), grey `ringGeometry` shockwave circle (`f56–f64`), `f269–f270` missing droplet bridge, Shot 02 `UNKNOWNENERGY` wordmark collision, Shot 03 `"Limonene"` label edge overlap + soft target glow, static Shot 05 props, and small `thumbnail.json` hero scale.
   - **Pass 2 (`READY_FOR_OWNER_REVIEW`):** Confirmed every Critical & Minor defect resolved in freshly rendered frames/sheets (`flags: []` across all `6` scenes in `motion.json`, `4/5` or `5/5` across verified criteria `1–12` & `15`, Criteria `13–14` held `UNVERIFIED` pending owner audio playback). Applied final optional `thumbnail.json` vertical focus adjustment (`scale: 1.08`, `focus: [520, 800]`) and verified `cover-vertical.png` + `crop-audit-strip.png`.
- **Subagent Fallback Note:** Two custom implementation subagents (`animation-engineer`, `audio-metadata-engineer`) hit `HTTP 429 RESOURCE_EXHAUSTED`, so all implementation edits and sequential GPU/audio/render tasks were executed directly by the main coordinator with zero concurrent GPU saturation.

---

## 2. Final Output Paths (`projects/031-orange-balloon/`)

- **YouTube Cut (`28.00s`, `840`f, Subscribe):** `projects/031-orange-balloon/renders/YouTube.mp4` (`1080x1920`, `30/1` fps, `h264`, `aac 48 kHz stereo`, `20,409,264` bytes, `-15.50 LUFS`, `-2.78 dBTP` / `-2.8` True Peak `ebur128`, `100%` Whisper coverage)
- **Follow Cut (`28.00s`, `840`f, Follow UI):** `projects/031-orange-balloon/renders/Follow.mp4` (`1080x1920`, `30/1` fps, `h264`, `aac 48 kHz stereo`, `20,394,353` bytes, `-15.32 LUFS`, `-3.35 dBTP` / `-3.4` True Peak `ebur128`, `100%` Whisper coverage)
- **Opening Early Proof (`4.80s`, `144`f):** `projects/031-orange-balloon/proof/proof.mp4` (`3,583,210` bytes) & `projects/031-orange-balloon/proof/proof-muted.mp4`
- **Subtitles & Captions:** `projects/031-orange-balloon/renders/YouTube.srt`, `projects/031-orange-balloon/renders/Follow.srt` (mirrors at root `YouTube.srt`, `Follow.srt`), `projects/031-orange-balloon/captions/words.json`
- **Artwork & Crop Audits (`f56`):**
  - `projects/031-orange-balloon/renders/thumbnail-youtube.png` (`scale: 1.18`)
  - `projects/031-orange-balloon/renders/cover-vertical.png` (`scale: 1.08`)
  - `projects/031-orange-balloon/renders/cover-instagram-safe.png` (`scale: 1.06`)
  - `projects/031-orange-balloon/renders/thumbnail-alt.png` (`scale: 1.18`)
  - `projects/031-orange-balloon/renders/qc-frames/crop-audit-strip.png` (`1:1 / 4:5 / 3:4 / 16:9` composite)
- **Visual & QC Evidence:**
  - `projects/031-orange-balloon/renders/qc-frames/{yt-1s-sheet-1.png, yt-1s-sheet-2.png, yt-shot4-5-cut-598-617.png, follow-ending-sheet.png, crop-audit-strip.png}`
  - `projects/031-orange-balloon/renders/motion-frames/motion.json` + extracted `frame-*.jpg`
  - `.cache/031-v1-yt-qc/{report.json, speech.json, sheet-01.png, sheet-02.png}`
  - `.cache/031-v1-follow-qc/{report.json, speech.json, sheet-01.png, sheet-02.png}`
  - `projects/031-orange-balloon/quality-report.md`
  - `projects/031-orange-balloon/renders/publishing.md` (mirrored at `projects/031-orange-balloon/publishing.md`)

---

## 3. Created / Modified Files & Reusable Components

### Workspace & Engine Source (`031-orange-balloon`)
- `video-engine/src/projects/031-orange-balloon/`
  - `Film.tsx` — `OrangeBalloonV1YouTube` / `OrangeBalloonV1Follow` wrapped cleanly inside `StudioMaster`
  - `ProofEntry.tsx` — `4.80s` (`144`f) Early Visual Gate proof composition
  - `CitrusBalloonAssets.tsx` — Flexed curved navel peel (`evalRawOuterPeel` floor-clamped), halved orange, connected cotton tether + walnut weight, polar-tearing balloon shell (`sqrt(1 - tCap^2)` crown), floor-settled undulating ribbons, and pooled `OilDropletsActor`
  - `Shots02to05.tsx` — `Shot02MacroOilGlands` (pore swell beads + targeted `f269–f270` bridge) and `Shot03and04MacroBalloon` (approaching limonene droplet, local weakening blister, non-clipping ribbon unzip)
  - `materials.ts` — `1024x1024` citrus skin + bump maps, seasoned oak planks, `createLatexRubberShader` (micro-grain, radial tension ripples, solvent meniscus), `createLimoneneDropletShader`
  - `world.tsx` — Kitchen morning window, deep teal wall, shadows, grounded table
  - `cues.ts` — Monotone Hermite camera splines (`PROOF_CAM_KEYS`, `FILM_SHOT1..5_KEYS`), seeded PRNG, `evalBalloonRadius`, `camAtFilm`
  - `orangeAudit.ts` — Offline 144f proof + 840f film camera/contact/margin audit
  - `words.json` — Aligned Whisper caption timings (`12` clause pages)
  - `external-vendor/{lightkit.tsx, nature.ts, tex2.ts, tex3.ts}` — Project-local git-ignored external helpers (`lightkit.tsx` extended with optional `mirror` and `reflBlurBase` props for oak satin floor control)
- `video-engine/src/Root.tsx` — Registered `OrangeBalloonV1Proof`, `OrangeBalloonV1YouTube`, and `OrangeBalloonV1Follow` (all prior episodes preserved)
- `video-engine/public/031-orange-balloon/{base.wav, YouTube.wav, Follow.wav}` — Mastered static audio assets
- `projects/031-orange-balloon/` — `manifest.json`, `storyboard.json`, `sfx_cues.json`, `assets-manifest.json`, `thumbnail.json`, `quality-report.md`, `publishing.md`, `codex-handoff.md`, `youtube-transcript.txt`, `YouTube.srt`, `Follow.srt`, `audio/mix.wav`
- `production/production-queue.json` — Updated episode `031` to `Awaiting approval` (`Unpublished`)

### Reusable Capabilities Preserved Project-Locally
- **Pore-Gland Citrus Peel + Droplet Targeting (`CitrusBalloonAssets.tsx` / `Shots02to05.tsx`):** Floor-clamped `BufferGeometry` peel strip paired with surface-normal bead emission + pooled `<mesh>` spray safe for headless RTX 3050 single-frame rendering (avoids `<instancedMesh>` origin matrix stale reads).
- **Continuous Polar-Tearing Membrane & Tether (`CitrusBalloonAssets.tsx`):** Analytic ray-intersected dome (`sqrt(1 - tCap^2)` crown) + periodic seam normal averaging (`zero` UV seams) and moving tether endpoint vector tracking.
- **Satin Table Reflection Controls (`external-vendor/lightkit.tsx`):** Optional `mirror` and `reflBlurBase` props allow warm satin varnish reflections on `tableFloor` while staying git-ignored inside `031-orange-balloon/external-vendor/`.

---

## 4. Master Animated Shorts Skill Integration

- **Permanent Location (Git-Ignored):** `references/external/master-animated-shorts/` (`original/`, `skill/`, `verification/`; `133` files / `20,635,961` bytes verified cleanly in `verification/installation-report.md`).
- **Workspace Discovery:**
  - `.agents/skills.json` registers `references/external/master-animated-shorts` (`include_only: ["skill"]`) after explicit owner usage-rights confirmation.
  - `.agents/skills/master-animated-shorts-routing/SKILL.md` provides concise UnknownEnergy precedence routing (`StudioMaster`, `KineticCaptions`, local **Aiden**, `-16 ±1 LUFS`, `78`-frame `Engagement`, human approval gates).
- **Git Exclusion Verified:** `.gitignore` lines `72–74` exclude `/references/external/`, `/references/external/**`, and `/video-engine/src/projects/**/external-vendor/` (verified via `git check-ignore -v` and `git status --short`).

---

## 5. Known Technical Debt vs Clean `031` State

- **Clean inside `031` Native Files:** Scoped `eslint` across `Root.tsx` and all native `031-orange-balloon/*.{ts,tsx}` files exits `0`, `tsc --noEmit` reports zero errors inside `031-orange-balloon` or `Root.tsx`, and `orangeAudit.ts` passes (`0` violations across `144` proof + `840` film frames).
- **Expected External Upstream Debt:** `video-engine/src/projects/031-orange-balloon/external-vendor/tex3.ts:53` triggers `@typescript-eslint/no-unused-expressions` (left verbatim from upstream `references/external/master-animated-shorts/skill/references/source/src/tex3.ts`).
- **Pre-Existing Unrelated Workspace Debt (Untouched):**
  - `tsc --noEmit`: pre-existing errors in `src/projects/021-mint-v2/Entry.tsx`, `src/projects/023-raisins-v2/external-vendor/lightkit.tsx`, and `src/projects/030-pineapple-v2/external-vendor/lightkit.tsx`.
  - Repo-wide `npx eslint src`: pre-existing `.cjs` / legacy errors in untouched projects (`020-chilli-codex/render.cjs`, `021-mint-v2/*.cjs`, etc.).

---

## 6. Working Production & Verification Commands

```powershell
# 1. Scoped Lint + Offline 840f Camera/Margin Audit
cd video-engine
npx eslint src/Root.tsx src/projects/031-orange-balloon/Film.tsx src/projects/031-orange-balloon/ProofEntry.tsx src/projects/031-orange-balloon/CitrusBalloonAssets.tsx src/projects/031-orange-balloon/Shots02to05.tsx src/projects/031-orange-balloon/cues.ts src/projects/031-orange-balloon/materials.ts src/projects/031-orange-balloon/world.tsx src/projects/031-orange-balloon/orangeAudit.ts
npx esbuild src/projects/031-orange-balloon/orangeAudit.ts --bundle --platform=node --format=cjs --outfile=../.cache/031-orangeAudit.cjs; node ../.cache/031-orangeAudit.cjs

# 2. Bundle & Render Final Cuts Sequentially (RTX 3050 4 GB VRAM safe)
npx remotion bundle src/index.ts --out-dir ../projects/031-orange-balloon/.bundle-v1
npx remotion render ../projects/031-orange-balloon/.bundle-v1 OrangeBalloonV1YouTube ../projects/031-orange-balloon/renders/YouTube.mp4 --concurrency=2 --gl=angle
npx remotion render ../projects/031-orange-balloon/.bundle-v1 OrangeBalloonV1Follow ../projects/031-orange-balloon/renders/Follow.mp4 --concurrency=2 --gl=angle
cd ..

# 3. Artwork, Whisper QC, Motion Evidence, Studio Audits & Template Check
.\.venv\Scripts\python.exe scripts/studio_tools/thumbnails.py projects/031-orange-balloon projects/031-orange-balloon/renders/YouTube.mp4 projects/031-orange-balloon/renders/publishing.md projects/031-orange-balloon/renders
py -3 scripts/studio_tools/motion_evidence.py projects/031-orange-balloon/storyboard.json projects/031-orange-balloon/renders/YouTube.mp4 projects/031-orange-balloon/renders/motion-frames
.\.venv\Scripts\python.exe scripts/studio_tools/short.py qc projects/031-orange-balloon/renders/YouTube.mp4 projects/031-orange-balloon/youtube-transcript.txt .cache/031-v1-yt-qc --device cuda
.\.venv\Scripts\python.exe scripts/studio_tools/short.py qc projects/031-orange-balloon/renders/Follow.mp4 projects/031-orange-balloon/script.txt .cache/031-v1-follow-qc --device cuda
.\.venv\Scripts\python.exe scripts/studio_tools/check_template.py
.\.venv\Scripts\python.exe scripts/studio_tools/short.py board projects/031-orange-balloon/storyboard.json 840
.\.venv\Scripts\python.exe scripts/studio_tools/contract.py projects/031-orange-balloon
node scripts/studio_tools/audit_studio_project.mjs --project projects/031-orange-balloon --comp-dir video-engine/src/projects/031-orange-balloon --video projects/031-orange-balloon/renders/YouTube.mp4
node scripts/studio_tools/audit_studio_project.mjs --project projects/031-orange-balloon --comp-dir video-engine/src/projects/031-orange-balloon --video projects/031-orange-balloon/renders/Follow.mp4
```

---

## 7. Remaining Owner Review & Quality Notes

- **Initial Narration Rejected (See Section 8 Below):** Owner listening review rejected the initial `25.04s` `audio/dry.wav` narration as overly quiet, breathy, and whisper-like. Root-cause diagnosis and 3 crisp audition candidates now sit in `projects/031-orange-balloon/voice-audition/` awaiting take selection before re-aligning captions, SFX, animation timing, and MP4 exports.
- **Non-Blocking Minor Visual Notes:** Shot 05 props remain calm/subtle rather than high-energy (`change: 1.415`); `thumbnail-youtube.png` radial mask softly darkens the outer left halved-orange rim and outer right balloon edge.
- **No Auto-Publish:** Keep all deliverables in `projects/031-orange-balloon/renders/` until explicit owner approval to copy to `exports/` or upload.

---

## 8. Narration Rejection Root Cause, Reproducible Voice Fix & Audition Gate

### Root Cause (`audio/native.wav`, NOT Mix)
- Spectral and RMS forensics against `010-popcorn` (`qwen-audition/aiden.wav`), `023-raisins` v2 `take-a`, `020-chilli-codex`, and `027-paper-towel` confirmed that the breathy whisper defect originated in raw `Qwen3-TTS-1.7B-Aiden` synthesis (`projects/031-orange-balloon/audio/native.wav`):
  - Rejected `native.wav` (`25.04s`): `RMS -23.25 dBFS` (`volumedetect` `-23.2 dB` mean / `-5.8 dB` max), `ActRMS -19.42 dBFS`, `Peak -5.80 dBFS`, `92.9%` energy trapped in `120–500 Hz` (`6.5%` in `500–2500 Hz`), `Bands (100–350 / 350–1.2k / 1.2k–3.5k / 4k–10k) = 20.9 / 8.9 / -6.9 / -13.5`, decaying across `15–24s` to `-27.8, -29.0, -30.8, -25.7, -29.3, -33.1 dB` (`F0` down to `132.2 / 125.0 Hz` in Beat 4).
  - By comparison, approved references keep strong `350–1200 Hz` formant energy and clean mid projection (`010-popcorn`: `23.4 / 17.4 / +5.7 / -6.9`, `Mid 30.3%`, `F0 [129.7, 192.0, 258.1] Hz`; `023-raisins` `take-a`: `24.1 / 16.8 / +4.2 / -5.8`, `Mid 20.2%`, `F0 [103.2, 144.1, 231.9] Hz`).
  - `aiden.py balance()` (`dry.wav`: `-18.8 dB` mean, `-3.5 dB` peak, `ActRMS -15.95 dBFS`, `Mid 6.0%`) only adds slow gain, and `sound_design.py` (`mix.wav`: `Mid 6.1%`, `Lo 91.7%`) applies no vocal EQ.
- **Exact causes:**
  1. `031/narration-direction.json` expanded `"instruction"` to `791` chars (~3x normal `244–297` chars), removed the proven `"Tell a curious friend a kitchen science story in a warm, mature, confident American voice."` anchor, referenced `"Raisins take-a"` literally, and inserted dampening tokens (`"without shouting"` twice, `"Drop smoothly into a slightly quieter, curious tone"`, `"without exaggerating"`).
  2. `031/script.txt` used `\n\n` paragraph breaks between every sentence, resetting prosody and producing `1.04s` and `0.88s` inter-sentence energy drops.

### Reproducible Locked Aiden Generation Fix
- Use a single continuous paragraph in `script.txt` (no `\n\n`).
- Keep `--instructions` concise (`~260–295` chars), anchored on `"Tell a curious friend a kitchen science story in a warm, mature, confident American voice."` with positive energetic cues only (no `"without shouting"`, `"quieter"`, `"without exaggerating"`, or `"chest resonance"`, which degraded `"limonene"` into `"limonuni"` in tests).
- Keep `--voice aiden --language en --seed 1895`, `tempo = 1.0` natural speed, zero artificial pitch or EQ hacks, and preserve the approved shared engagement stems in `assets/audio/studio/`.

### Audition Candidates Awaiting Owner Selection
Full report: `projects/031-orange-balloon/voice-audition/audition-report.md`
Machine summary: `projects/031-orange-balloon/voice-audition/audition-analysis.json`

- **`take-a` (`Recommended` — `22.96s`, `~151.6 WPM`, `F0 [144.1, 207.8, 262.3] Hz`):** Popcorn-bright storyteller (`Dry Bands 23.1 / 17.3 / +2.7 / -9.9`, `+14.3 dB` raw / `+12.6 dB` dry presence-above-air, `58/58` Whisper `1.0` coverage, `"limonene,"` `0.9229`, ending punch `-11.7 dBFS` on `"work!"` `285.7 Hz`; payoff-to-subscribe `7.267s`, `-14.4 LUFS`, `-2.7 dBFS` peak). Clips: `voice-audition/clips/take-a-opening.wav`, `voice-audition/clips/take-a-payoff-to-subscribe.wav`.
- **`take-b` (`20.16s`, `~172.6 WPM`, `F0 [111.1, 164.9, 210.5] Hz`):** Chilli-pace punchy discovery with strongest native raw synthesis level (`-19.9 dB` mean, `-1.3 dB` peak, `Dry Bands 22.6 / 17.4 / +0.7 / -10.5`, `+13.5 dB` raw / `+11.2 dB` dry presence-above-air, `"limonene,"` `0.9431`; payoff-to-subscribe `6.433s`, `-15.1 LUFS`, `-2.7 dBFS` peak). Clips: `voice-audition/clips/take-b-opening.wav`, `voice-audition/clips/take-b-payoff-to-subscribe.wav`.
- **`take-c` (`22.40s`, `~155.4 WPM`, `F0 [125.0, 161.6, 205.1] Hz`):** Warm balanced educator (`Dry Bands 24.0 / 16.0 / +0.2 / -7.0`, `+7.0 dB` raw / `+7.2 dB` dry presence-above-air, `"limonene,"` `0.9186`; payoff-to-subscribe `6.833s`, `-15.6 LUFS`, `-2.7 dBFS` peak). Clips: `voice-audition/clips/take-c-opening.wav`, `voice-audition/clips/take-c-payoff-to-subscribe.wav`.

*(Completed renders in `renders/YouTube.mp4` and `renders/Follow.mp4` remain preserved until the owner selects a take for full re-alignment, re-mix, and re-render.)*
