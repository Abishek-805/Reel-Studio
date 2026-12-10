# Production Workflow — Viral Reel Studio

## Project Lifecycle Statuses
Every project tracks one of these exact statuses in `production/production-queue.json`:
1. `Idea` — Researched topic concept queued in `ideas.json`
2. `Research` — Gathering peer-reviewed / museum / university / government science citations
3. `Scripting` — Evaluating hooks, writing conversational narration, building `narration-direction.json`
4. `Animation` — Synthesizing `am_fenrir` audio, measuring Whisper timestamps, generating ComfyUI layers (if needed), building Remotion scenes & SFX mix
5. `Rendering` — Generating full `1080x1920` @ `30 FPS` MP4 (`--concurrency=2`)
6. `Quality review` — Running `npm run lint`, `ffprobe`, `volumedetect`, and inspecting extracted frames visually
7. `Awaiting approval` — Complete `review.mp4` + `quality-report.md` + `publishing.md` delivered to user
8. `Approved` — User approved; copied as versioned MP4 into `exports/` (never overwrite prior approved files)
9. `Published` — User supplied platform URL & date -> logged in `production/publishing-log.csv`
10. `Archived` — Completed experiment or superseded draft retained in `archive/`

## Versioning & Guardrails
- Sequential project folders: `projects/<NNN>-<slug>/` (with legacy `projects/crocodile-hidden-abilities/` preserved cleanly as ID `001` to keep verified links intact).
- Never publish automatically. Never invent metrics in `performance-log.csv`.
- Use real retention/view data when supplied to refine hooks and pacing in `narration-direction`.
