# Mint artwork trial

Read test.jpg left to right. Local ComfyUI generated a 640 × 512 sprig with stray borders using DreamShaper 8 pruned, seed 21016, 20 steps. CPU rembg with the local U2Net weights removed the borders. VTracer 0.6.11 installed only under .cache/mint-tracer produced 222 paths at colour precision 5 and speckle filter 8. The trace adds a black fringe, loses fine veins and bands the leaf surfaces. Keep the PNG only as a material reference. The generated result is excluded from release and has no independent commercial clearance in this trial.

The tested cutout faces up with a root near (323,510) and several independent tips. A single grip cannot bend that whole sprig convincingly. For a future test use the original alpha, separate the moving leaves, define a stem pivot for each and check edges over the actual stage. Skip tracing if shading suffers.

Rendered asset is the original project-local MintLeaf in Scenes.tsx. SVG units, stem at (0,0), blade faces right to (494,0), grip scale 0.38, central vein, upper and lower blade, vein branches, advancing reflection and bite clip. No third-party art in this prop.
