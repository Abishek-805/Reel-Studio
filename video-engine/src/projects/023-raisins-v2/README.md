# `023-raisins-v2` Project-Local 3D Documentary Modules

Reusable project-local building blocks created for **Why Are These Raisins Dancing?** (`The Science of Strange Combos`), built atop Remotion (`@remotion/three` + `@react-three/fiber` + `three`) without modifying shared studio components.

## Licensing & Access Boundary
- All code authored in this directory outside `external-vendor/` is original project code (`cues.ts`, `materials.ts`, `bubbleShader.ts`, `RaisinMesh.tsx`, `GlassAndLiquid.tsx`, `world.tsx`, `physics.ts`, `FilmScene.tsx`, `Film.tsx`).
- `external-vendor/` (`lightkit.tsx`, `tex2.ts`, `tex3.ts`, `nature.ts`) holds unmodified helpers from the owner-licensed local reference package (`references/external/master-animated-shorts/`) and **must stay excluded from Git** via `.gitignore` line 74 (`/video-engine/src/projects/**/external-vendor/`).

## Module Capabilities & Concise Usage

| Module | Capability | Minimal Usage |
| :--- | :--- | :--- |
| `bubbleShader.ts` | Fresnel crystal gas-bubble shader (`createBubbleFresnelMaterial`), contoured glass tumbler rim shader (`createGlassWallFresnelMaterial`), and tinted optical drink column (`createLiquidVolumeShader`) avoiding slow Three.js transmission buffer artifacts. | `const bubbleMat = createBubbleFresnelMaterial(1.0);` |
| `RaisinMesh.tsx` | Seeded isotropic cube-sphere deformed dried fruit generator (`createRaisinRig`) with pole-damped longitudinal grooves + stratified exterior crevice anchor sampling (prevents bubble mesh clipping). | `const rig = createRaisinRig(101, 1.0, 56);` |
| `GlassAndLiquid.tsx` | Open-ended lathe tumbler, thick base lens, curved capillary meniscus collar, concentric splash rings, wall nucleation bubbles, and individual surface burst effects (`popBursts`). | `<GlassAndLiquid t={t} splashIntensity={s} splashCenter={c} freeBubbles={fb} popBursts={pb} splashDrops={sd} />` |
| `physics.ts` | Deterministic seeded state-driven fluid cycle (`evaluateFilmWorld`) covering air drop, drag sink, settle, crevice growth, torque wobble, buoyant ascent, staggered surface pop + rotation clearing, and multi-body cycling. | `const world = evaluateFilmWorld(t, hero.sites, a.sites, b.sites, c.sites);` |
| `world.tsx` & `materials.ts` | Physical R3F directional/hemisphere window lighting rig (`TabletopWorld`), oak grain & dark teal plaster canvas maps, amber caustic projection, and `tableFloor` planar reflections via `LightPost`. | `<TabletopWorld camPos={cam.p} lookAt={cam.l} />` |
| `cues.ts` & `raisinAuditFull.ts` | Fritsch-Carlson monotone piecewise cubic Hermite camera rig (`camAt`) paired with frame-by-frame offline collision, camera-wall clearance, bubble offset, and macro-cone isolation checks. | `const cam = camAt(t, FILM_CAM_KEYS);` |
