# Local narration contract

Adapted from MIT Skill TTS scene manifests; exact revision and license notice are
recorded at workspace root. No external launcher or provider is installed.

Record engine, model revision, voice/reference provenance, supported parameters,
seed when supported, text hash, output path/hash, sample rate, actual duration,
generation time, and raw completeness. Cache identity includes text, model,
reference hash and supported settings. A changed input invalidates downstream
alignment, captions and visual cues. Filename equality is not a cache hit.

Verify raw Whisper text before script reconciliation; keep original evidence.
Turbo does not support standard Chatterbox CFG/exaggeration; Qwen 0.6B does not
support 1.7B instruction control. Preserve required watermarking.

Isolated measurements in `experiments/cinematic-v1/REVIEW.md` remain available for
explicit experiments. They do not select a permanent narrator. Choose execution
from actual free RAM/VRAM; do not overlap TTS, ComfyUI and rendering on the 4 GB GPU.
