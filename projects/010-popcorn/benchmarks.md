# Local pilot, not default changes

Ming matched the test words in all six trials. Connected A and two passages B used seed 1895 and the approved anchor. Load 3.22 s. No evidence from listening that temperature should change. For passage mode put passage_instruction on the first cue of each block, starting at zero. Keep enough context and compare directly with the reference.

| Trial | audio s | wall s | RSS MiB | device used MiB | median estimated Hz | below −45 dB s |
|---|---:|---:|---:|---:|---:|---:|
| A 0 |7.4|19.42|1588|3789|132|1.40|
| A .4 |7.3|17.28|1610|3776|155|1.50|
| A .68 |7.3|17.64|1611|3717|154|1.52|
| B 0 |7.7|18.35|1611|3717|142|1.60|
| B .4 |7.6|18.05|1612|3717|152|1.57|
| B .68 |7.7|18.12|1612|3718|138|1.61|

Remotion 4.0.549 three PNG samples default 16.26 s then ANGLE 6.22 s. Warm cache confounds timing, different hashes. Retain default for complete renders.

Depth Anything V2 Small CPU: 10.37 s including load, 927 MiB peak working set. Opposing 10 px shifts on 405×720 kitchen separated grain but moved text and softened boundaries. No obvious holes at test scale. Prefer independent layers. DepthFlow not required.

RTX 3050 4 GB: stable-diffusion.cpp Vulkan 571e42f with CPU offload, diffusion flash attention, CFG 1, eight steps, 512×768. SHA verified Z-Image-Turbo Q3_K, Qwen3-4B-Instruct-2507 Q4_K_M and ae.safetensors, 5.98 GB combined. One image 102.74 s, sampled 3525 MiB process RSS and 3230 MiB total GPU used. Kitchen painted well but generated an entire cob instead of a grain. Reject for this shot. Keep DreamShaper and ComfyUI. No models distributed. MIT runtime, Apache 2.0 repository metadata for tested weights. Local sources and revisions:

- https://huggingface.co/leejet/Z-Image-Turbo-GGUF/tree/c61c0e422dc8b541b7548cf33a4ef8302b0f8085
- https://huggingface.co/unsloth/Qwen3-4B-Instruct-2507-GGUF/tree/a06e946bb6b655725eafa393f4a9745d460374c9
- https://huggingface.co/Comfy-Org/Z-Image-Turbo/tree/6fc90a3b1b653e935a0d175e260736de25b84df5
- https://huggingface.co/depth-anything/Depth-Anything-V2-Small-hf/tree/5426e4f0f36572d16453bbda7a8389317b1bef99