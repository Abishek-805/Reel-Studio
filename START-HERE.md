# UnknownEnergy Studio · V2.0 production workflow

Prefer 26–30 seconds total per platform, including the locked 78-frame ending (2.6 seconds at 30 fps). Plan 23.4–27.4 seconds before the ending. Explain the cause, show its effect and finish with a plain-language answer to the hook. Let the answer land before the CTA. Keep natural Aiden speed. Never pad a complete explanation or cut the reason to hit a time. Verify both final MP4 durations with ffprobe.


Spoon 032 V2 is approved and unpublished. Preserve it unchanged. Its shorter runtime is a historical exception.

For scripts and voice use [.agents/skills/spoken-short/SKILL.md](.agents/skills/spoken-short/SKILL.md). For an audio-only test use the private audition route there, with no queue, approval, video or publishing changes. Production retains the V2 listening gates.


V2.0 is the active workflow for all agents. V1.0 remains the locked template. The owner approves the ten YouTube uploads in [Interesting Facts](https://youtube.com/playlist?list=PLd4bhLd6inVY). The queue records their URLs. Only the posted cuts carry that approval. Other platforms retain separate decisions. Keep 018 archived. 019 is a historical example. For new work use the [V2.0 production workflow](production/academy/V2.md). Choose the actual folder and version from production/production-queue.json. Orange 031 v2 is the completed Take D example.

## Start or resume

Read AGENTS.md, STUDIO-PRODUCTION-CONTRACT.md and UNKNOWNENERGY-PRODUCTION-STANDARD.md. Use PowerShell at the repository root. Run the first two commands on every handoff.

~~~powershell
python scripts/studio_tools/check_template.py
python scripts/studio_tools/short.py resume projects/031-orange-balloon/v2 # example only, substitute the current project
~~~

Use [topic-to-post](production/topic-to-post.md) for exact environment, init, plan, Aiden, alignment, sound, engagement, render and QC commands. Use short.py init only for a new topic. Resume reports evidence locations and recorded stages. Check contents, hashes and queue before reusing work. The contract caches successful stages. Use a fresh version for changed outputs. Never publish automatically.

1. Save the question, credible sources and claim table. Compare three hook alternatives and two drafts, then finish script.txt and first-watch.json. Fill explanation.cause and explanation.takeaway in director.json per the [V2.0 completion check](production/academy/V2.md) before synthesis. Verify every claim independently. The validator only checks recorded verdicts.
2. Select references from [the sheet](production/portable/benchmarks.jpg) using [source records](production/portable/sources.json). Review the relevant film in motion. Use the vector kit in video-engine/src/components/Illustration.tsx and filmMotion.ts. Mount Stage once per SVG. Kitchen takes a frame, Actor takes a frame and a prop callback receiving bite progress, Pepper takes cut progress. Channel and Signal are schematic. Pendulums uses equal initial angles and different lengths. Use local components for new mechanisms.
3. Write project narration direction using the locked profile. Keep Aiden at natural tempo, seed 1895. Direct emphasis through phrasing, punctuation and supported instructions. Listen against the popcorn reference. Mark performance pending until heard. Preserve raw takes.
4. Copy the structure of [the proof board](projects/019-chilli-illusion/proof/storyboard.json) into a project proof. Each shot needs a time range, at least two ordered poses, scene ID, benchmark, verified claim and exported component relative to video-engine/src with #ExportName. Use wide, medium, close, macro or cutaway. Use explicit none for absent labels. Run the following before proof rendering.

~~~powershell
python scripts/studio_tools/short.py proof projects/019-chilli-illusion projects/019-chilli-illusion/proof/storyboard.json 600
~~~

5. Present stills, proof and samples together. Stop for owner choice. Record the actual decision in owner-review.json. Before full narration obtain sample and visual approval. Align the selected take and set alignedFrames to [startFrame,endFrame] in each production storyboard.json scene. Retain all original board fields including word ranges, asset IDs, cue IDs, caption zone and shot data. Recheck claims and movement against alignment.
6. For portable manifests the contract checks owner-review.json before rendering. Supply ownerApproved, scienceReviewed and listened booleans, decision text, sample and proof relative file paths, and comparison notes under shape, material, lighting, composition, science, character, motion and consistency. Map each relative filename to its SHA256 under sha256 for those two files plus script.txt, storyboard.json, claim-verification.md and narration-direction.json. Keep the exact reviewed proof in the project. Reconfirm changes affecting the approved content.
7. Use StudioMaster and both audio endings. Run contract.py preflight and render per topic-to-post. Inspect both cuts, subtitles, loudness, true peak, word timing, thumbnail sizes and crops. Require QC reports and complete publishing notes. Failed science or technical checks block readiness. Missing creative or listening evidence keeps review open. Only an explicit owner decision approves a cut.

## Clean agent trial

Open a fresh Antigravity chat in the root without previous context. Give it this prompt.

> Read AGENTS.md and START-HERE.md. Choose a new everyday physical mechanism that has no existing implementation. Research it, write an original script and render a six-second proof with the V1.1 vector kit. Validate the storyboard and compare the render with approved benchmarks. Keep shared files and existing outputs intact. Stop for owner review without publishing.

Check the queue, projects and video-engine/src for prior work. Exclude the existing metal and wooden spoon topic and pendulums. Use a fresh local project directory and separate Remotion entry registered with registerRoot. Use the existing short.py init for regular production. In a trial that forbids shared changes, copy templates/short-project-template to a new unoccupied project folder instead. Set portable to true in its manifest. Use a single local proof subfolder with storyboard.json, proof.mp4 and frames. Validate 180 frames at 30 fps with short.py proof using the new folder and its board. Run Remotion from video-engine with concurrency 2 and overwrite disabled.

After rendering run the following from root with system Python and the actual proof folder. Open the frames and compare the subject at each declared key pose to the rendered result. Record motionFindings in the owner review alongside the explicit decision. Keep missing or unresolved evidence under review. For formal preflight use the same folder layout.

~~~powershell
python scripts/studio_tools/motion_evidence.py "$proof/storyboard.json" "$proof/proof.mp4" "$proof/frames"
~~~

Compare its traceable claims, working commands, frame timing, visual consistency and owner stop against [review](production/portable/acceptance/REVIEW.md). Save agent and model name, date, available tools, commands, files, failure messages and owner findings. Independent execution remains pending.

