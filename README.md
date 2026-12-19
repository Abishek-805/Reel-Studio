# UnknownEnergy Studio

Prefer 26–30 seconds total per platform, including the locked 78-frame ending (2.6 seconds at 30 fps). Plan 23.4–27.4 seconds before the ending. Explain the cause, show its effect and finish with a plain-language answer to the hook. Let the answer land before the CTA. Keep natural Aiden speed. Never pad a complete explanation or cut the reason to hit a time. Verify both final MP4 durations with ffprobe.

For every new Short apply the [V2.0 production workflow](production/academy/V2.md) with three hook alternatives, two drafts, explicit full-take listening selection and existing V1.0 locks. Never publish automatically.


**V1.0 approved · Regular production · Manual publishing only**

UnknownEnergy explains the science behind things people see, eat and use every day. This repository holds the Remotion projects, production rules and review records for vertical Shorts and Reels.

## Start here

- [Production contract](STUDIO-PRODUCTION-CONTRACT.md) defines the locked components and required deliverables.
- [Release baseline](production/release-baseline.md) and [permanent standard](UNKNOWNENERGY-PRODUCTION-STANDARD.md) describe the creative and technical checks.
- [Topic to post](production/topic-to-post.md) gives the command sequence. [Production queue](production/production-queue.json) records current versions and review status.
- [Setup and recovery](docs/SETUP_AND_RECOVERY.md) covers the local environment. A clone alone does not include the model weights, voice references, audio mixes or finished MP4s.

The release tag [unknownenergy-studio-v1.0](../../tree/unknownenergy-studio-v1.0) preserves the approved baseline. Main includes later production rules, artwork requirements and episode sources. Keep StudioMaster, Aiden at natural speed, branding, caption motion, sound system, engagement endings and export settings locked.

## The Secret Science of Food

Series numbers are separate from project IDs. Check the queue before starting a new topic.

| Series | Project | Current cut | Next topic |
| --- | --- | --- | --- |
| 01 | [Popcorn](projects/010-popcorn/v11) | Approved reference | Onions |
| 02 | [Onions](projects/011-onion-tears/v3) | V3 approved | Gum |
| 03 | [Chewing gum](projects/012-gum/v2) | V2 awaiting review | Apples |
| 04 | [Apples](projects/013-apple) | V1 awaiting review | Soda |

Soda, chocolate, brain freeze, bread and spicy food follow in the planned sequence. Give the complete answer first. Preview a confirmed next episode in one short question, then use the locked 78-frame ending. Skip the preview when there is no confirmed successor.

## Local production

Run from the repository root in PowerShell on the configured Windows workstation.

```powershell
.venv/Scripts/python.exe scripts/studio_tools/check_template.py
.venv/Scripts/python.exe -m unittest discover -s scripts/studio_tools -p "test*.py"
npm.cmd --prefix video-engine run lint
npm.cmd --prefix video-engine run dev
```

1. Check the brief and sources, write two drafts, then complete the first-watch review.
2. Generate local Aiden narration using the [voice profile](production/voice-profile.json). Compare with the approved recording by ear. Verify words and align captions before animating.
3. Build original topic artwork and animate the mechanism. Run GPU jobs sequentially and render with concurrency 2.
4. Deliver 1080 × 1920, 30 fps H.264/AAC cuts with separate YouTube and Follow endings, SRTs, publishing notes and QC records. Include thumbnail-youtube.png (1280 × 720) and cover-vertical.png (1080 × 1920). Check profile crops and include an Instagram-safe variant when needed.
5. Inspect encoded frames and listen to both mixes. Hold for owner approval. Record only supplied analytics in the [performance tracker](production/performance-log.csv). The owner posts and sets related videos.

## Workspace map

| Location | Purpose |
| --- | --- |
| [production](production) | Queue, policies, publishing and performance logs |
| [projects](projects) | Research, scripts, timing, artwork inputs and versioned local review packages under renders |
| [video-engine/src/projects](video-engine/src/projects) | Episode compositions and word timing |
| [video-engine/src/components](video-engine/src/components) | Shared locked components |
| [scripts](scripts) and [templates](templates) | Local production utilities and project scaffolding |
| assets and video-engine/public | Media library and render inputs |
| exports | Approved delivery packages |
| archive and experiments | Historical work and earlier approaches |
| .cache and tools | Local runtimes, working data and models. Do not clear wholesale. |
| trash | Local recovery area excluded from Git. Dated cleanup folders contain restore.csv with original paths. |
