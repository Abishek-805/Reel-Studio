# UnknownEnergy release baseline

V1.0 owner approved on 13 December 2026. Six-stage production active. Use the existing [commands](topic-to-post.md). Freeze tools and judge a single finished story. Reopen only the specific failed element.

| Area | Default and review evidence |
|---|---|
| Story | One familiar question, one demonstrated cause, one answer. Check claims, first-watch and two drafts. Time the edit from speech. |
| Voice | Official Aiden profile unchanged. Use the Aiden audition at 1x. Never substitute a rejected full take. Review dry audio before rendering. Match words including the ending, compare voice at joins and across thirds, check fading and listen. No auto-speed, pitch shift or music masking. |
| Art | One cohesive illustrated environment, warm key light against cool shadows, single dominant silhouette. Use original layered rigs and detailed cutaways. Keep an opening, mechanism and payoff still at phone size. Reject incorrect generated subjects. |
| Motion | Animate cause before reaction. Use grounded contact shadows, moving masks, arcs for flight and staggered deformation only where physically appropriate. Check consecutive frames around the main contact. Background and captions remain quiet. |
| Edit | 1080x1920, 30 fps, H.264/AAC 48 kHz. Two caption lines maximum, one restrained highlight, keep essential action inside x80–900 y230–1480. Align CC0 recorded cues to actual contact. Check final voice against dry, −16 ±1 LUFS, true peak ≤−1 dBTP. |
| Delivery | Compare against the approved dry take, inspect encoded frames and actual platform previews, verify transcript and rights. Supply MP4, PNG, SRT and publishing copy. Hold for approval. No automatic publishing. |

## Narrator and full benchmark approved

Original Aiden at natural speed. The owner approved the second story. Use production/voice-profile.json and scripts/voice_pipeline.py aiden. Built-in speaker only. Use the audition for listening, never as a cloning prompt. Match its direction with story-specific emphasis. See docs/AIDEN.md. The approved V11 delivery masters are preserved under exports/010-popcorn-v1.0.

## Continuity across episodes

Default to KineticCaptions with script casing and aligned word timings. Preserve its 52 px system face, weight 800, translucent dark backing, balanced phrase grouping, active word colour and page changes. Keep page centre at (510,1380) and inspect the widest page. Finish story captions before the card. Keep the amber wordmark clear of the subject.

Open on a familiar object doing something surprising. Write one question and trace one cause to a visible answer. Use the recording to time the reveal. Show contact, changes in the material and residual motion before adding labels. Compare the opening, cutaway and payoff at phone size with crocodile V2, octopus V3 and orbital free fall.

For an optional 2.6-second close at 30 fps use StudioMaster with Engagement after the reveal. Reserve y1210–1458. Accent entry, like, press and bell at offsets 0, 13, 40 and 56. Hold through the last frame. The shared YouTube line begins with the entrance. Omit the voice invitation and bell on Follow. Keep all actions illustrative. Check the platform-specific output separately.

## Approved shared template

Release unknownenergy-studio-v1.0 is approved. Use the [production contract](../STUDIO-PRODUCTION-CONTRACT.md). Do not change shared components during routine production.

### Reuse on the next topic

Write two openings for one familiar question. Pick the one with the clearest action on frame zero. Explain a hidden cause through successive visible changes and give the answer before the closing invitation. Aim for 26–30 seconds including the ending with a meaningful development every 2–4 seconds where useful. Follow actual speech. Keep the subject, camera, rig, setting, colours, science, poses, timing and foley specific to the topic.

Use video-engine/src/components/StudioMaster.tsx. The V11 example lives at video-engine/src/projects/010-popcorn/v11/Film.tsx. Register with the shared vertical dimensions and the real frame count. Pass the scene as children, optional background, aligned Caption words, Label elements in labels and a mastered mix in audio. The alternative voice, music and effects stems must already be gain staged. Keep the camera inside the scene. Reveal supports cut, match, push, mask, directional and transform. For match align outgoing and incoming silhouettes at the cut. For transform use the progress callback to deform the actual subject. Cover accepts a topic still and a short title, with the same fixed Wordmark.

The astronaut wordmark uses 25 px Arial 900 with 5 px tracking, warm UNKNOWN and white ENERGY at (100,245). KineticCaptions is the original crocodile and octopus component. Use sentence breaks in timing data to prevent the next sentence hanging on the previous page. Keep text and labels within the mobile region. The closing illustration uses Engagement.tsx. The YouTube thumb and bell become a heart without bell on Instagram and TikTok. The button keeps the invitation visible through the press.

### Sound and delivery

Use production/voice-profile.json for local Aiden only. Qwen3 1.7B CustomVoice Q5_K, seed 1895, 1x. Keep scripts/sound_design.py for music and scene cues. In assets/sound-effects/field/index.json use impact and popcorn for contact, steps and gear for movement, drop and splash for water, wind and forest for atmosphere and sweep for transitions. scripts/studio_tools/engagement.py checks CC0 recording hashes and extracts sweep, pop, ratchet click and water chime at offsets 0, 13, 40 and 56. Pass --follow for the heart variant. Leave 2.6 seconds after the answer. Check the entire AAC result for level, words and intelligibility.

Use the existing contract renderer with concurrency two. Deliver H.264 at 1080 × 1920, 30 fps, AAC 48 kHz, cover PNG, SRT, publishing.md, claim-verification.md, assets-manifest.json and quality-report.md. Start with two topics. Record elapsed time per batch and increase to three only when sustainable. Reuse cleared assets and rigs. Run GPU work sequentially. No repeated setup audit or automatic publishing.
