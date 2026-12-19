# Topic to finished Short

For every new Short apply the [V2.0 production workflow](../production/academy/V2.md) with three hook alternatives, two drafts, explicit full-take listening selection and existing V1.0 locks. Never publish automatically.


Follow the [creative review standard](creative-review.md) throughout. After first-watch review, generate samples only. Pause for owner approval of samples and storyboard before full narration, major asset work or rendering. Review motion again before final renders.

[Six-stage production workflow](production-workflow.md#2-six-stages-for-everyday-science). Official voice: `projects/010-popcorn/qwen-audition/aiden.wav` at natural speed. Compare generated speech directly with this recording. Identity and expression require listening. The reference hash alone cannot approve a take.


Read [the permanent standard](../UNKNOWNENERGY-PRODUCTION-STANDARD.md) in full before production. Apply it to every topic and revision. Current user choice keeps all speech and review local. Treat performance as unverified without actual listening. Use the approved local Aiden profile. Complete the first-watch review before synthesis.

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

Update queue and dates as stages advance. Verify the central claim, limitations and visual mechanism against credible sources. Complete the brief and hooks. Choose one question small enough to demonstrate. Start around 26–30 seconds including the ending and allow clarity to set length. Fill the entire scaffold, removing sample content. Use the same spoken words in script.txt and direction cues. Split at thought boundaries, normally under 22 words. Write exact emphasis words, performance changes, pause and on-screen action per cue. Review child, student and adult comprehension.

Before artwork, complete visual-bible.md and compare two scripts. Record evidence and limits for every claim ID. Choose practical examples that keep the science. Use 009 as a file contract example, never as a mandatory visual or story template.

## Lock the performance before the edit

Simple narration. Detailed visuals. Meaningful science. The agent writes two drafts around one question for a first-time viewer. Prefer 26–30 seconds including the ending. Grade 4–6 is advisory. Connect one concrete idea at a time, explain useful terms immediately and end with the answer. Keep essential qualifications. Cut filler and optional numbers before changing runtime. Show the mechanism with articulated movement, detailed environments, cutaways and motivated comparisons.

Use approved local Aiden from production/voice-profile.json with topic-specific direction. Keep GPU tasks sequential. Never auto-adjust speech speed or switch narrators. Before synthesis complete first-watch.json as described in production/topic-to-post.md.

Save the winner in script.txt and the alternate plus decision in first-watch.json. Record script_hash using (Get-FileHash "$p/script.txt").Hash.ToLower(). Answer all seven checks from a newcomer’s perspective. Is the opening immediate? Is the subject clear? Does each sentence lead to the next? Are unfamiliar terms explained? Is there time to absorb each idea? Can someone follow without pausing? Does the ending answer the opening? Rewrite any failures before recording. Record evidence for each answer. The automated check only verifies documentation and freshness.

Use one natural acting instruction in narration-direction.json. Cue annotations guide the edit. Finish other GPU work before Aiden and wait for it to exit before Whisper or rendering.

~~~powershell
$env:HF_HUB_OFFLINE="1"
& $py $tool plan $p
& $py scripts/voice_pipeline.py aiden $p
if ($LASTEXITCODE) { throw "Aiden failed" }
& $py scripts/experimental_whisper.py --device cuda --audio "$p/audio/dry.wav" --script "$p/script.txt" --out "$p/audio/raw.json"
& $py $tool plan $p --alignment "$p/audio/raw.json" --out "$p/beats-v1.json"
~~~

Stop dependent commands on error and fix the cause. Review raw_words against the script, including substitutions, names and numbers even at high coverage. Distinguish ASR errors from missing audio. Listen and repair weak delivery per direction guide. Keep Aiden unless explicitly changed. The generated beats provide measured phrase rate, gap and candidate accent frames. Inspect repeated accents manually. A gap includes both speech timing and inserted silence. Use the actual wave and picture to refine. Version all outputs on revision.

Use production/voice-profile.json. Preserve dry.wav and audio/aiden.json. Repeat alignment and timing on any edited take and use that take for the mix. Keep every raw output local. Preserve pre-edit voice and use a fresh folder on revision. Keep a script.homophones.json only for documented, individually checked same-sound spellings. Do not waive omitted words. Match normalized digits and percentages. Resolve detected mismatches before captioning.

Using the main venv run scripts/studio_tools/performance.py AUDIO RAW_ALIGNMENT DIRECTION OUTPUT on the dry and encoded tracks after adding measured start_s and end_s to each cue. Use time-coded observations, the waveform and a local listener when available. Unknown subjective voice properties stay unverified. Limit corrections to two.

## Animate the explanation

Translate the beat map into storyboard scenes. Use consecutive startSec and exclusive endSec with no gaps. Include at least two ordered poses and an in-shot accentFrame per shot. For quiet shots identify the visual accent in accentWord. Record absolute frame keys, focal subject, staging, before and after, cause, reaction, easing, continuity, sound and science notes. Check every scene has a visible change the viewer can explain. Approve the opening and hardest key pose internally at phone size. Use rich cleared environments, rigged anatomy or mechanism-specific geometry. Do a stepped blocking pass before finishing. Check joints, silhouettes and screen direction. Use the poseTrack helper where appropriate. Preserve old compositions. Register the finished composition under video-engine/src/Root.tsx. Import vertical and StudioMaster from components/StudioMaster.tsx. Follow the [shared template contract](release-baseline.md#approved-shared-template). Render the 2.6-second closing card only after the final line. Keep clean masters free of engagement audio.

Fill manifest.json with the version, paths relative to root, script and dry WAV SHA256, voice_profile_id and contract.key(profile,direction). Include local evidence paths. Link source IDs, asset licenses and cues. Inspect opening, mechanism and payoff at full size before rendering. contract.py records stage outcomes and skips an intact matching render. On changed inputs choose a new filename. Run node scripts/studio_tools/audit_studio_project.mjs --project PROJECT --comp-dir COMPOSITION_DIR --video MP4 and decode the final file. Compare motion with prior productions. Apply the standard section H weighted review. Include time-coded reasons and withhold any total when scores are unknown.

Complete thumbnail.json per the [mandatory artwork contract](../STUDIO-PRODUCTION-CONTRACT.md#mandatory-thumbnail-and-cover-delivery) before rendering. The contract renderer creates the images alongside the video and updates the publishing file. If only the artwork needs changes, edit thumbnail.json and rerun the same render command.

Set $frames to the actual integer frame count including 78 frames after the last word for the invitation. See [studio contract](../STUDIO-PRODUCTION-CONTRACT.md). Use the default StudioMaster without liftAt. Set $id to the registered composition. Select mood for the story. Use frame or time_s in sfx_cues.json with type and volume. Use --ambience water only for an appropriate environment. Allow space before a reveal. Inspect the first eight seconds and the hardest transition, fix internally and finish the whole story without pausing for a routine preview.

~~~powershell
& $py scripts/studio_tools/check_template.py
if ($LASTEXITCODE) { throw "Shared files changed" }
& $py $tool board "$p/storyboard.json" $frames
& $py scripts/sound_design.py --narration "$p/audio/dry.wav" --duration ($frames / 30) --mood curiosity --cues "$p/sfx_cues.json" --out "$a/base.wav"
& $py scripts/studio_tools/engagement.py "$a/base.wav" "$a/master_audio.wav" $frames
& $py scripts/studio_tools/engagement.py "$a/base.wav" "$a/follow.wav" $frames --follow
Push-Location video-engine
npm run lint
npx remotion compositions
Pop-Location
& $py scripts/studio_tools/contract.py $p --render
$story = Get-Content -Raw "$p/script.txt"
$line = Get-Content -Raw "assets/audio/studio/subscribe/script.txt"
Set-Content "$p/youtube-transcript.txt" ($story.Trim() + " " + $line.Trim()) -Encoding utf8
& $py $tool qc "$p/renders/review-v1.mp4" "$p/youtube-transcript.txt" ".cache/NNN-v1-qc"
~~~

Choose unused output names before rendering. QC uses the main venv with local Whisper CPU by default. Use --device cuda only when available and other GPU work has stopped. It writes stream data, detection log, one-second sheets including final frame, speech timings and report. Review black, still or silent intervals as possible intentional holds. Integrated target −16 ±1 LUFS, true peak ≤−1 dBTP. Adjust the mix when needed. Inspect full-resolution frames at each cut, contact and reveal in addition to the sheets. Play the complete render, including sound, if supported. Correct defects at source and re-run affected stages through final QC.

## Delivery decision

Record the 15 criteria with evidence, comprehension, listening, scientific accuracy, mobile legibility, rights and disclosure decisions. Repair applicable scores below 4/5. Mark unavailable checks pending. A technical pass alone never earns ready-to-post status. If any check is unresolved deliver a review copy with precise limitations. Otherwise deliver the finished MP4, timed subtitle file, selected cover PNG, platform copy, sources and short QC result. Review the generated thumbnail-youtube.png and cover-vertical.png plus selected variants at small size and in centred square, 4:5 and 3:4 crops. Check for one curiosity cue, a clear silhouette, tight subject-to-title spacing, no dead top band, balanced margins, high contrast and subtle branding. Confirm the portrait uses its own focal frame and scale. Verify the selected hook, alternate text options, composition rationale and crop/readability note in publishing.md. Include these files with the final MP4, SRT and publishing metadata. Update queue to Awaiting approval after review. Only copy to exports after approval. Never auto-publish. Log only actual user-supplied performance.

## Daily creative inputs and series handoff
Optional fields are series name, episode, next confirmed topic, teaser narration, teaser visual direction, reason to subscribe and related-video suggestion. Resolve them against production-queue.json. Keep seriesEpisode distinct from studio numbering. Confirm publication status before revising. Preserve published cuts and apply changes forward. Never auto-publish.

Follow the contract's connected series rule. Verify final word times, teaser grouping, visual transition, speaker continuity and the separate 78-frame ending in both cuts. Plan original art for reuse. Give the owner a playlist, one meaningful pinned question and a related-video suggestion. Once the next episode is public, the owner can set it as the preceding Short's related video where available.

For the first food week retain licensed studio music without trending tracks. Use #shorts #sciencefacts #interestingfacts #didyouknow #UnknownEnergy #foodscience and relevant topic tags. Omit #Kids and #KidsVideo. When suitable include “Subscribe to UnknownEnergy for fascinating everyday science, surprising food facts and satisfying animated explanations.”

Record owner-supplied publication timestamp with zone, URL, version and teaser use in publishing-log.csv. Add one performance-log.csv row per platform and elapsed interval, e.g. 24 hours and 7 days. Join on project, platform and version. Copy the formula from column Q, adjusting row references. Leave missing values blank. Compare like intervals across several episodes. The early popcorn 48.8% stayed-to-watch observation has no known interval and is not a benchmark. Avoid causal conclusions about music, hashtags or teasers.
