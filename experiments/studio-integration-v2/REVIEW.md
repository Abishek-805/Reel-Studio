> **Rejected by the user.** Preserve for history only; do not use this preview as the channel style or narrator baseline. Project 003 recovery is the active production.

# UnknownEnergy skill integration — approval preview

[Watch the 13.4-second science preview](../../projects/006-studio-experiment-blink/renders/preview-skills-integration-v1.mp4).

The existing coordinator now has complete drawing references, verified source
pins, consolidated storytelling/art/audio guidance, and stronger local QC.
No new skill folders, packages, model weights, cloud providers or apps were added.

- [22-repository comparison and adoption decisions](../../references/github-skill-comparison-report.md)
- [Exact source revisions and reviewed file hashes](../../references/upstream-review-evidence.json)
- [Brief and five hook angles](../../projects/006-studio-experiment-blink/project-brief-v2.md)
- [Script](../../projects/006-studio-experiment-blink/script-v2.txt)
- [Scientific sources and corrections](../../projects/006-studio-experiment-blink/claim-verification-v2.md)
- [Quality report](../../projects/006-studio-experiment-blink/quality-report-skills-v1.md)
- [Six integration checks](integration-checks.json)
- [Audio provenance and hashes](audio-manifest.json)

![Character](artifacts/reference-character.png)
![Eyelid occlusion](artifacts/reference-eyelid.png)
![Illustrative response suppression](artifacts/reference-response.png)

Narration is provisional Ryan from the already-installed Qwen 0.6B CustomVoice
BF16 worker. No human recording, cloning or instruction control was used. Model
license is Apache-2.0. CPU preflight rejected the available RAM; GPU synthesis
used 2309 MiB peak torch allocation and 3293 MiB sampled total device memory.
Timed load+synthesis was 47.84s; complete worker lifetime was 111.91s, including
imports/cleanup. Rendering ran afterward, concurrency 2, in 25.13s.

Final encoded MP4: 1080×1920, 30 FPS, H.264/AAC 48 kHz, -16.25 LUFS,
-3.48 dBTP. Raw speech completeness is 100%, with no missing run or repetition.
Fifteen extracted frames and two full-resolution mechanism frames were inspected.
Automatic black/silence/freeze detectors reported no flagged intervals.

Human review still decides voice maturity, naturalness and overall creative fit.
The media tool returned audio but this session cannot listen to audio input;
no subjective listening pass is claimed. This is an unapproved preview, not a
publication-ready full Short. The existing four Shorts and previous previews
remain intact. The separate pistol-shrimp narrator/style approval remains pending.

Please approve this direction or identify changes before applying it to earlier
projects. No upload or publishing is authorized by a passing preflight.

For local Studio review, from `video-engine`:
`npx remotion studio src/studio-integration-experimental.tsx --port=3001`.
The production Root and existing compositions were not changed for this revision.
MP4/audio remain local; Git contains source, selected notices and evidence only.
