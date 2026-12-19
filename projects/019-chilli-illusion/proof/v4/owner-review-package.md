# Owner Review Gate Package — `019-chilli-illusion` (`v4`) · Upload `011`

**Project:** `019-chilli-illusion` (*This Chilli Tricks Your Brain*) · **Revision:** `v4` (Academy-aligned pre-approval package; prior `v1`/`v2`/`v3`/`acceptance` cuts preserved untouched)
**Gate Status:** **PENDING OWNER APPROVAL** (`owner-review.json` intentionally absent; full narration `audio/dry.wav`, Whisper word timing alignment, and final silent/voiced full-length `YouTube.mp4`/`Follow.mp4` film renders are held cleanly until Gate 1 sign-off per Production Order Steps 6–7).

---

## 1. Scientific Claim Verification Summary (`C1`–`C4`)
All four claims in `projects/019-chilli-illusion/claim-verification.md` were directly cross-checked against primary literature (`PMC6273518`, `PMID 15971082`, `PMC8335751`, `PDB 7LPE`, David Julius's 2021 Nobel Lecture, `PMC10983119`):
- **`C1`:** Capsaicin activates the oral `TRPV1` sensory receptor by binding inside its transmembrane hydrophobic vanilloid pocket (`S3–S4` / `S4–S5` linker, tail-up / head-down orientation in cryo-EM `7LPE`).
- **`C2`:** `TRPV1` is a polymodal non-selective cation channel with a standard noxious thermal threshold of `>= 43 °C (109 °F)`, remaining closed at room/chilled temperature unless triggered.
- **`C3`:** Conformational dilation of the outer and inner pore permits extracellular `Na+` and `Ca2+` influx down electrochemical gradients to depolarize sensory terminals.
- **`C4`:** Action potentials propagate along lingual/mandibular trigeminal fibers (`CN V / V3` -> trigeminal ganglion -> thalamus -> somatosensory cortex), producing genuine perceived heat/burning without physically heating oral tissue.

---

## 2. Aiden Narration Sample (`samples/v4/`) — Using Supplied Director Performance Direction
Because prior `samples/A, B, C` omitted the middle `"capsaicin"` / `"heat-sensitive receptors"` passage, `samples/v4/` tests the exact supplied `"instruction"` from `projects/019-chilli-illusion/narration-direction.json` on a 32-word (33 Whisper token) excerpt spanning hook, capsaicin mechanism, serious validation, and closing payoff:
- **Approved Sample Files:**
  - Audio (`24 kHz` mono, `-18.6 LUFS`, `LRA 3.0 LU`, peak `-1.3 dBFS`, `12.64 s`): `projects/019-chilli-illusion/samples/v4/audio/dry.wav`
  - Raw Whisper (`cuda`, `completeness.coverage = 1.0`, `0` missing/repeated words; `"capsaicin"` `[4.56..5.72 s]`, `p = 0.9287`): `projects/019-chilli-illusion/samples/v4/audio/raw.json`
  - Performance Acoustics (`0` flags, `acoustics: "pass"`, `listening: "unverified"` pending owner ear check): `projects/019-chilli-illusion/samples/v4/audio/performance.json`
- **Pitch Comparison vs Official Reference (`projects/010-popcorn/qwen-audition/aiden.wav`):**
  - Reference `aiden.wav`: `F0 p10/p50/p90 = [127.0, 190.5, 258.1] Hz` (`31.76 s`)
  - Sample `v4` (supplied instruction): `F0 p10/p50/p90 = [95.5, 142.9, 228.6] Hz` (upward `+3.8 st` lift on `"burn?"` at `235.3 Hz`, measured `1.16 s` articulation on `"capsaicin"`, downward grounded drop on `"real."`, warm lift on `"heat"` at `200.0 Hz`)
  - Existing comparative takes: `samples/A` `[86.5, 145.5, 195.1] Hz` (`9.84 s`), `samples/B` `[103.2, 166.7, 235.3] Hz` (`10.00 s`), `samples/C` `[128.0, 153.8, 183.9] Hz` (`10.88 s`).
  - **Subjective Verification Note:** Human listening review against `aiden.wav` is explicitly marked **pending owner ear approval** (`listening: "unverified"`).

---

## 3. Academy Transfer & Defects Resolved in `v4`
Detailed transfer documentation: `projects/019-chilli-illusion/proof/v4/academy-transfer.md`
Modular components (`video-engine/src/projects/019-chilli-illusion/v4/`):
- `ChilliPaletteV4.ts` — Shared tokens & exact 2-link analytical `solveArm2Link` solver.
- `KitchenWorldV4.tsx` — `017-bread-rising` sunlit depth wall/counter + `010-popcorn` top dark gradient scrim.
- `ChilledChilliV4.tsx` — `017` red chilli palette + `014` ice specular bevels + `012` Bézier tip squash + `010` `clipPath` pith reveal + connected forearm/cuff grip (`PinchArmWithChilliV4`).
- `YoungBoyV4.tsx` — `016-brain-freeze-v2` appealing clean-shaven young boy (`Kid` DNA) with proportioned polo shirt & slate trousers, continuous curved ribbon sleeves/arms (`no joint rings`), exact mouth-cavity teeth occlusion, delayed reaction acting order, and connected left fanning arm.
- `CapsaicinAndTRPV1V4.tsx` — Reveals **Capsaicin first** emerging from bitten pepper corner while `TRPV1` stays closed & ions wait -> lateral pocket docking -> `012` Bézier pore dilation -> `014` post-opening `+` ion stream -> continuous organic non-card comparison (`Cold chilli` vs `Heat > 43°C`).
- `TrigeminalPathwayV4.tsx` — `016` curly-crown youthful profile with grounded downward-fading shoulders and `mouthFocus -> relayFocus -> cortexFocus` propagation.

---

## 4. Hero Stills & Targeted Motion Tests (`projects/019-chilli-illusion/proof/v4/`)

### Key Stills (`1080×1920` PNG)
1. `stills/ChilliV4-Still-01-HeroCold.png` — Frosted saucer, ice, sliding condensation drop ripple, connected boy cuff/fingers lifting chilli.
2. `stills/ChilliV4-Still-02-BoyCurious.png` — Boy holding chilled chilli with relaxed left hand & connected shoulders.
3. `stills/ChilliV4-Still-03-BiteContact.png` — Teeth clamped cleanly onto organically squished red pepper tip inside mouth occlusion layer (before cut reveal).
4. `stills/ChilliV4-Still-04-BitePullaway.png` — Clean pull-away exposing bitten pith & seeds cleanly separated from neck/collar.
5. `stills/ChilliV4-Still-05-WinceShock.png` — Expressive tight lid squint, cheek push crease, warm exhale plume, bitten chilli lowered beside waist.
6. `stills/ChilliV4-Still-06-CapsaicinFirst.png` — Capsaicin emerging FIRST from bitten chilli corner above **closed** TRPV1 pore (`+` ions waiting outside).
7. `stills/ChilliV4-Still-07-TRPV1Open.png` — Capsaicin docked in lateral vanilloid cradle; open dilated lumen streaming `+` ions into cytosol ripples.
8. `stills/ChilliV4-Still-08-SameSensorCompare.png` — Continuous organic dual-atmosphere comparison (`Cold chilli` vs `Heat > 43°C`, no boxy UI cards).
9. `stills/ChilliV4-Still-09-TrigeminalRelay.png` — Grounded silhouette (`Oral nerves -> Trigeminal relay -> Brain heat alarm`, unobstructed callouts).
10. `stills/ChilliV4-Still-10-PayoffAha.png` — Boy holding bitten chilli with connected fanning arm, `"aha!"` expression, and co-staged unmelted ice plate.
- Benchmark Comparison Sheet: `projects/019-chilli-illusion/proof/v4/comparison-vs-benchmarks.png` (`010`, `012`, `014`, `016`, `017` vs `v4`).

### Targeted Motion Tests (`1080×1920`, `30 fps`, `H.264 MP4` + Contact Strips)
1. **`tests/ChilliV4-Test-01-ChilliAndBite.mp4`** (`5.00s`, `150` frames, `mean_absdiff 0.651`) — **Stationary camera:**
   - Contact strip: `frames/ChilliV4-Test-01-ChilliAndBite_strip.png` (`f=28..33` droplet splash, `f=39..53` pinch & lift, `f=79..88` teeth bite occlusion contact, `f=90..116` pull-away pith reveal -> neutral hold -> delayed wince).
   - *Inspection note:* Rendered cleanly before the final `eyeScaleY <= 0.2` threshold refinement in `YoungBoyV4.tsx`; `Test-01` transitions cleanly from `1.02` down to `0.06` across `f=107..111`.
2. **`tests/ChilliV4-Test-02-CapsaicinTRPV1.mp4`** (`5.00s`, `150` frames, `mean_absdiff 0.419`) — **Stationary camera:**
   - Contact strip: `frames/ChilliV4-Test-02-CapsaicinTRPV1_strip.png` (`f=18..92` capsaicin first -> dock -> pore dilation -> `+` influx; `f=102..146` overlapping circular mask into `Cold chilli` vs `Heat > 43°C` comparison).
3. **`tests/ChilliV4-Test-03-NerveAndPayoff.mp4`** (`4.00s`, `120` frames, `mean_absdiff 0.582`) — **Stationary camera:**
   - Contact strip: `frames/ChilliV4-Test-03-NerveAndPayoff_strip.png` (`f=16..58` oral -> trigeminal ganglion -> brain alarm; `f=62..114` fanning -> gaze leads head toward unmelted ice -> wide `"aha!"` smile).
4. **`tests/ChilliV4-Test-04-CameraLayer.mp4`** (`3.00s`, `90` frames, `mean_absdiff 2.880`) — **Motivated camera layer after stationary verification:**
   - Contact strip: `frames/ChilliV4-Test-04-CameraLayer_strip.png` (`f=14..54` subtle mouth push-in & clean closed-eye transition `f=54`; `f=56..76` circular match mask out of mouth into Capsaicin cutaway). Rendered after final `YoungBoyV4.tsx` (`eyeScaleY <= 0.2`) and `ProofEntry.tsx` (`0.94`) edit.

---

## 5. Gate 1 Approval Questions for Owner
1. **Aiden Sample (`samples/v4/audio/dry.wav`):** Approve this tone/pronunciation using the director's `narration-direction.json` instruction (including `"capsaicin"`), or prefer the slightly brighter register of `samples/B/audio/dry.wav` before generating the full `58`-word take?
2. **Hero Artwork, Character Proportions & Scientific Diagrams (`Still-01..10`):** Approve the `v4` young boy rig, chilled chilli, Capsaicin-first / `TRPV1` bilayer, organic heat comparison, trigeminal pathway, and payoff layout?
3. **Motion Tests (`Test-01..04`):** Approve bite occlusion timing, delayed reaction, Capsaicin/TRPV1 opening choreography, gaze-leads-head payoff, and motivated camera cutaway transition to unlock Production Steps 7–12 (full Aiden synthesis, Whisper alignment, `timing` story-to-actual mapping, SFX/music mix, final film render, thumbnails, and publishing package)?
