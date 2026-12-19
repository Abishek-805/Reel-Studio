# 10–15 · Run a complete Short

Use Windows PowerShell at the root. The following is a worked route through existing tools. [topic-to-post](../topic-to-post.md) owns the full commands, [START-HERE](../../START-HERE.md) owns the portable handoff. Replace example paths. Stop on command failure. Run one GPU task at a time.

## 10 · Intake and setup

~~~powershell
$py = ".\.venv\Scripts\python.exe"
$tool = "scripts/studio_tools/short.py"
& $py scripts/studio_tools/check_template.py
if ($LASTEXITCODE) { throw "Inspect template changes" }
& $py $tool --help
~~~

Search production/production-queue.json for title and slug. For an existing project set $p to the folder and run `& $py $tool resume $p`. For a new daily project run `& $py $tool init "TOPIC" unique-slug` once, then use the printed path for $p. Init writes the queue. In a no-shared-edits examination copy templates/short-project-template to an unused folder instead and keep status local.

Set $slug to the chosen versioned media name and $a to video-engine/public/$slug. Keep a separate video-engine/src/projects project folder. Use versioned destinations. Never change an approved composition, original MP4, tag, profile, shared engine or dependency to get a new topic working.

## 11 · Performance lab

Use [voice profile](../voice-profile.json), [reference](../../projects/010-popcorn/qwen-audition/aiden.wav) and [working direction](../../projects/017-bread-rising/narration-direction.json). The Qwen3 CustomVoice runtime uses Aiden, English, seed 1895, tempo 1 and 24 kHz output. The reference is for listening. Do not feed it into a cloning tool. The runtime receives one instruction and a connected text. Cue emotions and pauses guide editing. They are not per-word engine controls.

Use exactly voice, instruction and cues at top level. Every cue needs text verbatim from script.txt, beat, emotion, purpose, rhythm, visual_sync, emphasize words occurring in the text and pause_after in seconds. Use 1–22 words per thought. No bracketed acting directions in speech. Try “Tell one curious friend. Lift gently on the question, stay clear through the explanation, let the surprising result land, then soften the last line.” Specify the actual contrast word and pronunciation risk for the episode.

For a sample make an unused subfolder under $p/samples. Give it a short script containing the hook and a difficult phrase, matching direction and its own first-watch.json. Compare a distinct alternative. Answer opening, subject, flow, terms, time, continuity and answer honestly. Hash the exact saved bytes with Get-FileHash SHA256 and store lowercase script_hash. Review the full project independently too. Run the next block with $take set to the sample folder. Use $p only after the applicable approval.

~~~powershell
$env:HF_HUB_OFFLINE="1"
& $py $tool plan $take
if ($LASTEXITCODE) { throw "Fix cue text" }
& $py scripts/voice_pipeline.py aiden $take
~~~

Listen to the original reference and candidate at matched playback level. Check speaker identity, stress on the operative word, swallowed syllables, terminal pitch, breath gaps, harshness, noise and drift at the end. If dragging, remove redundant words. If robotic, join disconnected clauses or rewrite a difficult phrase, regenerate in a fresh sample version and compare. If the mix dips, compare native.wav, dry.wav and the mixed track in order. Correct the first stage where it appears. Never compensate by replacing the speaker or adjusting playback speed. If listening is unavailable, deliver audio and mark performance unverified.

## 12 · Motion proof

Use [CRAFT](CRAFT.md) and create a project-local proof/storyboard.json. The [example](../portable/acceptance/storyboard.json) is a schema reference only. Keep the same field names. Declare the exported component as projects/NNN-slug/Subject.tsx#Subject relative to video-engine/src. Use a genuine export function or export const. Select benchmark as a three-character string 010–017. Validate claim IDs against the project's claim-verification.md. Keys are ordered integer output frames. End is exclusive. Final scene end must equal composition length. Set shot_size to wide, medium, close, macro or cutaway. Do not use the example's science or times by default.

For an authorized six-second proof with a registered Study entry in its own file, set $sourceName to that source directory name. Use system Python for motion evidence because it has OpenCV. Use the production virtual environment for voice. Run the renderer from video-engine.

~~~powershell
$proof = Join-Path $p "proof"
& $py $tool proof $p "$proof/storyboard.json" 180
if ($LASTEXITCODE) { throw "Fix proof plan" }
$dest = [IO.Path]::GetFullPath((Join-Path (Get-Location) "$proof/proof.mp4"))
if (Test-Path -LiteralPath $dest) { throw "Version the proof" }
Push-Location video-engine
try {
  & .\node_modules\.bin\remotion.cmd render "src/projects/$sourceName/Proof.tsx" Study $dest --concurrency=2 --scale=0.5 --overwrite=false
  if ($LASTEXITCODE) { throw "Render failed" }
} finally { Pop-Location }
python scripts/studio_tools/motion_evidence.py "$proof/storyboard.json" $dest "$proof/frames"
ffprobe -v error -show_entries stream=width,height,r_frame_rate,nb_frames $dest
~~~

Open the actual beginning, middle, end and contact images. Inspect action with and without the camera. The detector estimates a global transform and checks how much change survives compensation. Textureless scenes, rain and dominant foreground motion can fool it. Document observed states, times and flags. If a zoom conceals static content, lock the camera and animate the mechanism first.

**Approval record.** Store owner-review.json in the project only from a real decision. See START-HERE and [portable gate](../../scripts/studio_tools/portable.py). Include motionFindings and the exact relative sample and proof paths. Keep frames/motion.json and storyboard.json beside the proof. Copy no approval booleans between projects. The owner gate also checks the final board hash, so reconcile the aligned board and document changes before preflight.

## 13 · Alignment, editing and motion graphics

After owner approval synthesize one full take. Run experimental_whisper.py and short.py plan --alignment as in topic-to-post. Inspect raw words for missing explanations, repeats and proper names. Resolve discrepancies against the actual audio. Preserve the original raw file. Set each accent to round(word onset in seconds × 30). Begin anticipation before it. Let the decisive change occur on it. Allow the viewer to see the effect. Do not use estimated sentence length to time the final film.

Copy the Bread interpolation pattern for retiming. Set alignedFrames equal to the actual startFrame and endFrame pair. Preserve proof fields and add production fields subject, asset_ids, sfx_ids, caption_zone and narration_word_range. Use half-open word indices from the normalized token list. Match claim IDs with manifest.source_ids. Point each asset to a licensed file and register cue IDs. Reserve the last 78 frames for engagement after the story. Verify no word is lost to the ending. Use the same story timing for both versions.

Use [StudioMaster](../../video-engine/src/components/StudioMaster.tsx) with default caption timing, the measured words and platform-specific mix. For the Follow variant use platform instagram as in [Bread](../../video-engine/src/projects/017-bread-rising/Film.tsx). Always pass paths relative to public. No extra logo, subtitle layer or custom CTA. Follow the actual [word schema](../../video-engine/src/projects/017-bread-rising/words.json). Write an SRT from the same measured phrase boundaries. Include the actual spoken subscribe line only in the YouTube subtitles. Check the first and last words, punctuation, accents, overlap, reading speed and end time. Keep scientific labels anchored to objects, clear of UI and captions. Use Reveal when a mask reveals a hidden layer, a match cut when the same silhouette bridges scales, and a direct cut when a new angle answers the question.

## 14 · Sound direction and mastering

Listen to the approved examples through the linked MP4s. Compare dry speech first, then the full mix. Choose curiosity for a question, playful for a light physical surprise, wonder for discovery, mystery for concealed causes or dramatic for genuine tension. Confirm the actual track and rights in the local sound library. Pin the first strong sound to an observable event. From 015, a snap at frame 24 corresponds to 0.80 s. From 014, a pop and ping at 13 and 25 separate release from response. From 017, the whoosh at 88 precedes the cutaway, while frame 573 is inside the tear. These are historical authored cues. Listen before reusing any level.

Write id, frame or time_s, type and volume in sfx_cues.json. Keep movement leads short. Let impacts peak at contact. Remove effects that distract from unfamiliar terms. If a reveal needs more contrast, reduce the bed before it. Do not stack sound on every caption or duplicate engagement sounds. Follow topic-to-post for sound_design.py and engagement.py. Base duration is $frames / 30. YouTube receives master_audio.wav and Follow receives follow.wav. Check the cue tail, silence, abrupt music cuts and phone intelligibility. The eight local mixes measure −15.71 to −15.36 LUFS. Use the contract window of −17 to −15 LUFS as the production target and true peak at or below −1 dBTP. Never push louder merely because an outside clip does.

## 15 · Render, inspect, deliver and resume

Use the existing registered film and follow composition IDs. For each version preserve the corresponding manifest and preflight inputs, use a fresh output path and select the matching mix. contract.py --render renders the manifest's **one** composition. It does not automatically produce a second movie. Run the same workflow for the other composition with its own recorded inputs and output directory so thumbnails and reports cannot overwrite each other. Use the recorded script, cue file, voice receipt and approved hashes. Never bypass preflight by disabling portable mode.

Run short.py qc for both with distinct new output directories and the correct transcripts. Inspect codec, dimensions, frame rate, final duration, 48 kHz stereo AAC, black and frozen spans, levels, word coverage and chapter transitions. A silent review is an incomplete listening review. Inspect both masters including audio on their own merits. For a known working technical example, compare [local test evidence](../portable/acceptance/REVIEW.md). That abbreviated test is not an episode template.

Prepare thumbnail.json before final render. Use 2–4 words where possible, at most five. The landscape is 1280 × 720 with text left, one subject right and a subtle logo. Portrait is 1080 × 1920 with its own focus, large hero above the title and a visible mechanism hint. Check square, 4:5 and 3:4 centre crops. Choose an alternate only when useful. Record hook rationale, source frame and crop findings in publishing.md.

Deliver YouTube.mp4, Follow.mp4, corresponding SRTs, thumbnail-youtube.png, cover-vertical.png, any requested variants, publishing.md, research, claims and review evidence. Include title, description, relevant tags, sources, pinned question and confirmed related episode. Use the 15 criteria and comprehension checks in the permanent standard. Preserve pending items. Update queue only on evidence. Never publish. Resume by reading the queue, manifest, owner record and latest quality report. Restore from the existing recovery guide if dependencies are missing. A local inventory alone cannot restore an SSD.

