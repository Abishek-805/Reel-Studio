# V1.1 candidate review

[Chilli proof](../../projects/019-chilli-illusion/proof/chilli.mp4) · [Pendulums](pendulums.mp4) · [Board](board.jpg) · [References](benchmarks.jpg) · [Rerenders](regression.jpg)

[Script](../../projects/019-chilli-illusion/script.txt) · [Claims](../../projects/019-chilli-illusion/claim-verification.md) · [A](../../projects/019-chilli-illusion/samples/A/dry.wav) · [B](../../projects/019-chilli-illusion/samples/B/dry.wav) · [C](../../projects/019-chilli-illusion/samples/C/dry.wav)

The owner requested approval before full production. These silent 540 × 960 studies run at 30 fps with placeholder timings. Final narration, covers, mix, exports and delivery QC remain pending. The combined 750-frame source is review.mp4. proof.mp4 and study.jpg are earlier drafts.

| Time | Evidence and comparison | Decision for next pass |
|---|---|---|
| 0–5 | Bread 017 frame 750 supplies the silhouette, window, oak and warm highlights. Ice overlaps the pepper. | Improve contact shadow and settle sooner. |
| 5–10 | Brain Freeze 016 frames 30 and 180 supply eye shading, lid tension and posture. Grip follows an arc but contact still reads stiffly. | Review the youthful character choice. Adjust elbow anchoring, jaw occlusion and bite silhouette before final animation. |
| 10–15 | Amber binding precedes positive ions moving through the gate. Compare Soda 014 frame 540 for particle separation. | Check the simplified four-lobe channel against C3. The image cannot establish molecular geometry. |
| 15–20 | Compare 016 frame 540. A trace travels from the mouth through a schematic relay toward the brain. | Confirm the simplified route and add a return to the character for the final answer after approval. |
| Separate 5 s | Equal starting angles, different lengths. Small-angle ideal motion without damping, rendered with the same stage and glass. | Demonstrates a second mechanism. Independent agent replication pending. |

## Evidence and limitations

Playlist titles match queue IDs 001, 002 and 010–017. The source index uses current local versions as proxies. Exact upload equivalence is unconfirmed. Keep other versions out of the reference set. Files use project-frame.jpg at 30 fps. Rows run 017 down to 010. Compare 010 at 180/540 for cutaway pressure, 011 at 360/900 for cells and eye, 012 at 180/540 for deformation, 013 at 30/360 for fruit and chemistry, 014 at 30/540 for motion, 015 at 30/360 for gloss and structure, 016 at 30/180 for acting and 017 at 30/360 for depth and gas. Three local MP4 excerpts cover seconds 6–9 of 012, 014 and 017.

Rerender comparison shows archived frames above current frames. Mean absolute RGB differences were 1.81–2.73 on a 255 scale, below a provisional investigation threshold of 12. The six samples show similar positions, colours and captions. Compression and resizing affect the measurement. Continuous motion, listening, and new full exports remain unverified. Aiden reference, weights, executable and DLL matched profile hashes. The template integrity check, 13 existing tests and five negative board cases passed.

## Decision audit

| Class | Responsibility |
|---|---|
| A deterministic | StudioMaster, KineticCaptions, engagement, export setup, local speech profile, thumbnail generator and hash cache |
| B reusable | Illustration.tsx adapts 016 and 017. filmMotion supplies eased progress, spring and arcs. Select environment, surface, interaction and cutaway by topic. |
| C structured | Hook alternatives, claims, direction, asset provenance, storyboard poses and ranges, cue IDs and thumbnail.json |
| D automated | Board and contract checks, speech comparison, technical QC, Aiden hashes and rerender comparison. The proof renderer still uses explicit TSX choreography. Validation cannot guarantee correspondence. |
| E creative | Explanatory analogy, unique silhouette, physical contact, scientific simplification, emotional timing and sound balance |
| F human | Voice performance, artwork and motion, finished cuts and release. No automatic upload. |

## Reproduce and recover

Run python production/portable/baseline.py at root. In video-engine run node regress.cjs and then run the following with a fresh filename.

~~~powershell
.\node_modules\.bin\remotion.cmd render src/Proof.tsx Proof ../production/portable/recheck.mp4 --scale=0.5 --concurrency=2 --overwrite=false
~~~

Back at root run python production/portable/check.py and python -m unittest discover -s scripts/studio_tools. The baseline utility requires Pillow and FFmpeg. Keep GPU jobs sequential. Local versions observed include Python 3.14.7, Node 24.19.0, FFmpeg 9.0.2 and project Remotion 4.0.549. Use Windows 11, 16 GB RAM and the existing 4 GB RTX 3050 profile. Use .venv for production and retain .venv-kokoro and .venv-chatterbox only for legacy work. No API key is required by these checks. Science research and first-time dependency retrieval need network access. Fresh offline speech synthesis has not been retested.

Save the entire working tree including hidden .git, .cache/qvoice, models, public media, music, effects, projects, exports, tools and lockfiles on a private external drive. Preserve pre-existing edits identified in .cache/pre-portable-status.txt. Pre-change queue and CSV copies are in .cache/prior-*. The branch alone cannot restore uncommitted files. backup.json inventories selected local files by size. Keep it with the copy. Restore to a separate folder, follow [setup](../../docs/SETUP_AND_RECOVERY.md), restore virtual environments or rebuild from pinned requirements, run npm ci in video-engine if needed, then run python production/portable/recovery.py --verify and the checks above. Verify source hashes with baseline.py. Size checks cannot detect equal-size corruption. Use git archive unknownenergy-studio-v1.0 -o original.zip to inspect tracked V1.0 without replacing work. No external backup or release has been made.

