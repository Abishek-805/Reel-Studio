# Production Workflow — UnknownEnergy (`Viral Reel Studio`)

## Project Lifecycle Statuses
Every project tracks one of these exact statuses in `production/production-queue.json`:
1. `Idea` — Researched topic concept queued in `ideas.json`
2. `Research` — Gathering peer-reviewed / museum / university / government science citations
3. `Scripting` — Evaluating 5+ hooks, writing conversational spoken stories (`30–38s` sweet spot), building `narration-direction.json` (`~160–175 WPM` natural storyteller cadence)
4. `Animation` — Synthesizing approved `Chatterbox Michael` audio (`am_michael` fallback), verifying Whisper pronunciation & timestamps, generating ComfyUI layers (if needed), building Remotion scenes & SFX mix
5. `Rendering` — Generating opening preview and full `1080x1920` @ `30 FPS` MP4 (`--concurrency=2`)
6. `Quality review` — Running `npm run lint`, `ffprobe`, `volumedetect`, and inspecting extracted frames visually
7. `Awaiting approval` — Complete `review.mp4` + `quality-report.md` + complete `publishing.md` (title alternatives, recommended title, description, `#` hashtags, comma-separated YouTube tags, Instagram caption, suggested pinned comment, cover frame, sources) delivered to user
8. `Approved` — User approved; copied as versioned MP4 + publishing package into `exports/` (never overwrite prior approved files)
9. `Published` — User explicitly confirmed publication URL & date -> logged in `production/publishing-log.csv`
10. `Archived` — Completed experiment or superseded preview retained in `archive/`

## Operating Cadence & Guardrails
- **Batch Production:** Produce sequentially (2 Shorts per batch) to protect 4 GB VRAM & 16 GB RAM.
- **Maintenance:** Weekly workspace cleanup & weekly performance review (`performance-log.csv`), plus strategy review every 10 published Shorts.
- **Sequential project folders:** `projects/<NNN>-<slug>/` (with legacy `projects/crocodile-hidden-abilities/` preserved cleanly as ID `001` to keep verified links intact).
- **Truthfulness:** Mark `Published` only when the user supplies confirmed publication details; never publish automatically or invent URLs, dates, views, or analytics.
