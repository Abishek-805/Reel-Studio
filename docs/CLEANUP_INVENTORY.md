# Cleanup & Storage Inventory — Viral Reel Studio (`UnknownEnergy`)

- **Date:** 2026-12-10
- **Git Checkpoint Before Cleanup:** `027f454` (`main`)

## 1. Storage Summary

| Metric | Before Cleanup | After Cleanup | Change |
| :--- | :--- | :--- | :--- |
| Workspace Total Size | `10.931 GB` (`11,192.93 MB`) | `10.823 GB` (`11,083.26 MB`) | **`-109.67 MB`** recovered |
| `C:` Drive Free Space | `122.729 GB` | `122.820 GB` | **`+0.091 GB`** |

---

## 2. Automatically Removed Confirmed Disposable Files

Verified unreferenced by any Remotion `src/` file, Python automation script, skill, or `.cache_index.json` entry:

| Item Removed | Count / Size | Reason Safe to Remove |
| :--- | :--- | :--- |
| `projects/crocodile-hidden-abilities/frames/` | `10` PNGs · `18.099 MB` | Extracted v1 QC stills (reproducible anytime from preserved `review.mp4`) |
| `projects/crocodile-hidden-abilities/frames-v2/` | `7` PNGs · `13.036 MB` | Extracted v2 stills (reproducible from `review-v2.mp4`) |
| `projects/crocodile-hidden-abilities/frames-v2-qc/` | `7` PNGs · `6.359 MB` | Extracted v2 QC stills |
| `projects/002-octopus-three-hearts/renders/draft-frames/` | `8` PNGs · `14.134 MB` | Extracted v1 draft stills (reproducible from preserved `review.mp4`) |
| `projects/002-octopus-three-hearts/renders/frames-qc/` | `7` PNGs · `4.674 MB` | Extracted v1 QC stills |
| `projects/002-octopus-three-hearts/renders/frames-v2-qc/` | `7` PNGs · `4.708 MB` | Extracted v2 QC stills |
| `projects/002-octopus-three-hearts/renders/frames-v3-preview/` | `7` PNGs · `5.967 MB` | Extracted v3 opening preview stills |
| `projects/002-octopus-three-hearts/renders/frames-v3-qc/` | `10` PNGs · `7.490 MB` | Extracted v3 QC stills (results logged in `quality-report-v3.md`) |
| `archive/projects/smoke-test/frames/` | `4` PNGs · `3.476 MB` | Archived smoke-test still extraction (`review.mp4` preserved) |
| `archive/projects/hybrid-crocodile-test/frames/` | `4` PNGs · `10.209 MB` | Archived hybrid test still extraction (`review.mp4` preserved) |
| `tools/ComfyUI/output/vrs_*.png` | `10` PNGs · `13.410 MB` | Raw ComfyUI server spool copies; `.cache_index.json` & Remotion point solely to `video-engine/public/` and `assets/illustrations/` |
| `tools/ComfyUI/input/element-045.png` | `1` PNG · `0.838 MB` | Old ControlNet smoke-test input copy |
| `scripts/__pycache__/` + `tools/ComfyUI/comfy/**/__pycache__/` | Rebuildable bytecode (`~4.5 MB`) | Regenerated automatically by Python at runtime |

---

## 3. Archived (Preserved Non-Destructively)

- `projects/002-octopus-three-hearts/renders/preview-v3-opening.mp4` -> `archive/previews/002-octopus-three-hearts/preview-v3-opening.mp4` (`10.553 MB`) — superseded by complete `review-v3.mp4`.

---

## 4. Non-Disposable Items Preserved (Require User Approval to Remove)

| Path | Size | Notes |
| :--- | :--- | :--- |
| `projects/crocodile-hidden-abilities/review.mp4` (v1) | `20.718 MB` | Preserved original crocodile render (`v2` also kept + exported) |
| `projects/002-octopus-three-hearts/renders/review.mp4` & `review-v2.mp4` | `40.491 MB` total | Preserved earlier full renders alongside `review-v3.mp4` |
| `assets/voice-samples/crocodile/` & `octopus-pacing/` | `17.740 MB` total | Audition comparison WAVs & documented benchmarks |
| `video-engine/src/archive/` + `video-engine/public/smoke/` + `hybrid-crocodile/` | `~4.87 MB` | Retained so registered Remotion compositions (`CrocodileSmoke`, `CrocodileHybrid`, `ThreeTest`) remain buildable |
| `video-engine/src/Composition.tsx` | `< 1 KB` | Unused default Remotion starter component (zero imports) |
| `Raw Footage/` & `Style Reference/` | `0 MB` (empty) | Unused placeholder directories from initial repo setup |

All core runtimes, models (`DreamShaper 8`, `StoryBookRedmond`, `ControlNet Canny`, `RealESRGAN`, `Kokoro-82M`, `Piper`, `Whisper`, `FFmpeg`, `Remotion`, `HyperFrames`), scripts, skills, and published/approved assets remain completely intact.
