# Owner Review Package & Portability Evaluation — `019-chilli-illusion` (V3 Final Creative Refinement)

**Status:** Held for owner visual + listening approval before full narration synthesis, alignment, final mixing, and full-film rendering.
**Upload:** `011` (`UnknownEnergy`) · **Creative Title:** *This Chilli Tricks Your Brain* · **Target:** `25–30s` including `2.6s` engagement close.

---

## 1. Deliverables for Owner Review

| Deliverable | Path | SHA-256 / Notes |
| --- | :--- | :--- |
| **Refined V3 Proof Video (Silent)** | `projects/019-chilli-illusion/proof/v3/proof.mp4` | `dc5ddaa6f053de48ef3ff7ad3f61076c728212f801e410ab94709fff9e95d5b2` (`1080×1920`, H.264, `30/1 fps`, `750f`, `25.0s`) |
| **SFX + Dipped-Music Audition Video** | `projects/019-chilli-illusion/proof/v3/proof-sfx-audition.mp4` | `96ddc704eacf181f941b1c4a2b76aaef1af6bb0ff86e6cc66b7574a40983...` (exact `-c:v copy` of `proof.mp4` + `sfx-bed-audition.wav` preview, no narration) |
| **Auditioned SFX + Music Bed WAV** | `projects/019-chilli-illusion/proof/v3/sfx-bed-audition.wav` | `curiosity` mood bed + 78% dip at `6.45–8.55s` (`burning_jolt`) + 11 auditioned SFX events (`-13.7 dBFS` peak) |
| **Event-Synchronized SFX Plan** | `projects/019-chilli-illusion/sfx_cues.json` | `caff8712ab5ad2caad35cb5ea21e96da3acbe2929d80e4de84c1735da915d9ad` |
| **Revised Storyboard (Proof, 750f)** | `projects/019-chilli-illusion/proof/v3/storyboard.json` | `ac9ecafb625a6cd2ad81279eb239a4d0f3ae0378c82662f0bd169a4438e93efe` (`6` scenes, `0–750f`, `short.py proof` pass) |
| **Production Storyboard Draft** | `projects/019-chilli-illusion/storyboard.json` | `alignedFrames: null` until voice selection & Whisper alignment |
| **Key Stills (`1080×1920`)** | `projects/019-chilli-illusion/proof/v3/stills/` | 9 PNG stills including `StillBoyJolt.png` (`f206`) & `StillBoyWince.png` (`f235`) |
| **Motion Evidence & Frames** | `projects/019-chilli-illusion/proof/v3/frames/motion.json` | 30 extracted JPG key frames; `0` static or camera-dominated flags across all 6 shots |
| **Side-by-Side Benchmark Comparison** | `projects/019-chilli-illusion/proof/v3/comparison-vs-benchmarks.png` | Compares V3 frames against `017-bread`, `016-brain-freeze`, `014-soda`, `012-gum`, and prior `019` Acceptance |
| **Existing Narration Samples** | `projects/019-chilli-illusion/samples/{A,B,C}/audio/dry.wav` | Locked `Aiden` (`seed=1895`, `1.0x`), 29-word excerpt; `B` auditioned first, then `A` |

---

## 2. Ten-Criterion Timestamped Review Findings

1. **First-second hook (`0.00–3.50s`, `f0–104`):** Camera holds steady while frost mist drifts and the heavy condensation drop swells, slides (`f4–42`), detaches, and splashes onto the stoneware saucer (`f48`, `field.drop`), before articulated young fingers pinch the stem (`f62`, `soft_tap`) and lift the glossy chilled chilli off faceted ice (`f64–104`, gentle motivated push `1.0 -> 1.075`).
2. **Character appeal (`3.50–8.50s` & `21.00–25.00s`):** Preserves `016-brain-freeze-v2` / `019 proof/chilli.mp4` young boy (clean-shaven, 6-curl plum hair, freckles, teal eyes, coral collared sweater) wrapped in `SvgCharacterRig`. Zero bearded-adult drift or photorealism.
3. **Emotional readability (muted) (`3.50–8.50s`, `f105–254`):** Clear 6-pose arc reads cleanly even muted: curious tilted gaze + asymmetric brow (`f105`) -> anticipation inhale (`f140`) -> crisp tip bite (`f168`) -> brief neutral pause (`f190`) -> sudden wide-eyed shock jolt (`f206`) -> tight curved-lash burning wince with coral cheek flush, shoulder lift, spotlight vignette dim, and warm coral aura (`f235–254`).
4. **Physical interaction (`f48–72`, `f164–172`, `f630–690`):** Fingers grip the green calyx/stem cleanly during lift; red tip meets open upper/lower teeth at `(0, 162)` (`f168`) with tip squish before switching to the bitten pith-and-seed cross-section (`f170+`); fanning hand waves beside cheek (`f630–675`) while the unmelted ice plate stays clearly visible on the oak counter (`x=820, y=1085`).
5. **Vector artwork quality:** Matches `017-bread-rising` kitchen/wood/chilli gradients, `016-brain-freeze-v2` character/neural DNA, `014-soda` bright ion contrast, and `012-gum` organic curvature; zero HUD clutter, stamps, or reference-video layout copying.
6. **Scientific accuracy (`8.50–21.00s`):** Schematic Capsaicin (`C1`) docks in TRPV1 lateral pocket -> conformational subunit dilation (`f325`) -> `+` cation influx (`C3`, `f356+`) -> warm intracellular bloom -> side-by-side comparison (`f405–524`) proving Capsaicin and thermal energy (`>43°C`, wavy shimmer without literal fire, `C2`) open the same channel -> youthful profile trigeminal relay (`C4`, `f525–629`) to sensory cortex.
7. **Meaningful animation (`motion.json`):** Every shot moves subject geometry rather than relying on camera pan/zoom alone: `change = 1.703–4.128`, `residualRatio = 1.010–1.511`, `0` flags.
8. **Narration expressiveness (Pending Owner Listening):** Sample B (`10.00s`, `F0 [103.2, 166.7, 235.3] Hz`, `100%` Whisper) and Sample A (`9.84s`, `F0 [86.5, 145.5, 195.1] Hz`, `100%` Whisper) are staged at natural `1.0x` tempo (`seed=1895`). Subjective acting contrast & identity require owner listening against `projects/010-popcorn/qwen-audition/aiden.wav`.
9. **Sound synchronization (`sfx_cues.json`):** Auditioned all studio SFX stems locally; rejected `ice_crack` (`+4.0 dBFS` pre-clamp peak) and unconfirmed `field.impact`. Bound 11 clean events (`field.drop`, `soft_tap`, `field.popcorn`, `heartbeat`, `whoosh`, `valve_pop`, `ripple_ping`, `spark_pop`) plus a 78% `curiosity` music dip (`6.45–8.55s`) into `sfx-bed-audition.wav` and `proof-sfx-audition.mp4` (`-13.7 dBFS` peak). Will re-time exact cue frames to measured Whisper alignment after voice approval.
10. **Final scientific payoff (`21.00–25.00s`, `f630–749`):** Boy fans mouth in the warm spotlight (`f630`), looks directly right at the unmelted ice cubes (`f672`), kitchen lighting opens cleanly back to bright sunlit clarity (`f682–716`), and wide-eyed discovery smile + amber `!` heat-alarm pulse land cleanly (`f714–749`) before the locked `78f` Subscribe/Follow ending (`StudioMaster`).

---

## 3. Shared Component Limitations & Portability Record

- **Protected Studio Check:** `check_template.py` passed (`Shared template matches unknownenergy-studio-v1.0`). Zero edits to `StudioMaster.tsx`, `KineticCaptions.tsx`, `Engagement.tsx`, `Illustration.tsx`, `filmMotion.ts`, `sound_design.py`, `Root.tsx`, or prior approved films.
- **Limitations Documented:** Shared `Illustration.tsx#Actor` adds a beard/adult collar and shows a white-sclera sliver on squints; `Pepper` uses rounded cyan squares; `Channel` omits thermal `>43°C` comparison; `Signal` uses an adult head profile. Resolved cleanly via project-local V3 components in `video-engine/src/projects/019-chilli-illusion/v3/`.
- **AI Model Used:** Gemini 4 Hydrogen (High).
- **Errors Encountered & Resolved:** `.venv` lacked `cv2` (used system `python` for `motion_evidence.py` and frame extraction); sequential `remotion still` timed out at 30s browser setup (resolved via `--timeout=90000` + single-pass `proof.mp4` render and `cv2` still extraction); `SvgCharacterRig` `<div>` inside `<svg>` hid character (resolved via Remotion `<AbsoluteFill>` layer separation); `lookX` sign in `scale(j 1)` initially looked left instead of right toward the unmelted ice plate at `x=820` (corrected to `lookX: +0.78 * glance`).
