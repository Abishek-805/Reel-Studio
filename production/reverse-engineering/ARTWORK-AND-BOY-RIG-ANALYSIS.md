# Artwork Construction, Young Boy Rig & Reusable Component Inventory

## 1. Why Codex Vector Artwork Reads as Dimensional Illustration (Not Clip Art)

Inspecting `010`–`017` and `020` side by side reveals six concrete mathematical rules behind Codex's SVG aesthetic:

1. **Zero dark comic borders on major organic masses:**
   - Face/skin contours in `016`/`020` use either borderless fills (hair puffs, ears, shirt, tongue, scoops, cocoa crystals) or ultra-thin tone-matched hairline strokes (`stroke="#853343" strokeWidth="6"` on a `610 px` face = `<1%` stroke ratio; `#477393` `6 px` on a `360 px` molar).
   - Compare rejected `019-v3` (`stroke="#9c4239" strokeWidth="3"` on small fingers + `stroke="#853343" strokeWidth="5"` + strong outline rings around small elements) and `019-v4` (`#0a1220` borders): heavy dark borders flatten depth immediately.
2. **Off-center 3–4 stop radial & angled linear gradients (`x2=".12" y2="1"`):**
   - Look at `020-chilli-codex` `Defs`: `#skin` (`#ffe2af -> #f6a167 -> #bb4c3e`, `cy=.39 r=.57`), `#shirt` (`#ffb95e -> #fa6339 -> #ae2440 -> #371938` diagonal across `4` stops!), `#ruby` (`#ff8753 -> #f32923 -> #ac0824 -> #550e29`), `#deep` (`#071b34 -> #18475a -> #0b253c -> #06182c`). Including a **warm specular highlight stop** (`#ffb95e` / `#ff8753`) AND a **cool burgundy/violet shadow stop** (`#371938` / `#550e29`) inside the gradient creates rich 2.5D curvature without external filters or blur nodes!
3. **Curved specular rim strokes (`strokeLinecap="round"`):**
   - Every rounded object carries 1–2 detached floating crescent strokes in warm cream/white (`020` Scoop `M-75 -80Q-51 -137 4 -134 stroke="#fff9db" strokeWidth="11"`, `Pepper` `M-156 -97 Q-102 -127 -45 -56 stroke="#ffcd92" strokeWidth="15"`, `016` Hair puffs `M-72 -24 Q-26 -96 56 -59 stroke="#97505a" opacity=".53"`). These simulate key-light specular reflection far cleaner than Gaussian blurs.
4. **Shallow depth-of-field atmospheric separation (`#0e2338 opacity=".3"`, `#veil`, `Night` bokeh):**
   - Behind characters (`016`/`020` `Shop`), a semi-transparent tint layer (`<rect width="1080" height="1920" fill="#0e2338" opacity=".3"/>`) pushes striped awnings, pendant bulbs, and background cones back behind the hero face. Inside `Night` / `Room`, subtle drifting bokeh circles (`opacity 0.09–0.16`) prevent dead flat dark regions while top `#veil` darkens subtly under the `UNKNOWNENERGY` wordmark.
5. **Organic curved anatomical bilayers vs flat ruled tables:**
   - In `020` `Sensor`, the phospholipid membrane sweeps across `M-1650 -22Q-800 -450 -289 -115Q0 12 278 -109T1500 -343` with lipids rotated along `-12*sin(i*.15)` (`60` paired phospholipid heads total). In rejected `019-v3` and `019-v4`, horizontal straight lipid walls looked mechanical and diagram-like.
6. **Clean visual storytelling without HUD label clutter:**
   - Across all of `010`–`017` and `020`, `<Label>` callout leader lines are almost never shown (only `1` brief `Starch` callout in `010` demo edit and `Capsaicin` word text once in `020` shot #4). Mechanisms explain themselves via spatial motion, state color change, and pore dilation rather than PowerPoint text pointers.

---

## 2. Young Boy Character Reverse Engineering (`016` vs `020` vs `BoyRig` vs Rejected `019-v3/v4`)

### Exact Canonical Boy Anatomy (`016-brain-freeze-v2` & `020-chilli-codex` `Kid`)

- **Canvas framing & origin:** Mounted directly in `<g transform="translate(508 785)">` (`y=760` in `016`, `785` in `020` and `BoyRig.tsx`), scaled so the **head alone is ~610 px wide (`56.5%` of the 1080 px viewport)** and spans `y ~ 330..1130`, while torso fills `y ~ 1090..1920` (chest-up portrait — zero thin hips or trousers!).
- **Head contour path (`Kid` L42):**
  `M-308 -131 Q-321 -348 4 -357 Q317 -363 302 -116 L289 70 Q271 254 85 307 Q2 344 -102 298 Q-281 233 -291 65 Z`
- **Hair mass & 6 sculpted curls (`Kid` L43–44):**
  Base hair cap `M-301 2 Q-362 -52 -353 -199 C-446 -303 -304 -449 -201 -393 C-120 -496 55 -464 121 -392 Q298 -445 335 -287 Q419 -206 299 7 ...`, overlaid with 6 large rotated ellipses (`rx="109" ry="100"`) placed along `-260+i*101, -245-70*sin(i*.63)` with subtle specular arcs (`9*jerk*cos(i)` secondary hair bounce on impact!).
- **Facial acting landmarks (mirrored `[-1, 1]`):**
  - **Eyebrows:** Single heavy round stroke (`stroke="#402031" strokeWidth="28"`) `M58 ${-87+hurt*28} Q142 ${-155+hurt*70} 220 ${-97-hurt*28}` — tilts dramatically inward into an unmistakable pain/wince V when `hurt -> 1`.
  - **Eyes & clean closure:** Almond sclera clip-group at `(138, 4)` (`171 px` wide!) scaling vertically by `1 - 0.99*blink`, containing large `r="48"` teal iris, `r="31"` pupil, double catchlights (`r=13`, `r=6`), plus sweeping upper lash stroke `strokeWidth="15"` (`M55 10 Q110 ${-143+177*blink} 222 ${-9+14*blink}`). Notice `020` clamps `blink=Math.min(1, hurt+...)` cleanly shut during wince without the momentary white sliver seen at `016 f141`.
  - **Mouth, teeth & reaction layers (`Kid` L55–57):** Dynamic top/bottom lips (`M-91 158 Q0 ${186-85*hurt-124*open}...`), tooth silhouette fading in via `opacity={open}` (`M-74 158 Q0 128 74 158...`), topped during pain in `020` by a large soft fiery glow `ellipse cy="162" rx="231" ry="119" fill="url(#pain)" opacity={hurt*.84}` and glossy cyan tear drop at `(242, -30+hurt*136)`.
- **Connecting Sleeve / Forearm / Hand (`BoyRig.tsx` vs `020` `Kid`):**
  - In **`020` `Kid` (`Spoon`)**: No arm drawn — `Spoon` handle enters from `-1120` offscreen-left at `translate(-273+259*bite-337*away, 263-67*bite+112*away)` (`scale(1.22-.53*bite)`), meeting the mouth at `(0, 162)` cleanly without wrist occlusion errors.
  - In **Codex `studio-kit/BoyRig.tsx` (`L46–53`)**: Continuous sleeve arc (`M-339 493 Q-445 718 -364 735 Q-300 767 -265 523`, `strokeWidth="100"`) joins a single smooth round-capped quadratic forearm stroke (`M-355 ${693+shoulder} Q-362 484 ${x-53} ${y+63}`, `strokeWidth="117"`), sandwiching `{prop(cut)}` **between** back palm ellipse (`cx=-57 cy=49 rx=83 ry=98`) and 3 foreground fingers + angled thumb (`L48–53`)!

### Architectural Comparison Against Rejected Studies

| Dimension | Codex `020` (`Kid`) | Codex `studio-kit/BoyRig` | Rejected `019-v3` (`YoungBoyCharacter`) | Rejected `019-v4` (`YoungBoyV4`) | Rejected `018` (`board-v2/index.html`) |
|---|---|---|---|---|---|
| **Head width on 1080 canvas** | **~610 px** (`56%`, bust up at `y=785`) | **~610 px** (`56%`, `translate(508, 785)`) | ~600 px (`translate(515, 795)`) | **~220 px** (`20%`, perched at `y=485` above trousers) | ~310 px half-profile facing left |
| **Stroke outlines** | Hairline skin `#853343` 6px only | Same hairline + 3px finger stroke | Dark borders added on shirt/face/fingers | Dark borders + neck seam gradient band | Hard Canvas flat color edges |
| **Prop & Arm Strategy** | Offscreen metallic spoon + sprinkled scoop (`1.22->0.69` scale) | Single curved forearm stroke + palm behind + fingers in front | Reused curved forearm (`-275+110*bring`) holding tiny `0.36x` horizontal pepper against collar | 2-link analytical `solveArm2Link` paper-cutout elbows akimbo on both hips (`28%` eye size) | Disembodied pinched finger tips hovering beside open profile jaw |
| **Wince Acting** | Full `hurt=1` V-brows, tight lids, frown mouth, `pain` orange mouth halo, cyan tear, 4.5x mouth zoom | Designed for `cool` or `surprise` (`hurt=0.32*wake` mild widen; no halo/tear) | Weak wince squint in dark kitchen, no heat halo, no tear, no mouth zoom | Tiny `> <` lash strokes, static wide pose, `75% still_motion` detected by `rea-video` | Blank unchanging eye stare across taste & aftermath |

---

## 3. Exact Reusable Component Inventory & Extraction Boundaries

### Currently Available Ready-to-Import Studio Components
1. `video-engine/src/components/StudioMaster.tsx` — **`StudioMaster`**, **`Wordmark`**, **`phrases`**, **`Cover`**, **`vertical`** (`1080x1920`, `30fps`). *(Lock-verified via `template-v1.json`; avoid `Label` and circular `Reveal kind="mask"` which caused clutter/iris defects in rejected `019` proofs.)*
2. `video-engine/src/components/KineticCaptions.tsx` & `Engagement.tsx` — Locked dark caption pill & end-screen YouTube/Instagram engagement CTA cards.
3. `video-engine/src/components/filmMotion.ts` — **`move`**, **`settle`**, **`lift`**.
4. `video-engine/src/components/Illustration.tsx` — **`Stage`** (declares `#shirt`, `#skin`, `#hair`, `#blush`, `#eye`, `#metal`, `#glass`, `#liquid`, `#pink`, `#cream`, `#pain`, `#gold`, `#blue`, `#deep`, `#micro`, `#dark`), plus `Kitchen`, `Spoon`, `Scoop`, `Chilli`, etc. *(Warning: `Illustration#Actor` renders a bearded adult silhouette and lacks `BoyRig`'s youth curls & clean blink closure — always prefer `BoyRig` for the boy.)*
5. `video-engine/src/studio-kit/BoyRig.tsx` (`v1`, 55L) — Reusable young boy rig for object-bite & mild `cool`/`surprise` beats (`contact`, `anticipation`, `reaction`, `recovery`, `prop: (cut) => ReactNode` aligned with grip `(0,0)` & tip `(180,0)`).
6. `video-engine/src/studio-kit/GlassLiquidRig.tsx` (42L) — **`Counter`**, **`GlassLiquidRig`**, **`depth`**, **`tr`** (verified liquid container + submerged floating/sinking rig).

### Empirical Extraction Gaps Observed in `BoyRig` vs `020-chilli-codex` (Step 9 `BoyRigDeltaExam`)
Rendering `BoyRig` directly on `020`'s exact timeline (`boyrig-delta-exam.mp4`) produced an `MAE` of `9.70–33.13 / 255` against `020` due to 4 specific missing capabilities in `studio-kit/BoyRig.tsx`:
- **Gap 1 — Pain/Wince Amplitude:** `BoyRig` hardcodes `hurt = expression==='surprise' ? .32*wake : 0` (`BoyRig.tsx` line 17), which widens eyes gently (`+23*wake` brows) rather than allowing full `hurt -> 1.0` downward V-brow clamp + closed lids (`eyelid=1`, `eyebrows` positive moves UP, and `hurt` drives negative lash tilt + frown mouth!).
- **Gap 2 — Burn Halo & Tear Layer:** `BoyRig.tsx` does not render the mouth-centered radial `url(#pain)` burn glow (`opacity={hurt*0.84}`) or tear drop (`translate(242, -30+hurt*136)`).
- **Gap 3 — Prop Grip Geometry Contrast:** `BoyRig` assumes right-facing prop tip at `(180, 0)` held by visible curved right forearm, whereas spoon-feeding (`016` / `020`) enters from left (`-1120` offscreen handle) with a front-bowl occlusion curve (`M-130 -2 Q0 26 130 -2 Q4 119 -130 -2`).
- **Additive Extraction Proposal (Do Not Modify `studio-kit/` Until Authorized):** When updating `BoyRig` for future burning/pain beats (or Mint cooling freshness), add optional props without breaking defaults: `expression?: 'cool'|'surprise'|'wince'`, `hurt?: number`, `glowColor?: 'pain'|'cool'`, and `tear?: number` + optional `hideArm?: boolean` for external spoon entry.
