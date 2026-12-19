# UnknownEnergy V1.1 acceptance review

The candidate remains on codex/portable-studio-v1.1. V1.0 is the released version. Owner art and listening decisions, an independent trial, final chilli cuts and off-device recovery remain open. No publishing, release commit, push or tag.

## Watch first

Open chilli.mp4 in the review ZIP or [the revised proof](../../../projects/019-chilli-illusion/proof/acceptance/chilli.mp4). [Board](board.jpg) · [Component catalogue](catalogue.jpg) · [Benchmarks](../benchmarks.jpg) · [Regression](../regression.jpg) · [Pendulums](../pendulums.mp4). The old chilli.mp4 in the parent proof directory is superseded. The 25 s, 540 × 960 proof is silent. Its timings are provisional. The pendulum clip was made by Codex and cannot count as an independent trial.

| Range | Reusable evidence | Artistic limits |
|---|---|---|
| 0–5 s | Kitchen and Pepper reuse Bread 017's window, wood, silhouette and reflected light. The pepper drops onto ice and settles over a contact shadow. | Ice facets and shadow are composed for this angle. Contact and the long hold need owner judgment. |
| 5–10 s | Actor adapts 016. A common hand transform carries the prop through an arc. The forearm connects to a body-relative elbow. Teeth overlap the tip before the clipped edge pulls back. Compare the original spoon interaction. | Adult face and costume stay consistent. Frontal stylization, grip and bite mask still need review. New angles require drawing. |
| 10–15 s | Channel shows a side ligand, pore opening and positive ions entering. Compare 010 cutaway framing and 014 particle contrast. | Schematic shapes, colours and speed. The 7LPE experiment also used heat. The drawing omits detailed protein conformation. |
| 15–20 s | Signal adapts 016's head cutaway. The mouth cue travels through a relay to the brain. | The trace compresses several relays and has no anatomical scale. |
| 20–25 s | The same actor recovers with the bitten pepper in hand. Gentle pushes and hard cuts use frame time. | The temporary payoff line is proof copy. Final films use StudioMaster. |
| Bread exercise | Original 017 bowl, gas pockets, glass and internal zoom retimed to fresh speech. | The bread surface, Soda liquid and Gum deformation remain project-specific. Reference rows in catalogue.jpg show comparison material. Only the upper two rows show new kit output. |

Science checked against [the orotrigeminal system](https://pmc.ncbi.nlm.nih.gov/articles/PMC10983119/) and [open TRPV1 with capsaicin](https://www.rcsb.org/structure/7LPE). Capsaicin activates heat-sensitive sensory channels, cation entry excites the nerve and oral signals travel through trigeminal pathways. The drawing shows a sensory warning without literal tissue heating.

## Checks and reproducibility

[Commands and timings](commands.log) give elapsed seconds, exit code and command. Run fixture.py, exercise.py and runproof.py from this directory by path with the workspace root as working directory in a fresh copy. Node rendering runs inside video-engine. The first root-level render stalled and was stopped. The retry used the installed browser from video-engine. Hugging Face and Transformers offline modes were enabled. No paid service was used. Network isolation was not enforced. The two-clause Bread excerpt tests operation only. It uses the existing 017 artwork, an isolated new Aiden take and measured Whisper timing. The YouTube ending reuses the locked recording. SRT closing text spans the engagement window.

| Output | Measurements |
|---|---|
| Aiden | 8.48 s, 24 kHz, seed 1895. CPU alignment covered 20/20 words. |
| YouTube.mp4 | 339 frames, 1080 × 1920, −15.46 LUFS, −2.76 dBTP |
| Follow.mp4 | 339 frames, 1080 × 1920, −14.90 LUFS, −3.48 dBTP |

Both passed codec, sync, speech and signal checks. Listen before judging expression. Inspect covers.jpg for the thumbnail and vertical crops. The vertical subject fills the crop tightly. The four output dimensions passed. The shared template check, 13 unit tests and valid plus five invalid boards passed. Six existing rerender comparisons remain within 1.81–2.73 mean RGB levels. Rerunning check.py compared the saved renders. The protected template remains unchanged.

[bang-motion](https://github.com/bangtutorial/bang-motion) emphasizes scene motion beyond slide changes. [rea-video](https://github.com/JuneYaooo/rea-video) uses shot-level breakdowns. Applied those ideas through pose evidence and global-motion compensation while retaining filmMotion and Illustration. No third-party engine or skill installation. See frames/motion.json. Every fifth frame is sampled at 180 × 320. A mean grayscale change under 0.8 flags stillness. A median residual ratio under 0.32 after affine compensation suggests camera motion dominates. Synthetic static and translated textures yielded zero change and near-zero compensated residual respectively. No pilot flags. A moving foreground can bias this estimate. Review actual images against every named event. The check cannot authenticate an owner or assess performance.

## Recovery and handoff

The ten approved uploads have local proxies in provenance.json. Original upload file identity remains unconfirmed. critical.json contains local SHA-256 records. The older backup.json predates these additions. Only one physical disk was visible. For external recovery, close writers and copy the entire root to a new empty directory on a different physical disk, including hidden .git, untracked candidate files, models, .cache/qvoice, approved exports, public media, environments, tools, documentation, lockfiles, benchmarks and audio. Keep the copy private. Use robocopy with /E /COPY:DAT /DCOPY:DAT /XJ /R:2 /W:2 and no purge or mirror. Check skipped junction targets separately and investigate exit codes 8 or higher. From the copy run git fsck --full, git status --short, python production/portable/acceptance/protect.py --verify and python scripts/studio_tools/check_template.py. Compare working changes with the source. Recreate virtual environments if paths change. See docs/SETUP_AND_RECOVERY.md. No external backup has been performed.

Use the short trial prompt in START-HERE.md from a fresh Antigravity chat. Record tool availability, model, topic originality, commands, errors, proof paths, benchmark comparison and owner decision in the new trial folder. Leave the release on hold. Proposed changes are the shared kit, evidence validation, handoff and regression utilities. Exclude local weights, temporary fixture sources, generated renders and unrelated owner edits from a release commit.
