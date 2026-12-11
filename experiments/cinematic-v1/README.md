# UnknownEnergy cinematic experiment — unapproved

Production configuration and existing renders remain unchanged. Local checkpoint:
`e12fd91`. Recover individual files with `git restore --source=e12fd91 -- <path>`;
do not reset the whole workspace or remove environments/models.

Scope: GPU audit, controlled voice auditions, three coherent style frames, proposed
script and 10–15 second animated opening. Full cinematic render and permanent
production integration require the user's narrator and visual approval.

Budget: at most 8 GiB additional model weights and 12 GiB additional environment
dependencies for this first experiment, at least 30 GiB free disk, at most one
GPU-heavy worker. Do not install the optional 1.7B model without measured headroom.
CPU fallbacks remain intact. Never kill unrelated applications to reclaim VRAM.

The runner uses an exclusive lock, explicit stage headroom, subprocess lifetime
boundaries, timeouts, device-memory sampling, failure logs and explicit CPU
fallback commands. It cannot coordinate programs started outside this runner.
Close/unload only workers launched for this experiment. Report sampled device
VRAM separately from model allocation; WDDM includes desktop allocations.

## Verified upstream distinctions

- Standard Chatterbox exposes exaggeration and CFG; Turbo uses different controls:
  https://github.com/resemble-ai/chatterbox/blob/master/README.md
- Qwen's current implementation explicitly clears `instruct` for 0.6B:
  https://github.com/QwenLM/Qwen3-TTS/blob/main/qwen_tts/inference/qwen3_tts_model.py
- GPU drawing and hardware encoding are separate Remotion capabilities:
  https://www.remotion.dev/docs/gpu
  https://www.remotion.dev/docs/options/hardware-acceleration

Preserve model-required watermarking. Candidate 06 uses the existing synthetic
Michael reference; model and reference provenance require separate entries.
Do not substitute a person's recording without explicit cloning/commercial consent.

## Experimental creative direction

Moderately detailed illustrated 2.5D marine documentary. Teal water, warm coral
subject, pale cyan bubble highlights; one coherent texture and light direction.
Side-view shrimp with one enlarged snapping claw; preserve anatomical appendages.
Full-bleed habitat, medium action and claw cutaway. Actual claw articulation,
water-jet propagation, bubble growth and rapid collapse must carry explanation.
No cards, progress bars, faux metrics or decorative HUD. Captions use 2–4 words
where natural and move away from the claw/action; one reading area at a time.

Adapt five story beats to the mechanism: hook, question, mechanism, consequence,
payoff. Aim 28–38 seconds only if the natural take explains clearly; do not rush.
Five distinct hooks, grade 5–6 everyday language, no stock AI transitions.
Voice target: mature, warm, connected conversational phrasing with controlled
curiosity. Speed changes are not expression controls. Preserve natural breaths.
Sound should reserve its largest event for bubble collapse, with narration primary.

Permanent skill rewrites and AGENTS/settings updates are staged here until approval.

Complete staged skill replacements are in `skills/`. They are not installed over
the production skills. `config.json` records the opt-in experimental configuration.

Downloads run through `experimental_fetch.py` before GPU inference. Pinned model
snapshot manifests keep inference offline and prevent a network stall from holding
the GPU queue. Two requested model selections total about 5.30 GiB, within budget.
Perth's missing pkg_resources import is repaired by pinning setuptools 80.9.0 in
the standard Chatterbox environment; built-in watermarking is retained.

Qwen's preset-speaker CPU synthesis works without installing the optional external
SoX binary or FlashAttention. Its warnings alone do not justify additional installs.
FP16 GPU inference failed; BF16 is tested separately, matching official guidance.
