# UnknownEnergy — 22-Repository GitHub Skill Research & Integration Report

**Revalidated:** `2026-12-12`
**Host Environment:** Windows 11 · Intel Core i5-13450HX · NVIDIA RTX 3050 (4 GB VRAM) · 16 GB RAM
**Verification method:** Read-only GitHub commit/tree API and commit-pinned raw
README, skills, available AGENTS files, licenses, representative source/templates
and references for all 22 repositories. Exact paths, content hashes, commit dates
and full revisions are in [upstream-review-evidence.json](upstream-review-evidence.json).
This is a representative source review, not exhaustive execution or a malware
certification. No remote installer, third-party stack, API provider or model was
installed for this integration. Existing selected Python copies match upstream text.

**Example review:** rendered and visually inspected `boy-bike.svg` (Draw Better SVG),
`cozy-commit.svg` and `designer.svg` (MengTo) with the existing Sharp installation.
The bicycle silhouette, articulated grouping, gouache shading and varied contour
weights are useful. Marketing cards and decorative marks are not our science style.
Other examples were source/documentation reviewed; their finished playback and
voice quality were not independently tested. Foundry explicitly says its paid-audio
case-study film is not distributed in the MIT repository. No numerical art-quality
scores or guaranteed performance claims are assigned.

---

## Summary Decisions

- **Selected for Direct Modular Integration (MIT, Local-First, Cross-Platform):**
  1. `ZetaZeroHub/agentic-video-foundry` (`10226bd24005`, MIT) — Studio architecture & deterministic project auditor (`audit_studio_project.mjs` adapted without ElevenLabs/Volcengine APIs).
  2. `iamaanahmad/agents-video-editing-skills` (`46b6dc3e4f8a`, MIT) — `motion-design-craft` (`cut-on-action`, faster exits, anti-AI-slop rules) + Python QA verification concepts.
  3. `arlinamid/draw-better-svg` (`5e65ee36fb4a`, MIT) — 4-pass illustration workflow, light/shadow & character motion rules, SVG geometry/path audits (`audit_svg.py`, `path_audit.py`).
  4. `molauu/svg-character-animator` (`5ee1e7845cae`, MIT) — Organic `Idle×Morph` blend (`0.1` over `40%` sine), transform-vs-morph normalization, ground pivots, and unified face translation (`SvgCharacterRig.tsx`).
  5. `utillayer/youtube-agent-skill` (`e0ac1e7476e7`, MIT) — Zero-dependency Python `hookscore.py` and `scriptcheck.py` integrated into `scripts/studio_tools/` (adapted for Shorts spoken pacing).
  6. `MengTo/Skills` (`ff2e339f75fc`, MIT) — Selectively adapted SVG illustration style/value discipline (`illustration-grainy-gouache`, `illustration-outlined-cartoon`, `style.json` palette restraint) without dumping 293 unrelated skills.
- **Preserved existing infrastructure:** `remotion-dev/skills` (`95b307d6c8b2`, already in `.agents/skills/remotion-*`), `resemble-ai/chatterbox` (`ab55923c2775`, MIT ONNX `q8` already in `.venv-chatterbox`), isolated Qwen/standard Chatterbox experiments, Kokoro-82M (`Apache-2.0`), Whisper, ComfyUI `--lowvram`, HyperFrames, and FFmpeg.

---

## Complete 22-Repository Evaluation Matrix

| # | Repository (`Commit SHA`) | Capabilities & Reality Check (Code vs Docs) | Example/source assessment (unexecuted unless noted above) | License | Dependencies & Paid APIs | Local / Windows / 4GB GPU Fit | Decision | Integration Approach & Limitations |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `ZetaZeroHub/agentic-video-foundry` (`10226bd24005`) | 97 files: `SKILL.md`, style presets, `audit-video-project.mjs` (`node`), macOS Keychain sh script | Strong modular JSON/audit scripts & clean web showcase SVGs (`12` SVGs) | **MIT** | Node.js stdlib; audio scripts expect `ELEVENLABS` / `HEYGEN` / `VOLCENGINE` | Audit script is Windows-compatible; audio shell scripts & docs ref macOS + `curl \| bash` | **Adapt (Workflow + Auditor)** | Adapt `audit-video-project.mjs` + manifest/hash gates into `scripts/audit_studio_project.mjs` & `unknownenergy-studio`; discard cloud TTS wrappers |
| 2 | `Zulgo/video-generation-automation` (`e46e9d3cc4b6`) | 2032 files: 138 skills + Remotion/HyperFrames code (`d3-viz`, `mermaid`) | Broad template collection | **AGPL-3.0** | Node.js, Python, external AI gen skills (`bfl-api`, `azure-stt`) | Heavy overlap; copyleft obligations | **Reject** | Not selected: AGPL obligations plus substantial overlap; AGPL is not a prohibition on commercial use |
| 3 | `DojoCodingLabs/remotion-superpowers` (`b784e09ad1d3`) | 64 files: 15 Markdown skills + 5 bash helpers | Good MCP/Remotion flow templates | **MIT** | Hardwired to `ELEVENLABS_API_KEY` + `REPLICATE_API_TOKEN` | Bash scripts (`*.sh`); paid cloud media | **Adapt Concept Only** | Already superseded by local Remotion + Kokoro/Chatterbox; borrow only `calculateMetadata` duration-sync mindset |
| 4 | `ersinkoc/AI-Video-Factory` (`4460b0f5e23c`) | 684 files: Next.js web studio (`@ys/studio`), SQLite DB, worker queue | Complete full-stack app | **MIT** | Next 16, React 19, `ANTHROPIC`/`GEMINI`/`FAL_KEY`/`ELEVENLABS` | Heavy web app + requires paid APIs | **Reject** | Violates *"no separate dashboard/app"* & paid-API-free guardrails |
| 5 | `iamaanahmad/agents-video-editing-skills` (`46b6dc3e4f8a`) | 34 files: 16 `SKILL.md` skills (`motion-design-craft`, `ffmpeg-essentials`, `video-qa`, `audio-mixing`) + Python QA scripts | Crisp, practical anti-AI-slop rules & clean Python utilities | **MIT** | Python 3 + FFmpeg (optional ElevenLabs note) | Selected local Python/Node paths tested on Windows; full upstream stack untested | **Install / Integrate** | Port `motion-design-craft` into `.agents/skills/motion-design-craft/` & apply rules across all Remotion scenes |
| 6 | `MengTo/Skills` (`ff2e339f75fc`) | 2399 files: 293 skills (`15` SVG illustration styles w/ `style.json` + `lint.mjs`, 3D shaders, procedural film) | Rendered three selected SVG examples across MengTo/Draw Better SVG; consistent contours and shading | **MIT** | Vanilla Three.js / Node SVG lint; demo media uses Seedream externally | Huge repo (mostly iOS/web/game); graphics subsets work cleanly on CPU/low-VRAM | **Selective Adapt** | Cherry-pick SVG color/value/restraint recipes (`style.json`, grainy gouache/cartoon discipline) into `draw-better-svg` / `visual-director`; skip 275+ unrelated skills |
| 7 | `arlinamid/draw-better-svg` (`5e65ee36fb4a`) | 94 files: Deep `SKILL.md` + `form-and-light.md`, `motion.md`, `audit_svg.py`, `path_audit.py`, 17 SVGs | Excellent (`examples/bicycle-boy/boy-bike.svg` shows layered rigged joints & shading) | **MIT** | Python stdlib (`audit_svg.py`); optional Playwright workbench (`sharp`/`svg.js`) | Installed Python audits tested on Windows; optional web review tools not installed | **Install Modularly** | Install curated `draw-better-svg` skill + light/motion references + `audit_svg.py` / `path_audit.py` (skip Playwright `review_server` npm stack to stay lean) |
| 8 | `syi0808/svg-skills` (`61265b82d780`) | 66 files: 3 skills (`illustration-plan`, `vector-illustration`, `image-to-svg`) + 19 Python validators | Solid clean semantic `scene.json` planning spec | **MIT** | Python 3.10+; bundled raster/SVG helpers lack SVG blur filters | Windows-compatible Python | **Adapt Concept Only** | Clean planning schema concept; overlapped cleanly by `draw-better-svg` |
| 9 | `molauu/svg-character-animator` (`5ee1e7845cae`) | 35 files: Rigorous state-machine animation `SKILL.md` + React `MorphAnimator.jsx` + critter examples | Source implements bezier morphing, blinking, breathing and pivots; player not run | **MIT** | React + optional `flubber` (MIT) / GSAP (none mandatory for transform lerp) | Transform/idle ideas ported to frame-driven Remotion; original rAF morph player not installed | **Install & Code-Integrate** | Build `video-engine/src/components/SvgCharacterRig.tsx` implementing `Idle×Morph` damping (`0.1` / `40%`), bottom pivots & unified face offset + update `animation-2d` |
| 10 | `madhavsomani/animation-skills` (`d2b562dd4a0a`) | 687 files: 16 visual recipes (`canvas-explainer`, `glass-bubble-3d`) + Remotion/HyperFrames code | Strong infinite-canvas gliding & marker draw-on-word timing | **MIT** | Remotion / HyperFrames, `HEYGEN` / `ELEVENLABS`, `.sh` scripts, Ink Free font | Mixed (`*.sh` helpers + paid avatar/voice focus) | **Adapt Pattern Only** | Borrow *"draw live on the spoken word"* camera-glide concept into `visual-director` & Remotion scenes; skip `.sh` & avatar workflows |
| 11 | `akramania/buat-video-motion-grafik` (`7a533d41ec43`) | 298 files: HyperFrames runtime + 47 MB character ZIP recipes | Prebuilt character templates | **No LICENSE found** | `hyperframes`, `puppeteer-core`, mentions HeyGen/Runway/ElevenLabs | `/tmp/` hardcodes; Indonesian prompts; unlicensed | **Reject** | No open-source license (`NONE`) — unusable safely for commercial channel |
| 12 | `remotion-dev/skills` (`95b307d6c8b2`) | 264 files: Official 14 Remotion skills (`remotion-best-practices`, etc.) | Authoritative code examples | No root LICENSE found; existing Remotion terms retained | Remotion 4 workspace | Windows/Remotion 4 compatible | **Preserve Installed** | Already installed in `.agents/skills/remotion-*`; keep intact |
| 13 | `Develifture/reel-maker` (`56f6dc1e45c2`) | 12 files: Markdown workflow + `features.py` analysis (`199` studied Reels) | Clear empirical script checklist (no renderer) | **No LICENSE found** | Markdown + stdlib Python | Instructions only; unlicensed | **Reject Assets / Note Lessons** | Cannot copy markdown/assets (`NONE` license); keep channel's independent *"specific noun + visual Frame 0"* standard |
| 14 | `vyralcontent/content-skills` (`349e495d9702`) | 84 files (`0` code files): 7 Markdown hook/script/caption skills | Well-structured hook formulas | **MIT** | None (Markdown only; optional `RUNWAY` doc note) | Instructions only | **Consolidate** | Merge essential curiosity-hook / escalation clarity checklists into `scriptwriter` instead of adding 7 text skills |
| 15 | `utillayer/youtube-agent-skill` (`e0ac1e7476e7`) | 38 files: 12 skills + **10 tested zero-dep Python analyzers** (`hookscore.py`, `scriptcheck.py`, `deadair.py`) | Honest, self-aware Python scoring tools with unit tests | **MIT** | **Zero external packages** (Python stdlib only) | Selected stdlib scripts tested offline on Windows | **Install Tools Modularly** | Copy `hookscore.py` & `scriptcheck.py` (with MIT header preserved) into `scripts/studio_tools/` + link in `scriptwriter` |
| 16 | `sergebulaev/youtube-skills` (`ace74da11c41`) | 148 files: 22 skills + Python HTTP API clients (`pixfaro`, `publora`) | Solid publishing title/CTR briefs | **MIT** | `requests`, `python-dotenv`, paid Pixfaro/Publora schedulers | Third-party auto-posting conflicts with human approval gate | **Adapt Checklist Only** | Borrow CTR title/thumbnail diagnosis criteria into `publishing.md` template; reject auto-publish APIs |
| 17 | `meshcode-ai/skills-video` (`e6a7e82b11d4`) | 6 files (`0` code): 3 distilled Markdown notes (`hook`, `shorts`, `packaging`) | Concise checklists | **MIT** *(GitHub API shows `NOASSERTION`)* | None | Instructions only | **Skip (Redundant)** | Covered cleanly by our richer V4 rules + `youtube-agent-skill` |
| 18 | `captjt/skill-tts` (`51ff049aa1c8`) | 58 files: Unified CLI skill wrapping cloud TTS + optional `Kokoro-FastAPI` | Good per-scene manifest & incremental cache demo (`docs/demo`) | **MIT** | `OPENAI`, `ELEVENLABS`, `GEMINI`, `DEEPGRAM`, `CARTESIA`; macOS `afplay` refs | Cloud-first defaults + CoreAudio focus | **Adapt Pattern Only** | Apply scene-segment hash caching discipline inside `voice-production`; preserve Kokoro/Chatterbox local pipeline |
| 19 | `resemble-ai/chatterbox` (`ab55923c2775`) | 66 files: Official Chatterbox PyTorch TTS repo | Synthesis examples supplied; independent listening not performed | **MIT** | PyTorch + large model weights (CUDA recommended) | Heavy on CPU (`~6–10m/9s` ONNX q8 already tested) | **Preserve Existing Engines** | CPU/hybrid Turbo and isolated standard Chatterbox already exist; no duplicate install. Current upstream README declares the research retired, so retain pinned tested builds |
| 20 | `QwenLM/Qwen3-TTS` (`022e286b98fb`) | 37 files: Qwen3 TTS model package & examples | Example test scripts inspected; existing 0.6B worker measured | **Apache-2.0** | `torch`, `transformers`, custom audio tokenizer | Heavy GPU/VRAM footprint on 4 GB RTX 3050 alongside ComfyUI | **Preserve isolated experiment** | Already installed 0.6B in the earlier cinematic experiment; CPU and BF16 were measured. No new weights; no 1.7B. This preview uses Ryan provisionally, not instruction-based direction |
| 21 | `ohade/narrated-explainer` (`abf62d563127`) | 248 files: Offline HTML+SVG+Kokoro+Whisper pipeline + automated Playwright visual checks | Crisp `deadline-race` demo explainer | **MIT** | `kokoro-onnx`, `faster-whisper`, `av`, `playwright` | Already matched by our `.venv` Kokoro+Whisper stack | **Adapt Check Pattern** | Note single-file audio-synced visual check discipline; retain Remotion & HyperFrames as primary renderers |
| 22 | `ninjasweb/video-engine-skill` (`cf35b05a9ecf`) | 14 files (`0` code): Markdown-only instructions | Good principles (*"audio is the clock; look at the frames"*) | **MIT** | Mentions `ELEVENLABS` / Fish Audio + docs contain `rm -rf` | Instructions only | **Adapt Principles Only** | Redundant with our actual working pipeline + `agentic-video-foundry` principles |

---

## Security, licensing and compatibility boundaries

- Reviewed scripts include key-store access, paid-provider HTTP calls, bootstrap
  binary downloads, POSIX cleanup examples and automatic publishing clients.
  None were executed or copied into enabled provider paths. Public accessibility
  is not permission to copy unlicensed code; Reel Maker and Buat are not installed.
- Existing copied SVG audits and hook/script tools use Python stdlib. We inspected
  imports and command/file operations before exercising them locally. Foundry's
  auditor concepts are adapted to our layout, not its cloud credentials or macOS
  keychain wrappers. The optional Skill TTS launcher downloads a binary; not used.
- Repository licenses cover code, not necessarily example images, generated audio,
  voices, fonts or underlying models. No upstream example art/audio is shipped in
  the preview. The SVG examples are reference-review artifacts in ignored scratch.
- Selected dependencies remain existing Python, Node, Sharp, FFmpeg and Remotion.
  No new npm/Python packages, cloud accounts, model weights or dashboards added.
- Native Windows compatibility is established only for the specific installed
  commands exercised here. Other templates, Linux/macOS audio backends and large
  3D scenes were not run; static portability is not a runtime guarantee.
- Full 40-character pins in the earlier manifest had incorrect suffixes for five
  modules. They now match live commit API evidence. The selected source prefixes
  were correct. Incomplete Draw Better SVG references are restored at that revision.
- The current Chatterbox README declares retired research/no maintenance. This is
  recorded as an upstream maintenance limitation, not a reason to replace working
  local engines. Qwen 0.6B remains experimental and has no instruction control.

## Consolidation delivered

The existing `unknownenergy-studio` remains the coordinator for eleven capabilities:
studio direction; research/facts; storytelling; vector art; character movement;
video production; narration; editing/sound; QC; publishing; and studio management.
No new overlapping skill folders were added. Vyral hook-layer checks merge into
scriptwriter; MengTo contour/material consistency into visual-director; Skill TTS
provenance/cache lessons into voice-production. Full MIT notices are retained.
The upstream interactive review-server requirement is adapted to the user's
Remotion/PNG/MP4 approval workflow; no separate application is installed.

Audio is the timeline clock. Hook scores and timing recipes are suggestions,
not science evidence, measured retention, or rules overriding story clarity.
The auditor now rejects incorrect codec, dimensions, FPS and audio rate, and can
validate audio hashes. Passing it does not establish artistic quality or approval.

## Integration preview and limits

[Preview V2](../projects/006-studio-experiment-blink/renders/preview-skills-integration-v1.mp4)
is a separate 13.4s illustrated blink study. The earlier preview remains intact.
The old literal snapshot claim is replaced with blink-related response suppression
and a qualified contribution to continuity. Actual source evidence, an eight-question
brief, audio timing, measured QC and visual inspection are linked in
[the review package](../experiments/studio-integration-v2/REVIEW.md).
Ryan narration uses the existing Qwen BF16 worker after CPU RAM preflight refused
synthesis; no resource guard was relaxed. Mature/natural delivery remains a human
listening decision. No earlier Short was rerendered or approved by this test.

## Maintenance snapshots and update procedure

These are latest commit timestamps observed at review, not promises of active
support. Keep installed modules at the reviewed pins. To update: fetch candidate
source read-only, inspect license/source changes, update the modular adaptation,
then run skill discovery, CLI/negative-case checks, lint, render and visual/audio QC.
Do not auto-update from branch heads during production.

| Repository | Reviewed commit | Commit date (UTC) |
|---|---|---|
| [akramania/buat-video-motion-grafik](https://github.com/akramania/buat-video-motion-grafik/tree/7a533d41ec43e7f31740de6634b2be598e9d5b15) | `7a533d41ec43e7f31740de6634b2be598e9d5b15` | 2026-11-07T08:50:28Z |
| [arlinamid/draw-better-svg](https://github.com/arlinamid/draw-better-svg/tree/5e65ee36fb4ad431267defcac268b020d096d7f4) | `5e65ee36fb4ad431267defcac268b020d096d7f4` | 2026-10-09T17:10:44Z |
| [captjt/skill-tts](https://github.com/captjt/skill-tts/tree/51ff049aa1c8c811fec12b1ebf6230456aa60536) | `51ff049aa1c8c811fec12b1ebf6230456aa60536` | 2026-10-15T15:52:03Z |
| [Develifture/reel-maker](https://github.com/Develifture/reel-maker/tree/56f6dc1e45c2b3b2fcb46aca4836a0975cda32b1) | `56f6dc1e45c2b3b2fcb46aca4836a0975cda32b1` | 2026-10-05T21:31:29Z |
| [DojoCodingLabs/remotion-superpowers](https://github.com/DojoCodingLabs/remotion-superpowers/tree/b784e09ad1d3e54c21db39878cacc72881edde7b) | `b784e09ad1d3e54c21db39878cacc72881edde7b` | 2026-12-06T04:45:39Z |
| [ersinkoc/AI-Video-Factory](https://github.com/ersinkoc/AI-Video-Factory/tree/4460b0f5e23cccb80ee417e25519dbd92057a678) | `4460b0f5e23cccb80ee417e25519dbd92057a678` | 2026-11-29T11:38:39Z |
| [iamaanahmad/agents-video-editing-skills](https://github.com/iamaanahmad/agents-video-editing-skills/tree/46b6dc3e4f8a5e2104d18ac13190d0d8a2fea932) | `46b6dc3e4f8a5e2104d18ac13190d0d8a2fea932` | 2026-12-07T17:28:21Z |
| [madhavsomani/animation-skills](https://github.com/madhavsomani/animation-skills/tree/d2b562dd4a0aa1a8cf7d6a35b6719318cf372c51) | `d2b562dd4a0aa1a8cf7d6a35b6719318cf372c51` | 2026-10-25T20:40:23Z |
| [MengTo/Skills](https://github.com/MengTo/Skills/tree/ff2e339f75fcfcf4f331e0d87a674feebdf66c3b) | `ff2e339f75fcfcf4f331e0d87a674feebdf66c3b` | 2026-12-11T11:01:17Z |
| [meshcode-ai/skills-video](https://github.com/meshcode-ai/skills-video/tree/e6a7e82b11d40041ca7423ab1a346e416f08138a) | `e6a7e82b11d40041ca7423ab1a346e416f08138a` | 2026-09-13T06:54:25Z |
| [molauu/svg-character-animator](https://github.com/molauu/svg-character-animator/tree/5ee1e7845caefe2c9ab51c64a2aa6f386e72ef5b) | `5ee1e7845caefe2c9ab51c64a2aa6f386e72ef5b` | 2026-08-19T05:45:22Z |
| [ninjasweb/video-engine-skill](https://github.com/ninjasweb/video-engine-skill/tree/cf35b05a9ecf3e878eff30c9ffaa8a911248d7c5) | `cf35b05a9ecf3e878eff30c9ffaa8a911248d7c5` | 2026-10-27T21:32:12Z |
| [ohade/narrated-explainer](https://github.com/ohade/narrated-explainer/tree/abf62d56312777448222e945f25dee033861990e) | `abf62d56312777448222e945f25dee033861990e` | 2026-12-03T19:36:11Z |
| [QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS/tree/022e286b98fbec7e1e916cb940cdf532cd9f488e) | `022e286b98fbec7e1e916cb940cdf532cd9f488e` | 2026-03-17T06:38:41Z |
| [remotion-dev/skills](https://github.com/remotion-dev/skills/tree/95b307d6c8b2de01548b5c8f8a1e396c18c83bbd) | `95b307d6c8b2de01548b5c8f8a1e396c18c83bbd` | 2026-12-07T10:56:42Z |
| [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox/tree/ab55923c27757c90cfcc407baa57dc25a7d25217) | `ab55923c27757c90cfcc407baa57dc25a7d25217` | 2026-11-04T18:48:10Z |
| [sergebulaev/youtube-skills](https://github.com/sergebulaev/youtube-skills/tree/ace74da11c417d112fe787c68d7982f525cf048e) | `ace74da11c417d112fe787c68d7982f525cf048e` | 2026-12-04T10:18:30Z |
| [syi0808/svg-skills](https://github.com/syi0808/svg-skills/tree/61265b82d7800728a0c6521eb4cd89bc2b9451c2) | `61265b82d7800728a0c6521eb4cd89bc2b9451c2` | 2026-11-24T08:10:40Z |
| [utillayer/youtube-agent-skill](https://github.com/utillayer/youtube-agent-skill/tree/e0ac1e7476e71bed780a6e2ae19a929e40146c87) | `e0ac1e7476e71bed780a6e2ae19a929e40146c87` | 2026-10-29T04:02:51Z |
| [vyralcontent/content-skills](https://github.com/vyralcontent/content-skills/tree/349e495d97029a3e6303a7510e3f39c73f36d8fe) | `349e495d97029a3e6303a7510e3f39c73f36d8fe` | 2026-06-22T06:23:10Z |
| [ZetaZeroHub/agentic-video-foundry](https://github.com/ZetaZeroHub/agentic-video-foundry/tree/10226bd24005e4aabeb26caa3ab7c9f9db7abbed) | `10226bd24005e4aabeb26caa3ab7c9f9db7abbed` | 2026-08-26T06:00:46Z |
| [Zulgo/video-generation-automation](https://github.com/Zulgo/video-generation-automation/tree/e46e9d3cc4b67d5c12ef4bde5d4587d7b36b333c) | `e46e9d3cc4b67d5c12ef4bde5d4587d7b36b333c` | 2026-11-01T09:36:32Z |
