---
name: draw-better-svg
description: >-
  Plan, create, inspect, animate, and repair well-drawn editable SVG graphics
  with type-specific geometry, library selection, and rendered visual review.
  Use for SVG illustrations, icons, logos, logo animation, organic line art,
  diagrams, charts, patterns, maps, vector assets, filters and textures,
  tracing a raster reference into clean vectors, SVG quality problems, and SVG
  prompting or scripting guidance. Distinguish real vectors from raster images
  in SVG wrappers and static assets from interactive web SVG.
license: MIT
metadata:
  version: "1.3.0"
  repository: https://github.com/arlinamid/draw-better-svg
---

# Draw Better SVG

Read [the permanent standard](../../../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](../../../production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Improve the drawing before compressing the markup. Treat valid XML, geometric
correctness, and visual quality as separate requirements.

## Route the task

1. Read [taxonomy.md](references/taxonomy.md) to classify the subject, construction,
   and delivery context. SVG is one format; the categories are practical workflows.
2. For an existing file, run `python3 scripts/audit_svg.py INPUT.svg --json` and
   `python3 scripts/path_audit.py INPUT.svg` from this skill directory, then render
   it. Report structural and geometric facts separately from visual judgments. Do
   not infer the subject from element counts alone.
3. Read [scripting-guide.md](references/scripting-guide.md) for implementation,
   [prompting-guide.md](references/prompting-guide.md) for briefs and revision prompts,
   and [review-and-repair.md](references/review-and-repair.md) for acceptance checks
   and reference fits (tracing or reconstructing a raster source).
   **For any subject with volume (figure, animal, head, object, still life), read
   [form-and-light.md](references/form-and-light.md)** before blocking in: build
   from simple solids, wrap them with cross-contours, and fix one light direction
   and its five values before colour or detail. For bent joints, hands, and faces
   at any angle, also read [joints-and-faces.md](references/joints-and-faces.md):
   landmarks per joint, Loomis head, and the implicit 3D-skeleton method.
   Read [effects.md](references/effects.md) before adding filters, textures,
   gradients, or theming, and [motion.md](references/motion.md) for logo or other
   SVG animation. **Before animating a character or an animal, read its
   [Character motion](references/motion.md#character-motion) section** and plan
   the principles (solid drawing, timing, follow-through, secondary action, arcs,
   appeal) before writing keyframes; a body that moves as one rigid piece is the
   default failure.
4. Read [ecosystem.md](references/ecosystem.md) only when choosing a library,
   comparing existing skills, or checking primary sources.

## Establish a brief

Extract the subject, intended audience, target sizes, every background the asset
will sit on (light and dark for a transparent logo or icon), visual style,
exact text/data, required editability, and output environment. Record the brief in the project storyboard; no separate template is required.
State useful assumptions and proceed; ask only when the answer changes the
meaning, required geometry, or delivery format.

Choose a target-size family, not just a large viewBox. A 24 px icon and a 960 px
illustration need different detail budgets. Keep source data separate from
coordinates. Preserve the user's references and existing artwork constraints.

## Draw in passes

1. **Composition:** allocate bounds, negative space, dominant silhouette, and
   layer order. For figures, place gesture and anatomical landmarks first. For
   diagrams, measure text and calculate node layout before routing connectors.
2. **Structure:** draw the major masses in flat tones, built from simple solids
   (sphere, egg, cylinder, box) kept in a `construction` group. Use local
   coordinates and named groups. Render this pass when structure or subject
   recognition is uncertain.
3. **Geometry:** refine a small set of purposeful Bézier segments, joins, cutouts,
   overlaps, and perspective. Prefer computed geometry to guessed path strings.
4. **Style:** apply a limited palette, consistent line hierarchy, and a defined
   light direction. Shade in two tones first (lit plane, shadow shape), then add
   the five values; warm light pairs with cool shadow, never black or grey. Make
   gloss with sharp edges and local contrast, not with more detail. Add texture
   only when it serves the requested style.
5. **Review:** render at the intended display sizes; inspect the image. Run the
   path audit on hand-built or traced contours. For shaded art, also inspect a
   greyscale and a two-tone render ([value checks](references/form-and-light.md#value-and-shadow-shape-checks)). Fix the highest-impact visible
   defect in geometry or composition before adding detail.
6. **UnknownEnergy review:** use Remotion Studio and extracted PNG inspection,
   then deliver the requested MP4 for human approval. The optional upstream review
   server is not installed in this curated adaptation. Do not create another app
   or block on it. Use the reference's visual criteria with installed local tools.
7. **Delivery:** keep an editable source, generate an optimized copy only when
   useful, and rerender the copy. Report what was actually checked.

Keep visual changes local during repair. Translate criticism into a visible
defect, its cause, and a concrete edit. Do not claim that a file is visually
verified merely because XML parsing or an automated check passed.

## Choose the smallest useful toolkit

| Need | Default |
| --- | --- |
| Small icon or simple symbol | Native SVG primitives and short paths |
| Repeated objects, structured illustration | SVG.js; add svgdom for headless Node |
| Boolean shapes, curve editing | Paper.js geometry; serialize pathData in headless Node |
| Sketch surface | Rough.js with a fixed seed |
| Pressure ink | Perfect Freehand with explicit pressure points |
| Quantitative chart | D3 scales/shapes or an established chart tool |
| Branching diagram | ELK layout, then SVG rendering |
| Shadows, textures, grading, glass | Native filters from [effects.md](references/effects.md), clipped to the shape |
| Fit to a raster reference | Complexity ladder + `compare_reference.mjs` overlay + `path_audit.py` |
| Logo animation | Frame-driven Remotion motion; extracted PNGs for evidence |
| Shaded figure, bent joints, a face at any angle | 3D construction landmarks and vector bands drawn with installed tools per [joints-and-faces.md](references/joints-and-faces.md) |
| Character animation | Joint groups, IK solved at sampled poses, the principles in [Character motion](references/motion.md#character-motion); review key frames with the user |
| Preview | sharp/librsvg or resvg; use a browser for browser-specific behavior |
| Delivery optimization | SVGO after visual approval |

Do not install the whole toolkit for one small icon. The bundled example suite
uses all dependencies to demonstrate them; ordinary tasks should select a subset.
Respect host instructions for image tools. A raster reference or traced bitmap
does not establish that the final result is clean, editable vector artwork.

## Apply precise SVG rules

- Set the standalone SVG namespace and a finite positive `viewBox`. Preserve
  aspect ratio unless intentional stretching is part of the brief.
- Reserve room for strokes, markers, and filters; geometry bounds alone are not
  always painted bounds. Use SVG paint order deliberately.
- Name groups by objects; prefix definition IDs. Repeated inline instances need
  instance-unique IDs as well as file prefixes.
- Use `fill="none"` for open line work. Define clipping/masking coordinate
  systems deliberately; choose alpha versus luminance mask semantics explicitly.
- Choose `currentColor` for themeable inline assets; external SVG images do not
  inherit their host page's CSS color. Test the actual embedding mode.
- Keep text live when editing or selection matters; outline a delivery copy only
  when needed and when the font license permits. Keep accessible naming and the
  original text. Verify Hungarian accents when present: á é í ó ö ő ú ü ű.
- Keep animation and interaction as an explicit delivery profile. Provide a
  meaningful static state and reduced-motion behavior; test them in a browser.
- Keep vector deliverables free of raster placeholders unless hybrid output is
  requested. Do not substitute a background-colored shape for a transparent hole.

## Installed local tools

Run the two dependency-free Python audits from this skill directory:

```powershell
python scripts/audit_svg.py drawing.svg --json
python scripts/path_audit.py drawing.svg --svg-out ./review/drawing-handles.svg
```

Use the workspace's existing Remotion/Chromium or Sharp to render meaningful
sizes on the intended backgrounds. Inspect static and bracketing motion frames.
The audits do not verify appearance, anatomy, text collision, accessibility,
full SVG conformance or security of an untrusted asset. Keep the editable master.
The upstream optional Node review/optimization helpers are not installed here;
do not run their example commands from the reference documents.

## Finish

Deliver the requested SVG and, where useful, its generator and a preview. State
the target sizes and renderer actually inspected; distinguish unresolved browser,
font, or motion checks. Use the host's persistent file-saving workflow. Do not
promise recognition, aesthetic quality, or cross-renderer fidelity without evidence.

## Local rendering override

This is a curated MIT adaptation. References describe optional upstream tools;
only audit_svg.py and path_audit.py are installed here. Do not run absent scripts
or install a review server. For Remotion use frame-driven transforms instead of
CSS animations, GSAP or requestAnimationFrame loops. Workspace rules and the user
brief govern all local adaptations. Preserve LICENSE.txt and upstream pins.
