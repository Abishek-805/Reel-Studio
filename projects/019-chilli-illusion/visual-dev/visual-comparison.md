# Visual Development Comparison (`019-chilli-illusion`)

## 1. Visual Development Approaches Evaluated Locally

We evaluated two local workflows head-to-head on `1080×1920` stills (rendered and visually inspected directly):
1. **Pure ComfyUI Raster Generation (`DreamShaper 8 + RealESRGAN x4plus_anime_6B`):**
   - `projects/019-chilli-illusion/visual-dev/comfy_chilli_study.png` (seed `51106`)
   - `projects/019-chilli-illusion/visual-dev/comfy_character_study.png` (seed `51103`)
2. **Hybrid ComfyUI Environments + Lineless Layered Character/Prop Rigs + True 3D `@remotion/three` Molecular Rig:**
   - `Frame_A_chilled_chilli.png`: `kitchen_portrait_bg.png` shallow bokeh + grounded dark charcoal slate countertop (`#18252b`) + lineless sculpted glossy red chilli, faceted translucent ice, stoneware saucer, sliding refracting water droplet, and edge-anchored pinching hand.
   - `Frame_B_character_reaction.png`: `kitchen_portrait_bg.png` warm amber key light + bottom-anchored lineless 3/4 adult character (`ChilliCharacterRig`) with recessed eye sockets, coordinated inner brow pinch, flush cheeks, asymmetric parted mouth, and forearm gripping a visibly bitten chilli revealing white pith & seeds.
   - `Frame_C_trpv1_receptor.png`: `TRPV1Channel3D` (`@remotion/three`) true 3D 4-subunit transmembrane TRPV1 tetramer embedded inside an open front cutaway phospholipid bilayer with docked glowing amber Capsaicin molecule in the lateral vanilloid pocket and unobstructed upward `Na+`/`Ca2+` ion flux.

## 2. Direct Visual & Technical Comparison

| Criterion | Pure ComfyUI Raster | Hybrid ComfyUI + Lineless Rigs + Three.js | Comparison vs Rejected `018-spicy-food` |
| --- | --- | --- | --- |
| **Artistic Quality** | High countertop/ice/pepper surface texture (`comfy_chilli_study.png`), **but fails on spicy-reaction humans** (`comfy_character_study.png` produced facial red-sauce splatter, distorted mouth pepper, extra finger artifacts). | Clean cohesive Pixar/Arcane-inspired warm-vs-cool directional lighting (`#FFBE70` key vs `#142027/#27575B` shadows), crisp silhouettes, zero AI hand/mouth artifacts. | Eliminates `018-spicy-food` sharp profile cutout, unshaded banana-pepper vector, and boxy 2D receptor/nerve doodle. |
| **Character & Prop Consistency** | Poor across sequential poses — changing mouth opening, eyebrow pinch, or pepper bite radius causes frame-to-frame identity drift. | **100% deterministic across every frame** — same character, sweater, chilli curve, bite notch, and receptor subunits hold identity from `0s` to `30s`. | Fixes flat one-pose cutouts while keeping smooth brow, eye, jaw, shoulder, and forearm motion curves. |
| **Material Detail** | Strong painterly surface grain on static objects (`comfy_chilli_study.png`). | Specular clearcoat curvature on chillies, faceted frosted ice, glossy iris catchlights, and physical PBR materials on 3D receptor proteins & lipid bilayer. | Upgrades flat uniform vector fills into multi-stop key/fill/bounce gradients and real WebGL PBR specular shading. |
| **Lighting Integration** | Rich static lighting (`51101/51102/51106`), unpredictable when subject + action change. | Unified upper-left warm window/pendant key across all 3 planes (`kitchen_portrait_bg.png` bokeh -> countertop rim -> character temple/nose -> 3D receptor speculars). | Solves disconnected flat lighting and floating crop boxes from earlier drafts. |
| **Animation Feasibility** | Cannot cleanly lift one isolated chilli off ice, slide condensation beads smoothly, push inside a TRPV1 pore, or blink/wince frame-by-frame without flicker. | **Every scientific beat is cleanly animatable**: droplet slide, bite notch transition, brow/lid/jaw acting, camera push into 3D TRPV1 dock & pore dilation, ion flux. | Enables real cause-and-effect visual storytelling rather than static slide dissolves. |
| **Hardware Fit (`RTX 3050 4 GB VRAM`, `16 GB RAM`)** | Generating all shots/frames + upscaling + inpainting per motion beat stresses 4 GB VRAM and risks timeouts/OOMs. | **Ideal fit**: ComfyUI generates only `2–4` cached static background environment plates once (`--lowvram`); Remotion renders 2D/3D (`--concurrency=2`, `--gl=angle`) fast and deterministically. | Same lightweight GPU budget while raising molecular & character dimensionality substantially. |

## 3. Recommended Pipeline Direction (Awaiting Owner Approval)

Proceed with **Hybrid ComfyUI Backdrop Plates (`kitchen_portrait_bg.png`) + Lineless Layered Rigs (`ChilledChilliRig`, `ChilliCharacterRig`) + `@remotion/three` 3D Molecular & Nerve Staging (`TRPV1Channel3D`)**, optionally incorporating subtle dark slate countertop procedural texture noise where visible.

- **Held strictly at Visual Development checkpoint:** Motion Proof Tests (`A` and `B`) and full-film `25–30s` rendering have **not** started pending owner selection of **Voice Sample (`A`, `B`, or `C`)** and approval of **Frames `A`, `B`, and `C`**.
