# Studio V2.0 implementation and independent qualification

**Candidate installed locally. Independent film test pending.** V1.0 remains released. No episode created or published by this handoff. [Prior build and film evidence](V2-CANDIDATE.md) covers Orange and the separate Codex motion exercise.

## Fresh conversation

Open the workspace in Antigravity. Start a new conversation with only this request.

> Make an UnknownEnergy Short about why a metal spoon feels colder than a wooden spoon at room temperature.

Do not supply the lab script, audio, settings or creative direction. [Qualification instructions](academy/QUALIFICATION.md) are routed by AGENTS.md and START-HERE.md. Review requests are expected. Keep every complete cut private pending the owner's decision.

## Implementation

- [Production route](academy/V2.md) keeps spoken-short responsible for creative direction. Six pinned MIT references inform it. Viral Hooks provides three alternatives. Social Media Skills contributes planning, writing, thumbnails and analysis. Master Animated Shorts remains local for suitable scenes. No new hosted service. The agent must open and verify sources independently.
- [Voice inventory](voice-benchmarks.json) binds scripts, instructions, recordings and receipts to hashes. Preserve the files under the listed paths. Popcorn and Raisins remain anchors. Bright is a candidate. Conversational and legacy are comparison reads. Original Orange is owner-rejected. D is owner-selected. Do not use prior spoon content for independent generation.
- Aiden now normalizes whitespace for connected synthesis and measures raw level by thirds before balancing. Rebalancing archived Bright reproduced the dry file exactly. This does not establish bit-identical new synthesis. Both Bright and rejected Orange crossed the six dB tail review threshold. It cannot distinguish good acting from bad. The comparison player includes the rejected reference. A fresh full-take gate checks raw and dry hashes, explicit owner decision, identity, writing, pronunciation, delivery and all three story phases. Historical approvals are unchanged.
- The portable sample and motion reviews still apply. A CLI check can reject incomplete records but cannot prove listening, honest approval, source quality or artistic success. Direct renderer invocations remain possible. No retention or cross-model guarantee.
- ESLint and TypeScript passed. PhysicalScene tests passed for deterministic geometry and motion. The existing geometry helpers and edge masks still require playback and manual contact checks. The earlier silent magnet test does not count as the independent video test.

## Repeat checks from the studio root

~~~powershell
$py='.venv/Scripts/python.exe'
& $py -B scripts/studio_tools/check_template.py
& $py -B scripts/studio_tools/verify_studio.py
Push-Location video-engine
npm run lint
node -e "const js=require('esbuild').buildSync({entryPoints:['src/studio-kit/PhysicalScene.test.ts'],platform:'node',bundle:true,write:false}).outputFiles[0].text;new Function('require',js)(require)"
Pop-Location
~~~

The readiness check runs disposable intake and negative cases, validates pinned skills including 130 private files, compares voice inputs and tests raw analysis and balance in temporary storage. For recovery use the dated private snapshots described in V2-CANDIDATE.md. Keep the latest verified snapshot off-device privately. Dependency caches, virtual environments and node_modules require separate setup.

## Remaining decision

A fresh Antigravity operator must independently research, write, direct, synthesize and produce the episode. Obtain actual listening and proof decisions, deliver both complete platform packages, compare them against approved work and record owner acceptance. Until that happens the candidate remains unqualified for release.
