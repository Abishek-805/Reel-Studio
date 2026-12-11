# Controlled hardware audit — 11 December 2026

Measured on this laptop; this is a working experiment log, not an approval report.

| Item | Observed |
|---|---|
| GPU | NVIDIA RTX 3050 **A** Laptop GPU, 4094 MiB, WDDM |
| Driver | 617.71; nvidia-smi reports CUDA driver compatibility 13.4 |
| Baseline VRAM | 1168 MiB used / 2926 MiB free on initial reading; fluctuates with desktop use |
| CPU | Intel i5-13450HX; instantaneous load 34% on initial reading |
| System memory | 16,478,072 KiB visible; 6,138,308 KiB available on initial reading |
| Disk | C: 509,722,226,688 bytes total; 122,325,032,960 bytes free initially |
| Main Python | 3.14.7; ORT 1.32.0 CPU/Azure; CTranslate2 4.9.2 detects one CUDA device; faster-whisper 1.2.1 |
| Kokoro Python | 3.12.16; ORT 1.32.0 CPU/Azure; no PyTorch/CTranslate2 |
| Chatterbox Python | 3.12.16; ORT 1.32.0 CPU/Azure; no PyTorch/CTranslate2 |
| ComfyUI Python | 3.12.16; PyTorch 2.11.0+cu128; CUDA available; cuDNN 91900 |
| Remotion | 4.0.549; configured concurrency 2 |
| FFmpeg | h264_nvenc listed, alongside libx264; listing alone does not establish working NVENC |

CUDA driver compatibility is not a toolkit installation or inference benchmark.
Separate per-environment JSON probes are retained beside this document.

## Actual failures and limitations

- `npx remotion gpu` failed navigating the bundled browser to `chrome://gpu`
  with `net::ERR_FAILED`. No claim of Chromium GPU capability based on this probe.
- ComfyUI warns that some optimized kernels require cu130; the existing cu128
  environment still generated SD1.5 images using its working eager backend.
  Do not upgrade that environment merely to suppress this warning.
- Main Python has no `requests`; diagnostic HTTP calls must use stdlib or the
  existing ComfyUI environment. This is not a reason to modify production deps.
- ComfyUI workers launched by the existing generator exit when finished; a later
  `/free` request returned connection refused. No unrelated process was stopped.

## Art experiments

DreamShaper 8, existing checkpoint, 576×1024, 28 steps, seeds 60301–60303.
Initial animal scene: **rejected** (incorrect anatomy, missing proper snapper).
Claw prompt: **rejected** (collage of unrelated marine forms, no valid mechanism).
Environment: palette/composition reference only. Crop printed border/signature
from the composition; no reference artwork is copied. It is not an anatomy source.
Comfy server logged 37.78s for first generation and 66.54s for last generation;
these exclude Python/server cold start and are not end-to-end timings or speedups.

## Completed render/encoding measurements

One run each, concurrency 2, frames 0–29 of the same prototype. These include
CLI startup/bundling/encoding and run under changing desktop load; not a rigorous
warm throughput study or a promise for every composition.

| Configuration | Wall seconds | Sampled device peak MiB | Worker-tree RAM peak MiB |
|---|---:|---:|---:|
| Remotion default | 26.087 | 1340 | 1045.8 |
| Remotion ANGLE | 28.604 | 1512 | 1022.6 |
| Remotion software swangle | 112.568 | 1512 | See JSON |
| FFmpeg libx264 medium CRF 18 | 13.614 | 1313 | 911.1 |
| FFmpeg h264_nvenc p5 CQ 18 | 4.750 | 1520 | 360.3 |

Encoding uses four seconds of synthetic testsrc2, 1080×1920 at 30 FPS. Different
quality controls are not bitrate-equivalent. Do not infer final art quality from
this test. Default Remotion stays unchanged; NVENC is a verified draft option.

## Completed alignment measurement

The same 28.843s Kokoro Michael story, small.en: CPU int8 timed call 40.257s;
CUDA int8_float16 timed call 25.758s. CUDA whole worker 39.399s, sampled device
peak 1603 MiB, sampled worker-tree RAM 827.7 MiB; returned to 1111 MiB device use.
Both raw completeness checks passed 100%, zero missing runs/repetitions.
These timing scopes differ; compare timed calls with timed calls. Word timing
accuracy against a human annotation has not been established.

## ONNX findings

1. ORT GPU 1.32.0 advertises CUDA but its default PyPI wheel requires CUDA 13;
   existing CUDA 12 DLLs cannot satisfy it. All sessions actually fell back to CPU.
   Official compatibility table now documents this change from ORT 1.27:
   https://onnxruntime.ai/docs/execution-providers/CUDA-ExecutionProvider.html
2. ORT GPU 1.26.0 uses existing CUDA 12.8/cuDNN 9 DLLs read-only from ComfyUI.
   Full-CUDA request failed at embed_tokens `/text_emb/Gather_Quant` with
   `GatherBlockQuantized` / cudaErrorInvalidConfiguration.
3. Moving **only embed_tokens** to CPU succeeded. Profiles show CUDA node events
   in speech_encoder, language_model and conditional_decoder, with some CPU
   partitions. Not an all-GPU model. Short synthesis: 4.16s generated in 9.26s,
   versus 569.64s in the first CPU-only fallback run. Both have cold-start/system
   load differences and profiling enabled; not a production throughput guarantee.
4. No production voice script or approved narrator configuration was changed.
   New full-story takes preserve pauses instead of applying the existing internal
   silence-shortening routine. Permanent narrator remains a human decision.

Experimental environments total about 11.16 GiB logical size (hardlinks may share
physical storage), within the 12 GiB dependency budget. Existing environments
and weights remain intact. Optional 1.7B Qwen is excluded from this experiment.

## Full-story voice results so far

- Hybrid Turbo Michael: 29.960s audio, 404.585s whole worker, sampled device
  peak 2820 MiB / worker RAM 3402.9 MiB. All spoken words pass raw completeness.
- Qwen Ryan CPU float32: 32.640s audio, 159.569s timed load+synthesis; raw
  completeness 100%. Built-in speaker, no human recording supplied or cloned.
- Qwen Ryan CUDA BF16: 34.560s audio, 318.543s timed load+synthesis, 340.922s
  whole worker; peak PyTorch allocation 2562.6 MiB, sampled device 3746 MiB,
  worker RAM 2311.1 MiB. Raw completeness 100%. CUDA worked but was slower
  than CPU in these trials; do not promote it purely because it uses the GPU.
- Qwen CUDA FP16 failed with device-side assertion; its CPU fallback completed.
  A fresh worker was required for the subsequent BF16 trial.
- Standard Chatterbox initially loaded near 3810 MiB device usage, then failed
  because Perth's ImportError was swallowed and its watermarker became None.
  Direct import identified missing pkg_resources. Pinning setuptools 80.9.0
  restored Perth; an actual one-second synthetic audio watermark test passed
  with finite output. No dummy watermarker or bypass was used.

Warm CPU alignment of the hybrid take took 13.362s and Qwen CPU take 10.945s;
another CPU alignment under model-loading load took 39.316s. The earlier 40s
versus 26s CPU/GPU comparison is not enough to establish a universal winner.
Prefer measured complete-stage behavior and avoid overlapping RAM-heavy stages.

Model preparation: standard Chatterbox pinned snapshot 3,191,966,992 bytes;
Qwen selected files 2,498,383,610 bytes. These are within the combined 8 GiB
model budget. Initial Qwen HTTP transfer timed out; installed official hf-xet
transport succeeded with pinned preparation in 481.923s. Standard preparation
took 486.335s. These are download timings, not synthesis timings.

## Final first-gate results

Six full-story auditions are complete in narrator-auditions-v2.wav (190.24s).
All pass raw speech completeness. Loudness spread is 0.01 LU around -17.10 LUFS.
Qwen CPU Ryan is provisional opening narration, not a permanent selection.

Standard Chatterbox completed default .5/.5 (29.68s audio, 478.409s load+synth,
15.201s shared load) and .65/.4 (29.56s audio, 614.123s warm take).
Peak torch allocation reached 3915 MiB: very little 4 GB headroom. The third
.4/.6 take hit the 1800-second batch limit before completed decoding, so it is
excluded. A supervisor bug initiated a duplicate CPU fallback after timeout;
only that owned process tree was stopped, original outputs remained intact.
The runner now forbids fallback on timeout and the standard worker refuses
existing output paths. Six guardrail tests pass. Standard CPU feasibility was
not established; timeout is not evidence of CPU incompatibility.

A fresh unprofiled hybrid ONNX short probe generated 4.16s in 30.71s, versus
9.26s for the earlier profiled trial. These variable single trials do not prove
that profiling removal improves speed. Actual per-session CUDA events are
recorded separately from requested providers; embed_tokens stays on CPU.

Qwen CPU whole worker took 177.342s with 6241.1 MiB sampled peak worker RAM.
Its CPU fallback preflight now reserves 7200 MiB available RAM. GPU BF16 uses
less host RAM but was slower in these trials; optional 1.7B is not installed.

Generated malformed animal/collage plates were rejected. Accepted art uses
cropped interior water/plant imagery and a shell material crop over a controlled
articulated rig. Source permissions and exact DreamShaper checkpoint hash are
recorded in dreamshaper-permissions.json. Staged skills remain uninstalled.

Final opening: opening-cinematic-v4-unapproved.mp4, 13.4s, 1080x1920/30,
H.264/AAC 48kHz; actual encoded mix -16.20 LUFS / -4.49 dBTP. Final raw
Whisper coverage is 100%, no missing run/repetition. Inspected 16 extracted
frames and three full-resolution references. Corrected the claw hinge and prey
response before final inspection. Creative narrator/style approval is pending;
no complete Short or final creative pass is claimed. See REVIEW.md.

Dependencies remain about 11.16 GiB logical, selected model cache 5.3 GiB,
measured free disk 100.776 GiB. Existing environments/models remain intact.
