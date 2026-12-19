# Quality Report — `019-chilli-illusion` (`This Chilli Tricks Your Brain`, V3 Final Creative Refinement)

**Stage:** Owner Visual, Sound-Bed & Voice Sample Review Checkpoint (Pre-Full-Production)
**Proof Video:** `projects/019-chilli-illusion/proof/v3/proof.mp4` (`1080×1920`, H.264, `30 fps`, `750 frames`, `25.0s`, silent)
**SFX + Music Audition Preview:** `projects/019-chilli-illusion/proof/v3/proof-sfx-audition.mp4` (identical video + `sfx-bed-audition.wav` music-dip preview; no full narration)
**Comparison Sheet:** `projects/019-chilli-illusion/proof/v3/comparison-vs-benchmarks.png`

## Hard Gates Status

| Gate | Status | Evidence |
| --- | --- | --- |
| Template & Shared Files Lock | **Pass** | `python scripts/studio_tools/check_template.py` -> `Shared template matches unknownenergy-studio-v1.0` |
| Storyboard & Claim Verification | **Pass (Proof)** | `short.py proof` (750f) and `short.py board` (6 shots) passed; claims `C1–C4` verified in `claim-verification.md` |
| Lint & TypeScript | **Pass** | `npm run lint` (`eslint src && tsc`) exited `0` |
| Motion Evidence (`motion_evidence.py`) | **Pass (0 flags)** | `change` `1.703–4.128`, `residualRatio` `1.010–1.511`, `flags: []` across all 6 scenes |
| Full-Res Frame Inspection | **Pass** | Inspected `frame-0105`, `0190`, `0206`, `0235`, `0370`, `0672`, `0749`, and `comparison-vs-benchmarks.png` |
| Studio SFX Stem Audition | **Pass (Provisional)** | Measured RMS/peak/duration of all studio stems in `.cache/019-sfx-audition/`; `sfx-bed-audition.wav` peak `-13.7 dBFS` |
| Voice Sample Selection & Listening | **Pending Owner** | Audition `samples/B/audio/dry.wav` then `samples/A/audio/dry.wav` against `projects/010-popcorn/qwen-audition/aiden.wav` |
| Full Narration, Alignment, Mix, Captions, QC | **Held** | Strictly held pending owner approval of V3 proof and voice sample choice |

See [owner-review-package.md](file:///c:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/019-chilli-illusion/proof/v3/owner-review-package.md) for the complete 10-criterion timestamped findings and portability log.
