# Early Visual & Narration Gate Review — `031-orange-balloon` (`v1`)

**Series:** The Science of Strange Combos  
**Title:** Can an Orange Pop a Balloon?  
**Gate Status:** **HOLDING FOR OWNER APPROVAL** (Early Opening Proof `A` + Single Full-Script Aiden Narration complete; Shots 02–05 & platform exports intentionally deferred until owner approval)

---

## 1. Opening Hook Gate (`A / B / C`)

Per [hooks.md](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/hooks.md) and [first-watch.json](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/first-watch.json):

- **Option A (Selected Priority & Rendered Proof):** Immediate burst followed by explanation — opens directly on the flexed curved orange peel and inflated cobalt stretched latex balloon (`0.495u` touch-free gap), spraying fine golden limonene mist across open air and bursting the balloon on `"pop"` (`1.83s`, Frame 55) within the opening sentence.
- **Option B:** Freeze droplets milliseconds before contact, then release into burst.
- **Option C:** Apparent unassisted balloon pop first, pulling back to reveal the orange peel.

---

## 2. Single Strong Aiden Full-Script Narration (Benchmarked vs `023-raisins v2`)

No duplicate variations were generated. One full-script local Aiden recording was synthesized at natural speed and transcribed sequentially with Whisper (`cuda`):

- **Primary Recording:** [dry.wav](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/audio/dry.wav) (`25.04s`, zero artificial speed-up or pitch shift)
- **Word Alignment:** [raw.json](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/audio/raw.json) (`coverage: 1.0`, `missing_runs: []`, `repeated_words: []`; `"limonene,"` clear at `11.42–12.16s`; `"pop"` at `1.82–2.18s`)
- **Acoustic Profile:** [performance.json](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/audio/performance.json) (`acoustics: pass`, `f0 [p10, p50, p90] = [120.3, 146.8, 181.8] Hz`, opening beat median `161.6 Hz`, `listening: "unverified"` pending owner listening review)

| Metric | `010-popcorn` (`aiden.wav`) | `023-raisins v2` (`take-a/dry.wav`) | `031-orange-balloon` (`dry.wav`) |
| :--- | :---: | :---: | :---: |
| Duration | `31.76s` | `26.80s` | `25.04s` |
| RMS / Peak | `-18.43 dBFS` / `-1.35 dBFS` | `-17.97 dBFS` / `-1.19 dBFS` | `-18.77 dBFS` / `-3.42 dBFS` |
| Voiced Ratio | `53.9%` | `56.4%` | `56.4%` |
| F0 `[p10, p50, p90]` | `[127.0, 190.5, 258.1] Hz` | `[103.2, 144.1, 231.9] Hz` | `[120.3, 146.8, 181.8] Hz` |

*(Existing approved engagement recording `"Stay curious. Subscribe for more."` remains untouched.)*

---

## 3. Opening Proof Renders & Technical Verification (`OrangeBalloonV1Proof`)

- **Narrated Proof MP4:** [proof.mp4](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/proof.mp4) (`3,463,371` bytes, `h264`, `1080x1920`, `30/1 FPS`, `144` frames / `4.80s`, `aac 48000 Hz stereo`, `I: -15.2 LUFS`, `LRA: 0.8 LU`, `True peak: -4.2 dBFS`)
- **Muted Opening Review MP4:** [proof-muted.mp4](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/proof-muted.mp4) (`3,267,204` bytes, `h264`, `1080x1920`, `30/1 FPS`, `144` frames / `4.80s`, no audio stream)
- **Mixed Proof Audio:** [opening-proof.wav](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/video-engine/public/031-orange-balloon/auditions/opening-proof.wav) (`--mood curiosity`, CC0 wind/popcorn/whoosh/soft_tap + procedural `claw_snap`; `field.impact` avoided)
- **3D Scene & Framing Audit:** `orangeAudit.cjs` across `144` frames -> `camViolations: 0`, `contactViolations: 0`, `marginViolations: 0`, `peelToBalloonGapUnits: 0.495`, `minSafeMarginPx: 48.2`
- **Motion Evidence (`motion_evidence.py`):** [motion.json](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/motion/motion.json) -> `proof-01-peel-spray` (`change: 2.469`, `residualRatio: 1.075`, `flags: []`), `proof-02-burst-retract` (`change: 3.186`, `residualRatio: 0.973`, `flags: []`)
- **Studio & Template Audits:** `audit_studio_project.mjs` passed (`[OK] UnknownEnergy studio audit passed.`, non-blocking `WARN` noted for pending `assets-manifest.json` before final export); `check_template.py` passed (`Shared template matches unknownenergy-studio-v1.0`); scoped ESLint on `video-engine/src/projects/031-orange-balloon/*.{ts,tsx}` passed with zero errors.

---

## 4. Visual Comparison & Honest Frame Inspection

- **Side-by-Side Comparison Sheet vs `023-raisins v2`:** [comparison-vs-raisins.png](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/comparison-vs-raisins.png)
- **Rendered MP4 Stills Inspected:** [f0000.png](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/rendered-frames/f0000.png), [f0042.png](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/rendered-frames/f0042.png), [f0056.png](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/rendered-frames/f0056.png), [f0120.png](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/rendered-frames/f0120.png)

### Visual Strengths Observed
- Coherent sunlit amber-window & deep teal tabletop environment matching `023-raisins v2` (`tableFloor` planar reflection and warm oak grain continuity).
- Unmistakable two-tone orange peel grounded cleanly on the tabletop showing both cratered navel-orange outer skin and warm creamy-white spongy inner pith & bevel rim.
- Plump matte-satin cobalt latex balloon with rounded crown (`zero pole nipple`), tied stem seated on the tabletop, fine golden limonene droplets flying touch-free across open air, star-split elastic tear opening right on `"pop"` (`Frame 55–57`) showing pale powdered inner wall without sparks/fire, and retracted latex scraps settling naturally on oak planks.

### Open Owner Gate Decisions Before Full Production
1. Approve [dry.wav](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/audio/dry.wav) voice identity, emphasis (`"orange peel"`, `"pop"`, `"without even touching it"`, `"limonene"`), and pacing by ear.
2. Approve [proof.mp4](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/proof.mp4) and muted [proof-muted.mp4](file:///C:/Users/ashek/Videos/Viral%20Reel%20Studio/projects/031-orange-balloon/proof/proof-muted.mp4) visual styling, peel/balloon readability, and burst timing before building Shots 02–05 (`YouTube.mp4`, `Follow.mp4`, thumbnails, and full publishing package).
