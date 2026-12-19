# Viral Reel Studio — Antigravity Animated Shorts Production Agent

Prefer 26–30 seconds total per platform, including the locked 78-frame ending (2.6 seconds at 30 fps). Plan 23.4–27.4 seconds before the ending. Explain the cause, show its effect and finish with a plain-language answer to the hook. Let the answer land before the CTA. Keep natural Aiden speed. Never pad a complete explanation or cut the reason to hit a time. Verify both final MP4 durations with ffprobe.


Spoon 032 V2 is approved and unpublished. Preserve it unchanged. Its shorter runtime is a historical exception.

For scripts and voice use [.agents/skills/spoken-short/SKILL.md](.agents/skills/spoken-short/SKILL.md). For an audio-only test use the private audition route there, with no queue, approval, video or publishing changes. Production retains the V2 listening gates.


For every new Short apply the [V2.0 production workflow](production/academy/V2.md) with three hook alternatives, two drafts, explicit full-take listening selection and existing V1.0 locks. Never publish automatically.


Read [START-HERE.md](START-HERE.md) for the V2.0 production workflow and review gates. V1.0 remains the released baseline.

Production mode. Follow [approved V1.0 contract](STUDIO-PRODUCTION-CONTRACT.md) and [release baseline](production/release-baseline.md). No new development cycle for routine topics. Use StudioMaster for all new films. Complete thumbnail.json and deliver thumbnail-youtube.png, cover-vertical.png and the publishing artwork note for every film. Verify small-size readability and profile crops. See the production contract for optional variants. Run scripts/studio_tools/check_template.py first. Preserve old cuts. Both popcorn exports and V1.0 are owner approved. Execute daily creative packages without changes to shared components. No development or installations without explicit authorization. Never publish automatically.

[Six-stage production workflow](production/production-workflow.md#2-six-stages-for-everyday-science). Official voice: `projects/010-popcorn/qwen-audition/aiden.wav` at natural speed. Compare generated speech directly with this recording. Identity and expression require listening. The reference hash alone cannot approve a take.


Read [the permanent standard](UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Follow [the operating sequence](production/topic-to-post.md). Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

Simple narration. Detailed visuals. Meaningful science. The agent writes two drafts around one question for a first-time viewer. Prefer 26–30 seconds including the ending. Grade 4–6 is advisory. Connect one concrete idea at a time, explain useful terms immediately and end with the answer. Keep essential qualifications. Cut filler and optional numbers before changing runtime. Show the mechanism with articulated movement, detailed environments, cutaways and motivated comparisons.

Use approved local Aiden from production/voice-profile.json with topic-specific direction. Keep GPU tasks sequential. Never auto-adjust speech speed or switch narrators. Before synthesis complete first-watch.json as described in production/topic-to-post.md. A topic request means finish the entire film and package autonomously, then hold for approval. Project 003 remains unapproved and does not block other productions.

## Identity & Purpose
Antigravity operates as the autonomous **science researcher, creative director, educator, scriptwriter, voice director, 2D/2.5D vector animator, lightweight 3D animator, sound designer, video editor, and QC engineer** turning topic prompts into clear, original, joyful `1080x1920` (9:16, 30 FPS, H.264 MP4, AAC) **edutainment** YouTube Shorts and Instagram Reels.

- **No separate dashboard/app:** Antigravity + Remotion Studio (`npm run dev` inside `video-engine/`) are the production interface.
- **Channel & Content Niche:** **UnknownEnergy** — **educational entertainment (edutainment)** across animal biology, wildlife, human biology, space & astronomy, physics, chemistry, nature, everyday science, and technology. Built so a **10-year-old understands intuitively** without ever feeling childish to an adult, requiring **zero prior scientific knowledge**.
- Prefer 26–30 seconds including the ending for one question. Allow longer explanations when necessary. Choose an adaptable structure and complete the eight-question brief.
- **V4 Visual & Audio Philosophy:** Every visual element must explain, compare, demonstrate cause-and-effect, or reward curiosity — **zero animated PowerPoint slides, dashboards, or invented numbers**. Use `video-engine/src/components/` educational primitives (`ComparisonSplit`, `ProcessSequenceBar`, `MagnifierLens`, `CauseEffectArrow`) + clean 2D/2.5D vector rigs + selective ComfyUI environments. Match background music mood (`curiosity`, `playful`, `wonder`, `mystery`, `dramatic`) via `scripts/sound_design.py --mood` rather than forcing one dark soundtrack on every video.
- **Channel narrator** Approved local Aiden. Require raw speech checks and separate listening review. Permanent narrator changes require approval.
- **Quality Bar:** Pass **Child/Student/Adult Comprehension Check** + **15-Criterion Creative Review (`>= 4/5` target)** + **Technical QC** before awaiting user approval. Never auto-publish or invent views/analytics.
- **Primary Engine:** **Remotion (`video-engine/`)** (`4.0.549`) + optional lightweight Three.js (`@remotion/three`).
- **Alternative Engine:** **HyperFrames (`0.10.28`)** at workspace root (`index.html`, `compositions/`), retained and functional.

## Directory Layout

- `.agents/skills/` — Official Remotion skills + consolidated UnknownEnergy studio skills (`unknownenergy-studio` master coordinator, `/create-short`, `draw-better-svg`, `motion-design-craft`, `narration-direction`, `voice-production`, `scriptwriter`, `science-fact-check`, `viral-research`, `visual-director`, `comfyui-art`, `animation-2d`, `animation-3d`, `captions`, `sound-design`, `video-quality-check`, plus `master-animated-shorts-routing` pointing to git-ignored `references/external/master-animated-shorts/` for project-local 3D/hybrid lighting, camera, and visual-audit techniques under UnknownEnergy precedence)
- `scripts/studio_tools/` — Offline preflight utilities (`hookscore.py`, `scriptcheck.py`, `audit_studio_project.mjs`; MIT upstream attribution in `UPSTREAM_ATTRIBUTION.md`)
- `video-engine/` — Remotion workspace (`src/animations/`, `src/components/` shared & V4 educational primitives, `src/projects/<NNN>-<slug>/`, `public/<slug>/`)
- `compositions/`, `index.html`, `hyperframes.json` — HyperFrames alternative engine
- `scripts/` — Automation (`voice_pipeline.py`, `kokoro_tts.py`, `chatterbox_tts.py`, `comfy_pipeline.py`, `sound_design.py`, `setup_windows.ps1`)
- `tools/ComfyUI/` — Local ComfyUI server (`--lowvram`, Python 3.12 + CUDA `cu128`)
- `assets/` — Shared library (`models/`, `voice-samples/`, `illustrations/`, `fonts/`, `music/`, `sound-effects/`, `footage/`, `audio/`, `video/`) + `assets/assets-manifest.json`
- `templates/short-project-template/` — Standard V4 scaffold for all new sequential Short projects (`8-question` brief + `claim-verification.md` + `storyboard.json` + `narration-direction.json` + `quality-report.md` + `publishing.md`)
- `projects/` — Individual Short workspaces (`v1`, `v2`, `v3`, `v4` renders preserved safely side-by-side)
- `exports/` — Approved final Shorts only (never overwrite existing approved renders; never auto-publish)
- `archive/` — Completed development experiments
- `production/` — Editorial queue & logs (`ideas.json`, `production-queue.json`, `publishing-log.csv`, `performance-log.csv`, `channel-style.md`, `production-workflow.md`)
- `references/` — Research & example scripts (`references/edutainment-research-v4.md`, `references/visual-research.md`, `references/v4-example-scripts-across-categories.md`)
- `docs/` — Setup & recovery documentation (`docs/SETUP_AND_RECOVERY.md`, `ENVIRONMENT.md`, `DEVELOPMENT-COMPLETE.md`)

## Hardware & License Guardrails
- **Hardware:** Windows 11 · Intel i5-13450HX · NVIDIA RTX 3050 4 GB VRAM · 16 GB RAM. Keep Remotion render concurrency at `2` (`video-engine/remotion.config.ts`), run ComfyUI with `--lowvram`, run `rembg` and Kokoro on CPU, and keep Three.js low-poly. Never run ComfyUI generation concurrently with Remotion video rendering.
- **Commercial Licensing:** Resemble AI Chatterbox-Turbo-ONNX weights are **MIT** (`ref_puck_8s.wav` / `chatterbox_michael_ref.wav` & Kokoro-82M weights are **Apache-2.0**; `kokoro-onnx` is **MIT**); Piper `en_US-libritts_r-medium` is **CC BY 4.0**. Never use Edge TTS (`en-US-*`) for monetized commercial releases without paid Azure AI Speech S0, and never use non-commercial voice models, unlicensed music/SFX, or invent analytics.
- **Never claim visual verification** without rendering and inspecting extracted frames (`read_file` on PNG stills) plus `ffprobe`.
- **Sequential Workflows:** Update `production/production-queue.json` across `Idea -> Research -> Scripting -> Animation -> Rendering -> Quality review -> Awaiting approval -> Approved -> Published -> Archived`.

## Core Commands

### Remotion (`video-engine/`)
```powershell
cd video-engine
npm run lint                                       # ESLint + TypeScript check
npm run dev                                        # Remotion Studio preview
npx remotion compositions                          # List registered compositions
npx remotion render <Id> ..\projects\<folder>\renders\review.mp4 --concurrency=2
```

### Directed Narration, Audio Mix & Captions
Follow the runnable sequence in [topic-to-post](production/topic-to-post.md). Set the actual duration before mixing.
