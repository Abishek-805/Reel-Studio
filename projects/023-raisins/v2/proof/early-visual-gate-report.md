# Early Visual & Voice Gate Package — `023-raisins` (`v2`)

**Status:** Ready for Owner Gate 1 Review (Held before synthesizing/locking full aligned film timeline)  
**Original `v1` Preserved:** `projects/023-raisins/` untouched (`925` frames, approved baselines `014-soda`, `017-bread-rising`, `020-chilli-codex` untouched)

---

## 1. Early Visual Gate Proof Video (`RaisinV2Proof`)
- **Video Proof:** `projects/023-raisins/v2/proof/proof.mp4` (`6.4 MB`)
- **FFprobe Verified:** `h264`, `1080x1920`, `30/1 FPS`, `150` frames, `5.000000s`
- **Offline 3D Audit (`raisinAudit.ts`, all 150 frames):**
  - `camViolations: 0` (`minCamGlassClearance: 1.088` units outside crystal wall)
  - `wallViolations: 0` (all submerged raisins stay inside inner glass wall and above `glassFloorY`)
  - `bodyCollisions: 0` (`minPairDist: 0.596`)
  - `bubbleClipViolations: 0` (every attached bubble seated on outer wrinkle normal)
- **Motion Evidence (`scripts/studio_tools/motion_evidence.py`):**
  - `proof-1-drop-and-sink` (`0..42`): `change: 18.965`, `residualRatio: 0.438`, `flags: []`
  - `proof-2-macro-nucleation` (`42..92`): `change: 7.86`, `residualRatio: 0.614`, `flags: []`
  - `proof-3-wobble-and-ascent` (`92..150`): `change: 17.584`, `residualRatio: 0.513`, `flags: []`
- **Side-by-Side Comparison Sheet:** `projects/023-raisins/v2/proof/comparison-vs-benchmarks.png` (compares `023 v1`, `014-soda`, `017-bread-rising`, `020-chilli-codex`, and `Master Animated Shorts` LightKit reference directly alongside `023 v2` drop/splash `f10`, macro nucleation `f68`, and buoyant ascent `f148`).
- **Disclosed Simplification & Known Honest Framing Note:**
  - Uses deterministic seeded procedural state simulation rather than Navier-Stokes fluid solver, compressing cycle speed for ~25–30s vertical Short pacing (disclosed per production notes & Spagnolie et al. 2024 timescale up to ~2h).
  - In macro shot `f45–f68`, companion raisin `comp-c` passes along the far-right backdrop (`x > 920px`); can be pushed slightly farther off-axis during full Scene 3 production if complete single-raisin macro isolation is desired.

## 2. Directed Aiden Narration Samples (`Qwen3-TTS-1.7B-Aiden`, `Vulkan0`, seed `1895`)
- **Summary Review:** `projects/023-raisins/v2/samples/audio-samples-review.md`
- **Candidates Ready for Listening:**
  - `take-a` (`projects/023-raisins/v2/samples/take-a/audio/dry.wav`) — `26.80s`, `coverage: 1.0`, `max_missing_run: 0`, RMS `-17.95 dBFS`, F0 `[103.2, 144.1, 231.9]` Hz (widest pitch lift on *"dancing!"* and *"lifting them like microscopic life jackets"*).
  - `take-b` (`projects/023-raisins/v2/samples/take-b/audio/dry.wav`) — `26.48s`, `coverage: 1.0`, `max_missing_run: 0`, RMS `-18.26 dBFS`, F0 `[95.8, 139.1, 195.1]` Hz (tightest clause transitions, punchy lift on *"repeats!"*).
  - `take-c` (`projects/023-raisins/v2/samples/take-c/audio/dry.wav`) — `27.68s`, `coverage: 1.0`, `max_missing_run: 0`, RMS `-18.26 dBFS`, F0 `[101.3, 130.1, 161.6]` Hz (`pause_after: 0` warm connected storytelling style).
- **Voice Reference Baseline:** Compared quantitatively against `projects/010-popcorn/qwen-audition/aiden.wav` (`31.76s`, F0 `[129.7, 192.0, 258.1]` Hz) and `projects/020-chilli-codex/audio/dry.wav` (`27.60s`, F0 `[98.8, 157.9, 233.0]` Hz). Subjectively `"listening": "unverified"` pending owner review.
