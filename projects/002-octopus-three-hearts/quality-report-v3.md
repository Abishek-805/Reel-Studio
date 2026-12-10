# Quality Control Report — `002-octopus-three-hearts` (`v3`)

- **Render Inspected:** `projects/002-octopus-three-hearts/renders/review-v3.mp4`
- **Opening Preview:** `projects/002-octopus-three-hearts/renders/preview-v3-opening.mp4` (`14.016s`, `420` frames)
- **Preserved Prior Renders:** `projects/002-octopus-three-hearts/renders/review.mp4` (v1) and `projects/002-octopus-three-hearts/renders/review-v2.mp4` (v2) untouched
- **Date:** 2026-12-10
- **Overall Result:** **PASS** (Ready for user review; not exported or published)

---

## 1. Technical Video & Audio Verification (`ffprobe` + `ffmpeg`)

| Check | Result | Target / Guardrail |
| :--- | :--- | :--- |
| Resolution & Aspect Ratio | `1080x1920` (9:16) | `1080x1920` (9:16) |
| Frame Rate & Frame Count | `30/1` (`30 FPS`), `1200` frames | `30 FPS`, `30–45s` |
| Duration | `40.000000s` | `30–45s` |
| Video Codec & Bitrate | `h264`, `5,287,562` bps total (`26,437,810` bytes) | H.264 MP4 |
| Audio Stream | `aac`, `48,000 Hz`, stereo (`2 ch`), `1877` audio frames | AAC Stereo |
| Audio Mean / Peak Level | `mean_volume: -18.9 dB` · `max_volume: -3.8 dB` (`volumedetect`) | Balanced mix, headroom < `0 dBTP` |
| ESLint & TypeScript (`npm run lint`) | Passed (`exit 0`) | Clean lint + typecheck |

---

## 2. Narration Speed & Hook Upgrades (`am_fenrir`)

- **Auditions Completed:** `assets/voice-samples/octopus-pacing/SPEED_AUDITIONS.md`
  - Hook-only tests (`26` words): `1.10` (`7.893s`, `197.6 WPM`), `1.15` (`7.723s`, `202.0 WPM`), `1.20` (`7.509s`, `207.7 WPM`).
  - Full-script tests (`112` words): `1.04` (`34.763s`, `193.3 WPM`), `1.08` (`34.251s`, `196.2 WPM`), `1.12` (`33.547s`, `200.3 WPM`).
- **Final Directed Narration (`video-engine/public/octopus-three-hearts/narration.wav`):**
  - Coherent 3-block synthesis (`speed: 1.10 / 1.08 / 1.06`, `0.14s` inter-block pauses, `0.12–0.13s` sentence pauses) — zero choppy phrase slicing.
  - **Measured Rate:** `112` words / `39.171s` = **`171.6 WPM`** (squarely inside `165–185 WPM`).
- **Hook Upgrade:** Selected hook `9.5/10` opens immediately (`0.00s`) with *"An octopus has three hearts. But here's the weird part — its main heart can actually stop beating when it swims!"* alongside live mantle three-heart cutaway, siphon jet ring bursts, and an amber central-heart pause highlight by `4.8s`.

---

## 3. Visual Pacing & Frame Inspection (`frames-v3-qc/` + `frames-v3-preview/`)

Inspected extracted PNGs across all 5 scenes (`0.0s`, `2.5s`, `3.25s`, `4.8s`, `5.0s`, `7.0s`, `10.0s`, `10.5s`, `13.5s`, `14.0s`, `19.5s`, `22.5s`, `27.5s`, `32.5s`, `37.5s`):

1. **Scene 1 — Hook (`0.00–7.87s`, `236f`):** Immediate 3-heart reveal (`0.0s`), siphon jet thrust + tilt (`2.5s`), amber central heart pause + `SYSTEMIC HEART: PAUSED` (`4.8–5.0s`), and chest push-in (`7.0s`).
2. **Scene 2 — Three-Heart Circuit (`7.87–15.83s`, `239f`):** `STEP 1 · GILL OXYGENATION` (`10.0–10.5s`) highlights the 2 outer gill hearts + feathered gills; `STEP 2 · CENTRAL BODY PUMP` (`13.5–14.0s`) transitions smoothly to gold systemic arterial pulses feeding brain & arms.
3. **Scene 3 — Copper-Blue Blood (`15.83–23.53s`, `231f`):** Dashboard clutter removed; crisp unboxed `Fe²⁺` vs `Cu⁺` radial electron-shell graphics (`19.5s`) transitioning to cold-water ice shimmer (`22.5s`).
4. **Scene 4 — Jet Pause vs Steady Crawl (`23.53–34.10s`, `317f`):** High-speed jet squeeze (`27.5s`) with amber compression arrows, `MAIN HEART PAUSED`, and qualitative 5-bar `ENERGY: LOW` meter (no invented numeric `%`); settles onto seabed (`32.5s`) with `BEATING` status and `STEADY CRAWL` meter.
5. **Scene 5 — Payoff (`34.10–40.00s`, `177f`):** Clean non-dashboard closing card (`THREE HEARTS · BLUE BLOOD` / `Nature Is Strange.`) at `37.5s`.
6. **Captions & Safe Zones:** Bold mobile captions stay inside safe bounds (`x: 70..900`, `y: 220..1500`); em-dash spacing (`part — its`) renders cleanly; zero overlapping or truncated labels.

---

## 4. Scientific Accuracy & Permanent Rules Check

- Zero invented numerical stats, percentages, or unverified pressure gauges.
- Swimming vs. crawling framing remains non-absolute (jet bursts squeeze vessels and temporarily pause the systemic heart; crawling preserves steady circulation).
- Hemocyanin (`Cu⁺`) blue copper protein linked clearly to oxygen transport in cold seawater without oversimplification.
- All 8 permanent channel docs & skills updated (`AGENTS.md`, `production/channel-style.md`, `scriptwriter`, `narration-direction`, `voice-production`, `visual-director`, `create-short`, `video-quality-check`).
