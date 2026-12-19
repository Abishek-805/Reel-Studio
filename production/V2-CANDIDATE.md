# UnknownEnergy Studio V2.0 · local candidate report

V1.0 remains the released template. The V1.1 portable checks still run. No publication, push or release tag. Use [the operator route](academy/V2.md) in Codex or Antigravity.

## Evidence

- [Orange V2](../projects/031-orange-balloon/v2/renders/) uses the owner's selected Take D and the same physical actors as Orange V1. Replay starts at frame 81. The second rupture is timed to the new performance, with a 78-frame ending beginning at 790. V1 is preserved. Studio entries OrangeD and OrangeFollowD are both 868 frames. [Listening decision](../projects/031-orange-balloon/v2/Director-review.md).
- Encoded YouTube −15.51 LUFS, −2.67 dBTP. Follow −15.30 LUFS, −3.37 dBTP. Both 1080×1920 H.264 at 30 fps with stereo 48 kHz AAC. Full local Whisper coverage, no missing runs. Inspected representative action frames, captions, endings and covers. Reviewed the common narration and the different platform endings. Studio technical JSON intentionally leaves human judgments pending. Owner video decision remains open.
- Actual blue pixels tested across frames 49–80 in the wide opening. No side warning at 18 px. This detects saturated fragments of at least three pixels per column within the chosen band. It cannot identify every object or infer a collision. Review the rendered sequence too.
- [Magnet proof](../projects/v2-qualification/proof.mp4) and [benchmark comparison](../projects/v2-qualification/compare.jpg) exercise an original visual mechanism, using a separate Codex agent. This six-second silent test does not verify a fresh Antigravity session. [Reusable kit](../video-engine/src/studio-kit/USE.md) includes tested camera, glass and seeded motion helpers. The helper tests are numerical. Orange uses its existing actors.
- npm run lint now passes. Corrected Mint's props, scoped Node globals to CommonJS projects, left vendor code intact and moved TS unused-local checks to ESLint for owned files. Strict type checking remains on. No shared template styling changed.
- Master Animated Shorts remains private and excluded from Git. [Pinned MIT source inventory](../references/upstream/SOURCES.json) includes complete upstream snapshots. Only the workspace hook adapter is installed for discovery. The social library is selectively referenced. No paid, hosted or autonomous publishing workflow was introduced.
- Queue and posting guide now identify the revised Raisins cut and abandoned Pineapple. No comparable analytics cohort exists yet. Enter only real owner-reported data.

## Verification from the studio root

~~~powershell
$py = '.venv/Scripts/python.exe'
$p = 'projects/031-orange-balloon/v2'
& $py -B scripts/studio_tools/check_template.py
& $py -B scripts/studio_tools/test_candidate.py
& $py -B scripts/studio_tools/director.py $p --full
& $py -B scripts/studio_tools/edge_check.py "$p/renders/YouTube.mp4" --frames 49 80 --band 300 1220 --color blue
& $py -B scripts/studio_tools/delivery.py $p "$p/verified-YouTube" "$p/verified-Follow"
Push-Location video-engine
npm run lint
npx remotion compositions src/index.ts
Pop-Location
~~~

## Recovery

Alongside Viral Reel Studio, UnknownEnergy-V2-recovery contains snapshot.py, restore.py and dated private snapshots. Run python -B ../UnknownEnergy-V2-recovery/snapshot.py with edits stopped. Restore using python -B ../UnknownEnergy-V2-recovery/restore.py SNAPSHOT_DIR NEW_UNUSED_PATH. Use only a snapshot with verified.json. Restore dependencies as described in docs/SETUP_AND_RECOVERY.md. The archive preserves the working tree, private external materials, local Aiden runtime and Git history. Exclusions include virtual environments, node_modules, build bundles, trash, symlinks and most caches. User-level caches are outside the workspace. The current backup is on the same drive. Checksums and selected extractions do not establish complete disaster recovery. Keep it private.
