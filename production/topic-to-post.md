# Topic to finished Short

Read [the permanent standard](../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the temporary Michael profile until a replacement is explicitly approved.

When asked to make a video about a topic, take responsibility for research, direction, production, revision and delivery. Default to English, UnknownEnergy, YouTube Shorts first with Reels and TikTok packaging. Choose routine creative details autonomously. Use [direction and timing examples](../references/short-form-direction.md) throughout and [production stages](production-workflow.md) for status changes. Project 003 remains unapproved and does not block other productions. Workflow maintenance and testing do not approve a film.

## Start from the topic

Search the queue for a matching idea or production. Resume existing work in a new version. For a new or queued idea run the following from the workspace root, substituting the topic and slug. Use the printed folder as $p. The agent performs these steps internally.

~~~powershell
$py = ".\.venv\Scripts\python.exe"
$tool = "scripts/studio_tools/short.py"
& $py $tool init "TOPIC" topic-slug
$p = "projects/NNN-topic-slug"
$a = "video-engine/public/topic-slug-v1"
~~~

Update queue and dates as stages advance. Verify the central claim, limitations and visual mechanism against credible sources. Complete the brief and hooks. Choose one question small enough to demonstrate. Start around 30–45 seconds and allow clarity to set length. Fill the entire scaffold, removing sample content. Use the same spoken words in script.txt and direction cues. Split at thought boundaries, normally under 22 words. Write exact emphasis words, performance changes, pause and on-screen action per cue. Review child, student and adult comprehension.

Before artwork, complete visual-bible.md and compare two scripts. Record evidence and limits for every claim ID. Choose practical examples that keep the science. Use 009 as a file contract example, never as a mandatory visual or story template.

## Lock the performance before the edit

~~~powershell
& $py $tool plan $p
& $py scripts/voice_pipeline.py chatterbox --ref-wav assets/voice-samples/chatterbox_michael_ref.wav --no-fallback --auto-wpm-min 0 --direction-json "$p/narration-direction.json" --name narration --out-dir $a --normalize --captions
& $py $tool plan $p --alignment "$a/narration.alignment.json" --out "$p/beats-v1.json"
~~~

Stop dependent commands on error and fix the cause. Review raw_words against the script, including substitutions, names and numbers even at high coverage. Distinguish ASR errors from missing audio. Listen and repair weak delivery per direction guide. Keep Michael unless explicitly changed. The generated beats provide measured phrase rate, gap and candidate accent frames. Inspect repeated accents manually. A gap includes both speech timing and inserted silence. Use the actual wave and picture to refine. Version all outputs on revision.

Use production/voice-profile.json. Verify the reference hash and q8 graph hashes before synthesis. The Turbo CLI supports text, gaps and reference conditioning. There is no per-line emotion parameter. For measured CUDA placement use the existing isolated cu12 Python with scripts/experimental_onnx.py --direction-json PATH --out-dir NEW_FOLDER --no-profile --cpu-sessions embed_tokens. Align take.wav with scripts/experimental_whisper.py. Keep every raw output local. Preserve pre-edit voice and use a fresh folder on revision. Keep a script.homophones.json only for documented, individually checked same-sound spellings. Do not waive omitted words. Match normalized digits and percentages. Resolve detected mismatches before captioning.

Using the main venv run scripts/studio_tools/performance.py AUDIO RAW_ALIGNMENT DIRECTION OUTPUT on the dry and encoded tracks after adding measured start_s and end_s to each cue. Use time-coded observations, the waveform and a local listener when available. Unknown subjective voice properties stay unverified. Limit corrections to two.

## Animate the explanation

Translate the beat map into storyboard scenes. Use consecutive startSec and exclusive endSec with no gaps. Include at least two ordered poses and an in-shot accentFrame per shot. For quiet shots identify the visual accent in accentWord. Record absolute frame keys, focal subject, staging, before and after, cause, reaction, easing, continuity, sound and science notes. Check every scene has a visible change the viewer can explain. Approve the opening and hardest key pose internally at phone size. Use rich cleared environments, rigged anatomy or mechanism-specific geometry. Do a stepped blocking pass before finishing. Check joints, silhouettes and screen direction. Use the poseTrack helper where appropriate. Preserve old compositions. Register the finished composition under video-engine/src/Root.tsx.

Fill manifest.json with the version, paths relative to root, script and dry WAV SHA256, voice_profile_id and contract.key(profile,direction). Include local evidence paths. Link source IDs, asset licenses and cues. Inspect opening, mechanism and payoff at full size before rendering. contract.py records stage outcomes and skips an intact matching render. On changed inputs choose a new filename. Run node scripts/studio_tools/audit_studio_project.mjs --project PROJECT --comp-dir COMPOSITION_DIR --video MP4 and decode the final file. Compare motion with prior productions. Apply the standard section H weighted review. Include time-coded reasons and withhold any total when scores are unknown.

Set $frames to the actual integer frame count including the final readable hold. Set $id to the registered composition. Select mood for the story. Use frame or time_s in sfx_cues.json with type and volume. Use --ambience water only for an appropriate environment. Allow space before a reveal. Inspect the first eight seconds and the hardest transition, fix internally and finish the whole story without pausing for a routine preview.

~~~powershell
& $py $tool board "$p/storyboard.json" $frames
& $py scripts/sound_design.py --narration "$a/narration.wav" --duration ($frames / 30) --mood curiosity --cues "$p/sfx_cues.json" --out "$a/master_audio.wav"
Push-Location video-engine
npm run lint
npx remotion compositions
Pop-Location
& $py scripts/studio_tools/contract.py $p --render
& $py $tool qc "$p/renders/review-v1.mp4" "$p/script.txt" ".cache/NNN-v1-qc"
~~~

Choose unused output names before rendering. QC uses the main venv with local Whisper CPU by default. Use --device cuda only when available and other GPU work has stopped. It writes stream data, detection log, one-second sheets including final frame, speech timings and report. Review black, still or silent intervals as possible intentional holds. Integrated target −16 ±1 LUFS, true peak ≤−1 dBTP. Adjust the mix when needed. Inspect full-resolution frames at each cut, contact and reveal in addition to the sheets. Play the complete render, including sound, if supported. Correct defects at source and re-run affected stages through final QC.

## Delivery decision

Record the 15 criteria with evidence, comprehension, listening, scientific accuracy, mobile legibility, rights and disclosure decisions. Repair applicable scores below 4/5. Mark unavailable checks pending. A technical pass alone never earns ready-to-post status. If any check is unresolved deliver a review copy with precise limitations. Otherwise deliver the finished MP4, timed subtitle file, selected cover PNG, platform copy, sources and short QC result. Extract the cover from the actual film with FFmpeg. Keep it legible in profile crops. Update queue to Awaiting approval after review. Only copy to exports after approval. Never auto-publish. Log only actual user-supplied performance.
