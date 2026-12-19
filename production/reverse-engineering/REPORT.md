# UnknownEnergy Deep Reverse Engineering & Reconstruction Examination Report

**Scope:** Evidence-based reverse engineering of UnknownEnergy's 9 current-style films (`010`–`017` approved + `020-chilli-codex` reference), root-cause failure diagnosis of rejected chilli proofs (`018`, `019-v3`, `019-v4`), and an isolated editable Remotion reconstruction of `020-chilli-codex` Shot #2 (`4.47 s`, Boy bite -> pause -> wince -> tear -> 4.5x mouth zoom).  
**Review Gate Status:** Complete Steps 1–9 & 11–12 delivered below; **held cleanly at Owner Review Gate before Step 10 (`01-mint` transfer scene)** without altering shared templates, approved productions, `020-chilli-codex`, or active Codex work (`021-mint`–`030-pineapple`).

---

## 1. Skill Installation & Environment Verification

- **`rea-video` (`JuneYaooo/rea-video`, Apache-2.0):**
  - Pre-installed cleanly by Codex inside an isolated `uv` tool environment: `C:\Users\ashek\.local\bin\rea-video.exe` (`0.1.0`, pinned commit `651aa44091a1856b76312fa2bde69e7c5941c50c` per `uv-receipt.toml`), skill files under `C:\Users\ashek\.codex\skills\rea-video\`.
  - Dependencies (`METADATA`): `numpy<3,>=1.24`, `opencv-python-headless<5,>=4.8`, `Pillow>=9.0`, `PyYAML>=6.0`, `videomd>=1.2`, `onnxruntime>=1.16`. Optional `rapidocr` (`[ocr]`) is absent in this env (`OCR disabled` warning logged).
  - Verified commands: `rea-video.exe --help` and `rea-video.exe prefs lang en` (`lang=en` active in `~/.rea-video`).
  - Note: Running `npx --yes skills add JuneYaooo/rea-video -g -a antigravity -y` failed on TLS clone trust (`schannel: SEC_E_UNTRUSTED_ROOT 0x80090325`); TLS checks were never bypassed and existing verified local `rea-video.exe` was used cleanly.
- **`rea` (`morluto/rea` / `rea-agents@7.1.0`, MIT):**
  - Tested `npx --yes rea-agents@7.1.0 --help` from `$env:TEMP`; installer exited cleanly with Node engine requirement: `REA requires Node.js 22.x (>=22.23.4), 24.x (>=24.22.1), 26.12.1+; this process runs Node.js 24.19.0`.
  - `C:\Users\ashek\.gemini\config\mcp_config.json` (`0` bytes) was left untouched. Per instruction (*"Use direct source inspection first"*), full Remotion/SVG/Canvas source code on disk provided exact implementation observability without upgrading host runtimes or bypassing checks.

---

## 2. Decomposed & Visually Reviewed `VIDEO.md` Inventory (`production/reverse-engineering/`)

Full ONNX stem separation ran on priority leaders `020-chilli-codex`, `016-brain-freeze`, and `017-bread-rising`; `--no-stems --no-moments --lang en` ran on remaining targets paired with full `ffprobe` / `ffmpeg ebur128` mix analysis and `sfx_cues.json` audit. All 12 packages received manual `review` + visually verified `apply-review` (`antigravity`) against `storyboard.jpg` + `shots/*.jpg`.

| Target | Duration / Size | Shots | Stems | Merged Confidence & Mix Verdict (`VIDEO.md`) | EBU R128 Audio (`ffprobe` / `ffmpeg`) | Package |
|---|---|---:|---|---|---|---:|
| **`020-chilli-codex`** | `30.6s` `1080x1920` | 7 | Yes (`78.3 BPM`) | `0.834` (`85.4%` `code_render`, `14.6%` `ai_video`*) | `-15.5 LUFS`, `2.9 LU`, `-2.7 dBFS` | [020 VIDEO.md](020-chilli-codex/VIDEO.md) |
| **`016-brain-freeze`** | `37.0s` `1080x1920` | 6 | Yes (`121.6 BPM`) | `0.873` (`100%` `code_render`) | `-15.4 LUFS`, `3.0 LU`, `-2.8 dBFS` | [016 VIDEO.md](016-brain-freeze/VIDEO.md) |
| **`017-bread-rising`** | `30.0s` `1080x1920` | 6 | Yes (`101.3 BPM`) | `0.896` (`100%` `code_render`) | `-15.4 LUFS`, `2.5 LU`, `-2.7 dBFS` | [017 VIDEO.md](017-bread-rising/VIDEO.md) |
| **`014-soda`** | `35.0s` `1080x1920` | 6 | `--no-stems` (`94 BPM`) | `0.881` (`100%` `code_render`) | `-15.5 LUFS`, `2.2 LU`, `-2.6 dBFS` | [014 VIDEO.md](014-soda/VIDEO.md) |
| **`010-popcorn`** | `34.6s` `1080x1920` | 3 | `--no-stems` (`130.8 BPM`) | `0.900` (`100%` `code_render`) | `-15.6 LUFS`, `2.1 LU`, `-2.7 dBFS` | [010 VIDEO.md](010-popcorn/VIDEO.md) |
| **`011-onion`** | `35.0s` `1080x1920` | 7 | `--no-stems` (`92.3 BPM`) | `0.847` (`71.6%` `code_render`, `28.4%` `ai_video`*) | `-15.5 LUFS`, `2.8 LU`, `-2.7 dBFS` | [011 VIDEO.md](011-onion/VIDEO.md) |
| **`012-gum`** | `36.0s` `1080x1920` | 12 | `--no-stems` (`141.6 BPM`) | `0.903` (`100%` `code_render`) | `-15.5 LUFS`, `2.7 LU`, `-2.8 dBFS` | [012 VIDEO.md](012-gum/VIDEO.md) |
| **`013-apple`** | `34.0s` `1080x1920` | 4 | `--no-stems` (`166.7 BPM`) | `0.913` (`100%` `code_render`) | `-15.6 LUFS`, `2.4 LU`, `-2.5 dBFS` | [013 VIDEO.md](013-apple/VIDEO.md) |
| **`015-chocolate`** | `38.0s` `1080x1920` | 8 | `--no-stems` (`121.6 BPM`) | `0.906` (`100%` `code_render`) | `-15.2 LUFS`, `2.4 LU`, `-2.6 dBFS` | [015 VIDEO.md](015-chocolate/VIDEO.md) |
| **`018-rejected-v1`** | `17.2s` `540x960` | 5 | Silent | `0.895` (`100%` `code_render` Canvas 2D) | No audio stream | [018 VIDEO.md](018-rejected-v1/VIDEO.md) |
| **`019-rejected-v3`** | `25.0s` `1080x1920` | 6 | Silent | `0.844` (`80.0%` `code_render`, `20.0%` `ai_video`*) | No audio stream | [019-v3 VIDEO.md](019-rejected-v3/VIDEO.md) |
| **`019-rejected-v4`** | `5.0s` `1080x1920` | 2 | Silent | `0.821` (`100%` `code_render`, tool flagged shot #2 as `still_motion` `75%`) | No audio stream | [019-v4 VIDEO.md](019-rejected-v4/VIDEO.md) |

*\*Bayesian fusion note:* Where automated pixel heuristics initially scored radial gradient skin/cellular textures above ~`0.69` `ai_video` (`020` shot #2 = `0.732`, `011` shot #4 = `0.720`, `019-v3` shot #2 = `0.690`), `rea-video`'s calibrated fusion (`review.py` `AGENT_WEIGHT=0.85`) retains the tool prior in the blended verdict column while recording the `disputed` flag alongside our verified `100% code_render` source proof.

---

## 3. Core Knowledge Artifacts Produced

1. **Frame-to-Code Reference Maps + Audio Timing Analysis:** [FRAME-TO-CODE-MAPS.md](FRAME-TO-CODE-MAPS.md) (plus extracted keyframe proof panels `evidence/priority-keyframes-row{1..4}.jpg`).
2. **Dimensional Artwork, Young Boy Construction & Reusable Kit Inventory:** [ARTWORK-AND-BOY-RIG-ANALYSIS.md](ARTWORK-AND-BOY-RIG-ANALYSIS.md).
3. **Side-by-Side Successful vs Rejected Comparisons & Failure Diagnosis:** [FAILURE-DIAGNOSIS.md](FAILURE-DIAGNOSIS.md) + rendered comparison PNGs:
   - [compare-boy-bite-wince.png](comparisons/compare-boy-bite-wince.png)
   - [compare-trpv1-and-signal.png](comparisons/compare-trpv1-and-signal.png)
   - [compare-hook-and-payoff.png](comparisons/compare-hook-and-payoff.png)

---

## 4. Step 9 Practical Reconstruction Examination (`020-reconstruct-exam`)

- **Selected Sequence:** `020-chilli-codex` Shot #2 (`frames 159–292`, `5.30–9.77 s` = `134 frames` / `4.47 s` @ 30 fps) — `Shop` ice-cream parlor backdrop + `Kid` + silver `Spoon` with pepper-flecked `Scoop` (bite contact -> scoop empty -> spoon pull-away -> brief swallow hold -> abrupt wince with V-brows, closed lids, arched frown, radial `#pain` mouth glow, cyan tear -> `4.5x` zoom to lip coordinate `(508, 945)`).
- **Isolated Editable Composition:** [Reconstruction.tsx](../../video-engine/src/projects/020-reconstruct-exam/Reconstruction.tsx) & [Entry.tsx](../../video-engine/src/projects/020-reconstruct-exam/Entry.tsx) (100% procedural React/SVG code; zero embedded MP4 or raster screenshots; zero edits to `Root.tsx`, `020-chilli-codex`, or shared files).
- **Rendered Artifacts:**
  - Exact editable reconstruction: [reconstruction.mp4](020-reconstruction/reconstruction.mp4) (`1080x1920`, `30/1 fps`, `134` frames, `4.467 s`, `h264`)
  - Shared `studio-kit/BoyRig` empirical delta companion: [boyrig-delta-exam.mp4](020-reconstruction/boyrig-delta-exam.mp4) (`1080x1920`, `30/1 fps`, `134` frames, `4.467 s`, `h264`)
  - Visual comparison sheets: [original-vs-reconstruction.png](020-reconstruction/original-vs-reconstruction.png) & [original-vs-boyrig-delta.png](020-reconstruction/original-vs-boyrig-delta.png)

### Frame-by-Frame Equivalence & Technical Verification Results

| Check / Pair | Result | Notes |
|---|---|---|
| `python scripts/studio_tools/check_template.py` | **PASS** | `Shared template matches unknownenergy-studio-v1.0` |
| `npx eslint src/projects/020-reconstruct-exam` | **PASS** | `0` errors, `0` warnings *(full-workspace `npm run lint` still flags unrelated Codex `.cjs` scripts and `021-mint-v2/Entry.tsx(10,15)`)* |
| Isolated `tsc --noEmit` on `020-reconstruct-exam/*.tsx` | **PASS** | `0` errors (`strict`) |
| `orig=159` vs `local=0` (`5.30s` approach) | **`MAE = 0.48 / 255`** (`Reconstruction`) · `18.97` (`BoyRig`) | Exact proportions, sprinkles, parlor lights, gaze, and caption sync (`from`) |
| `orig=175` vs `local=16` (`5.83s` lip contact) | **`MAE = 0.53 / 255`** · `14.04` (`BoyRig`) | Mouth opens cleanly right around spoon scoop |
| `orig=185` vs `local=26` (`6.17s` deposit) | **`MAE = 0.56 / 255`** · `12.92` (`BoyRig`) | `empty=m(25,34)` empties scoop inside bite |
| `orig=200` vs `local=41` (`6.67s` retract) | **`MAE = 0.54 / 255`** · `10.58` (`BoyRig`) | Empty spoon exits left; calm chew begins |
| `orig=220` vs `local=61` (`7.33s` sting onset) | **`MAE = 0.60 / 255`** · `12.52` (`BoyRig`) | Initial wince onset aligns with word `"bite"` (`7.04–7.34s`) |
| `orig=242` vs `local=83` (`8.07s` peak wince) | **`MAE = 0.54 / 255`** · `18.78` (`BoyRig`) | Full V-brows, closed lids, mouth heat glow, cyan tear (`BoyRig` lacks `#pain`/tear/`hurt=1`) |
| `orig=268` vs `local=109` (`8.93s` 2.4x push) | **`MAE = 0.52 / 255`** · `33.13` (`BoyRig`) | Zoom anchored cleanly at `(508, 945)` while `"Here's why."` shows |
| `orig=290` vs `local=131` (`9.67s` 4.5x mouth) | **`MAE = 0.28 / 255`** · `9.70` (`BoyRig`) | Ready to hand off seamlessly to `Sensor` |

---

## 5. Step 10 Ready-for-Review Transfer Scope (Held at Owner Gate)

Per Final Instruction (*"Deliver the actual reconstruction evidence and stop at the owner review gate"*) and Step 10 (*"After the reconstruction passes owner review, create a short original scene using the same proven implementation technique with a new subject. Use the current Mint director's package if available"*):
- Inspected [01-mint/DIRECTOR.md](../next-five/01-mint/DIRECTOR.md) (`72` words, `26.1s` before closing card, `TRPM8` cool sensor, serrated leaf on warm wood counter, bite transition releasing menthol marker -> blue cooling lobes -> brain widening eyes -> sunlit counter return, strictly leaving Codex's active `021-mint-v2` untouched).
- Once the owner approves Step 9 reconstruction (`reconstruction.mp4` + comparison sheets), we will transfer `Kitchen` (`017`/`013` wood bench) + `BoyRig` (`studio-kit`, extended additively in an isolated exam project for menthol widen reaction without touching shared defaults) + a new original dimensional vector mint leaf into an **isolated Mint examination composition**, keeping every shared/Codex production intact.

---

## 6. Explicit Epistemic Boundaries & Remaining Limitations

- **Measured Evidence:** All duration, frame counts, pixel resolutions, `ffprobe` codec fields, `ffmpeg ebur128` LUFS/LRA/True Peak stats, OpenCV frame `MAE` (`0.28–0.60`), `rea-video` shot cut timestamps, optical flow/camera labels, `mix-performance.json` F0 quantiles, and `eslint`/`tsc`/`check_template.py` command exits.
- **Directly Inspected Source Code:** Exact JSX paths, gradient hex stops, `move(frame, start, end)` bezier formula, coordinate anchors, `clipPath` rules, `words.json`, and `sfx_cues.json` read directly from workspace `.tsx`/`.ts`/`.json`/`.html` files.
- **Visual Interpretation:** Comparative aesthetic critique across `compare-*.png` sheets, shot sheets, and `019-v3/v4` vs `020` acting readability read directly from PNG/JPG images via `read_file`.
- **Unverified Assumptions & Limitations:**
  1. **No subjective audio listening:** Human timbre, emotional voice nuances, and SFX pleasingness were not auditioned by ear due to tool constraints; audio assessment relies strictly on acoustic stems, waveform charts (`audio.png`), `ebur128`, `mix-performance.json`, and `sfx_cues.json`.
  2. **`020-chilli-codex` approval state:** `020-chilli-codex` was analyzed per prompt as an implementation reference subject to its recorded owner review status; it was never modified.
  3. **`rea-agents` Node gap & `rapidocr` extra:** Native `rea` CLI requires Node `>=24.22.1` (host `24.19.0`) and `rapidocr` OCR is absent in the `rea-video` `uv` env; direct TSX source + PNG sheet inspection closed both gaps completely without modifying system Node or Python installs.
