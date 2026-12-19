# Visual Bible — `023-raisins` (`v2` — Miniature Science Documentary)

## 1. Subject Anatomy, Proportion & Surface Craft
- **Glass Tumbler:** Tall crystal-clear soda glass (`outer R = 1.48u` slightly tapered from `1.28u` heavy thick glass base up to `1.48u` lip, glass wall thickness `~0.11u`, fluid meniscus at `Y = 3.22u`, total glass height `3.62u`, seated solidly on table at `Y = 0`). Dominates vertical composition without clipping side margins.
- **Thompson Seedless Raisin Hero Geometry (NO spheres, NO straight lines):**
  - Multi-frequency procedurally displaced triaxial ellipsoid (`~0.36u × 0.22u × 0.20u` in world scale — macroscopic clarity inside `2.96u`-wide glass) featuring gentle kidney curve, pinched dried stem scar on one pole, and organic multi-octave longitudinal + diagonal anastomosing wrinkles (`sin` + layered simplex/value noise folds creating realistic deep gullies and plump crests).
  - **Coherent Procedural Material & Normal/Bump Texture:** Hand-tuned 512×512 procedural skin map (`raisinSkinTex`) painting warm caramelized amber-ochre translucent highlights on wrinkle crests (`#6e3e1f` -> `#8b532d`), satin wax-bloom speckles, and deep mahogany-espresso hollows (`#1e0e08` -> `#36190d`) driven by the same fold potential as geometry displacement so light catches ridges while `CO2` bubbles visibly nestle inside dark troughs!
- **Carbon Dioxide Bubbles:** Thin glossy transparent spheres/oblate spheroids with bright backlit Fresnel crescent rim (`#eaffff` / `#fff2d6`) and dark refractive inner silhouette so every attached micro-bubble reads razor-sharp at phone scale (`360px` wide preview) against both amber rim light and dark teal fluid depth. Strictly anchored at sampled fold positions along outward surface normals (`rBubble` grows tangentially outward from skin — zero intersection inside raisin body).

## 2. Environment, Three Depth Planes & Contact Shadow
- **World Geometry Separation:**
  1. **Foreground Hero Plane (`Z = -0.3..+0.4`):** Crystal tumbler, carbonated clear soda volume, buoyant/sinking hero & companion raisins, free-rising micro-bubble fizzy columns, subtle water-line meniscus ring.
  2. **Midground Tabletop (`Y = 0`):** Warm seasoned walnut/oak tabletop extending deeply (`X ∈ [-10, 10], Z ∈ [-10, 8]`) with dark-stained wood grain texture + low-roughness satin sheen catching subtle `LightPost` planar reflection (`floors={['tableFloor']}`), anchored directly under the heavy glass base with a physically grounded **dark contact shadow** + gentle warm caustic amber pool cast rightward/forward from the window key!
  3. **Background Window & Room Depth (`Z = -4..-9`):** Moody dark-teal matte wall (`#0a2430`) paired against a **warm sun-lit window frame & mullions** positioned off-axis on the left/back-left (`X < 0, Z ≈ -5`), casting warm golden-amber morning light (`#ffb96c`) across the soda glass toward cool teal ambient fill (`#133d4f`) on the right. Selective camera depth of field (`fd`, `ap`) keeps hero raisins needle-sharp while softly blurring distant window mullions.

## 3. Palette, Lighting & Post Grading
- **Dark Teal + Warm Amber Key Contrast:**
  - Deep Teal Ambient / Room Shadow: `#09222e` / `#133d4d`
  - Warm Window Key / Caustic Amber: `#ffbd6b` / `#ff9f43`
  - Backlit Fizz Crisp Cyan-White Rim: `#d9f7ff` / `#ffffff`
  - Hero Raisin Skin: `#7a4422` ridges, `#261108` creases, specular sugar sheen `#b87849`
- **External Skill Light-Kit Integration:**
  - Motivated three-point+ card/key light rig (`setCardLights` with warm window key from back-left `[-4.2, 4.4, -3.5]` backlighting bubbles cleanly through the glass, cool teal front-right fill `[3.8, 2.2, 3.2]`, soft top rim highlight `[0.4, 5.5, -1.8]` delineating meniscus & glass rim).
  - `LightPost` bloom + ACES-like subtle tone + floor reflection (`floorY={0}`, `floors={['tableFloor']}`) + distance-matched `fd` / `ap` DOF.

## 4. Camera Choreography & Mobile Safe Zones
- Monotone piecewise Hermite interpolation (`camAt(t)`) — zero mid-shot overshoot or camera-wall collisions (`cam_check.ts` verified).
- Hero action keeps focal raisin inside vertical safe window (`y = 420..1220` px) well above `KineticCaptions` center `(510, 1380)` and below top wordmark (`y = 110`).
- `Label` callout (`"Carbon dioxide"`) appears only in Scene 4 using existing UnknownEnergy `Label` component at clean contrast position (`x, y` pointing to growing crevice bubbles).
