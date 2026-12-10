# Quality Control Report — `004-wood-frog-freeze-survival`

- **Render Inspected:** `projects/004-wood-frog-freeze-survival/renders/review.mp4`
- **Opening Preview Archived:** `archive/previews/004-wood-frog-freeze-survival/preview-opening.mp4` (`10.005s`, `300` frames)
- **Date:** 2026-12-10
- **Overall Result:** **PASS** (Ready for user review; not exported or published)

---

## 1. Technical Video & Audio Verification (`ffprobe` + `ffmpeg`)

| Check | Result | Target / Guardrail |
| :--- | :--- | :--- |
| Resolution & Aspect Ratio | `1080x1920` (9:16) | `1080x1920` (9:16) |
| Frame Rate & Frame Count | `30/1` (`30 FPS`), `1020` frames | `30 FPS`, `32–38s` |
| Duration | `34.005000s` | `32–38s` (`30–38s` UnknownEnergy sweet spot) |
| Video Codec & Bitrate | `h264`, `7,016,310` bps (`29,823,704` bytes) | H.264 MP4 |
| Audio Stream | `aac`, `48,000 Hz`, stereo (`2 ch`), `1596` frames | AAC Stereo |
| Audio Mean / Peak Level | `mean_volume: -19.0 dB` · `max_volume: -3.4 dB` | Headroom < `0 dBTP`, clear speech dominance |
| ESLint & TypeScript (`npm run lint`) | Passed (`exit 0`) | Clean lint + typecheck |

---

## 2. Narration Pacing & Hook (`am_fenrir`)

- **Spoken Copy:** `95` words (`32.56s` narration WAV) -> **`175.1 WPM` measured**, cleanly inside `170–190 WPM`.
- **Hook:** Opens Frame `0` on frosted *Rana sylvatica* as glowing heartbeat halts by `1.6s` (`HEARTBEAT: STOPPED`), transitioning cleanly through spring glint foreshadowing (`Frozen Without Dying?`).

---

## 3. Visual Inspection & Scientific Verification

Inspected rendered frames across all 5 scenes (`0.0s`, `2.5s`, `9.5s`, `13.5s`, `17.5s`, `20.5s`, `24.5s`, `29.0s`, `32.5s`):
- **Scene 1 (`0.00–6.40s`):** *Rana sylvatica* bandit mask + heart stopping under frost crystals against ComfyUI snowy boreal forest.
- **Scene 2 (`6.40–15.50s`):** Translucent cutaway with qualitative 3-segment body-water bar (`Two-Thirds Body Water Frozen`), `HEART & FLOW HALTED`, and `ICE OUTSIDE CELLS`.
- **Scene 3 (`15.50–21.40s`):** Unboxed cellular zoom showing jagged extracellular ice strictly outside living cells, then liver cryoprotectant surge (`Liver Floods Glucose & Urea`).
- **Scene 4 (`21.40–27.40s`):** `GLU` + `UREA` cryoprotectant interior turning cell amber into `UNFROZEN SYRUP`, protecting flexible membranes against external ice spikes.
- **Scene 5 (`27.40–34.00s`):** Smooth winter-to-spring forest crossfade (`winter_forest_bg.png` -> `spring_forest_bg.png`), frog skin warming back to cinnamon-tan, throat breathing & `HEARTBEAT ACTIVE` ECG kicking back on (`Frozen Pause. Spring Revival.`).
- **Zero scientific overclaims:** Explicitly specifies *wood frogs* and strictly extracellular freezing (never implying all frogs freeze or intracellular cytoplasm freezes solid).
