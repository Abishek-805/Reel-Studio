# Directing a science Short
Research reviewed 12 December 2026. Frame counts, margins, pacing and mix targets below are studio starting points.

## Platform evidence

- [YouTube discovery](https://support.google.com/youtube/answer/11914225?hl=en) considers whether people watch, how long they stay, percentage watched and satisfaction. Interest and competition vary. [Jenny Hoyos on YouTube](https://blog.youtube/creator-and-artist-stories/youtube-shorts-deep-dive/) advocates winning attention in the first second. Test this by showing an event at frame zero. Can a stranger infer the question by second three?
- [YouTube Shorts eligibility](https://support.google.com/youtube/answer/15424877?hl=en) allows square or vertical Shorts up to three minutes for standard new uploads. An active Content ID claim blocks Shorts longer than one minute. Use cleared music throughout. Check [synthetic media guidance](https://support.google.com/youtube/answer/14328491?hl=en) for realistic alterations and voice use before upload.
- [Instagram Reels insights](https://about.fb.com/news/2023/04/instagram-reels-trending-audio-and-gifts-updates/) distinguishes total from average watch time. Replays affect totals. Compare openings against similar clips. Average time alone cannot locate a cut where viewers left. Check a retention graph if available. Preview the cover in feed and profile crops. Instagram's organic specs help page blocked retrieval, so confirm current upload screens before release.
- [TikTok Creative Codes](https://ads.tiktok.com/business/en/creative-codes) recommends vertical framing, room for interface elements, sound and a hook/body/close. This is advertising guidance. Adapt the close into the answer. Use a clean watermark-free master and check each app with its description and controls.
- [Adobe animation principles](https://www.adobe.com/uk/creativecloud/animation/discover/principles-of-animation.html), [speed graphs](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/speed-between-keyframes/speed.html) and [Remotion interpolation](https://www.remotion.dev/docs/interpolate) inform the motion examples. [Reading Rockets on prosody](https://www.readingrockets.org/topics/assessment-and-evaluation/articles/understanding-and-assessing-fluency) distinguishes accuracy and speed from phrasing and expression.

## Direct a performance

Draft five first pictures paired with spoken lines. Try a consequence, mismatch, prediction, close detail and familiar experience. Eliminate exaggeration and setup. Block the strongest two as thumbnails. Choose a readable subject, unexplained change and payoff you can show. Test the picture muted and the line without pictures. Skip the greeting and title card.

Example using the shrimp story, for direction only

| Moment | Spoken thought | Performance | Picture |
|---|---|---|---|
| Surprise | “That shrimp just stunned its prey.” | Quick, impressed. Land on stunned. | Prey jolts across a visible gap. |
| Contradiction | “But look. Its claw never touched it.” | Pull back in volume. Let look breathe. | Replay holds the gap, then follows the claw. |
| Discovery | “It fired a jet of water. See that bubble?” | Connect the first clause. Lift only the real question. | Follow jet into macro. Let viewers find the bubble. |
| Turn | “Watch what happens when it collapses.” | Stretch anticipation, release on collapses. | Water converges. A wave follows collapse. |
| Answer | “The wave does the stunning.” | Warm falling finish. | Repeat the opening from a view that reveals the cause. |

Build a full explanation between these moments. Keep condition and consequence close. Remove redundant lines. Each new shot should answer a question or change what the viewer expects. Finish on the consequence and give it reading time. Loop only if the ending still works once.

Speak to one curious friend. Mark one contrast per thought. Alternate connected clauses with a short observation. Keep “only” beside what it qualifies. Write out numbers and test proper names. Avoid a question at every line ending, stacked adjectives and fake gasps.

Ming receives the full script and one topic-specific performance instruction. Measure pauses before adding any space for a visual demonstration. Preserve the original take.

Listen dry at normal speed before locking poses. Check first syllable, stress, question contour, breath, joins, names, repeated cadences and final consonant. If flat, rewrite around a stronger verb, move the contrast to the end or join fragments. Render changed blocks using the existing cache. Identical deterministic input can reproduce the same problem. If rushed, cut surplus words or extend the shot. If singsong, remove surplus questions. Compare just the offending passage in context. Re-align after changes. Listen again in the final mix and in mono. Mark unavailable listening pending. ASR cannot certify acting.

## Pose planning at 30 fps

Work at final size and 216×384. Draw the silhouette against a value study. Check anatomy, depth, light direction, contact shadows, material and scale cues. Separate foreground, subject and background. Put the strongest edge and local contrast at the action. Polish a still from the opening and hardest reveal before in-betweens. Rework weak silhouettes before adding camera movement. Use cleared original environments and articulated shapes with consistent line weight, reflected light, occlusion and believable pivots.

Block stepped poses first. Make a muted rough cut. Check whether the cause reads before the consequence. Add breakdowns, spacing, overlap and light. Choose frame F from a stressed word and adjust for physical order. Record any offset. These relative keys describe illustrated time.

| Action | Frames | Spacing and check |
|---|---|---|
| Joint snap | −12 rest, −5 cocked, −2 held, 0 contact, +3 recoil, +9 settled | Accelerate into contact. Rotate around hinge. Flexible tissue trails by 2–4 frames. Keep rigid parts rigid. |
| Attention turn | −6 gaze leads, −3 head follows, 0 body turns, +8 settles | Offset eyes and torso where anatomically plausible. Preserve planted foot. |
| Magnified reveal | −15 establish, −10 start push, 0 readable, +15 hold | Ease in and brake. Keep one feature under the viewer's gaze across the cut. Label schematic scales. |
| Moving front | 0 source changes, +3 near field, +9 far field, then reaction | Linear distance for constant speed. Show causal delay. Avoid inventing measured times. |
| Graphic accent | −3 begin, 0 accent, +5 settle | One small contrast change. Keep baseline stable. Avoid bouncing each word. |

Use video-engine/src/components/poseTrack.ts for scalar values and arcPoint for free paths. Define tracks once. In a Sequence convert composition frames to local time once.

~~~ts
const hinge = poseTrack([[-12, 0], [-5, -12, "hold"], [-2, -12, "accelerate"],
                         [0, 32, "brake"], [3, 28], [9, 30]]);
const angle = hinge(frame - contactFrame);
~~~

Equal gaps between positions read as constant speed, widening gaps as acceleration. A stop at every key makes motion hesitate. Cut on shared action, preserve screen direction and eyeline, and let detail settle. Remove loops, zooms and particles competing with the subject. Scrub F−2, F−1, F, F+1, F+3 and the final hold. Play at real speed for weight and rhythm.

## Review with evidence

Check once muted, once audio-only and once combined. Caption meaningful phrases, usually 2–5 words and at most two lines. Keep articles with nouns and negatives with verbs. Start near 64–76 px at 1080 wide with contrasting stroke or scrim. Start within x 70–900 and y 220–1500. Protect the subject and check variable overlays. Move captions before shrinking. Avoid rapid flashing and duplicate platform captions.

Record time, defect, fix and recheck. A weak first second calls for a clearer first image or verb. A confusing midpoint calls for an intermediate causal pose. A weak ending calls for a visible answer. With real analytics only, compare similar lengths, topics and time since publication on the same platform. Track viewed versus swiped, average duration, percentage watched, retention dips, shares and saves where available. Change one variable in the next comparable production.

## Applying platform guidance

Start with a visible event or question in the first second ([YouTube creator discussion](https://blog.youtube/creator-and-artist-stories/youtube-shorts-deep-dive/)). Compose vertically and keep essential motion and captions clear of controls ([TikTok creative guidance](https://ads.tiktok.com/resources/help/article/creative-best-practices), [Meta Reels](https://eventsmanager.facebook.com/business/ads/facebook-instagram-reels-ads)). These are creative starting points. Check the actual interface. Advertising results do not predict organic reach.

Choose interpolation for the action ([Adobe keyframes](https://helpx.adobe.com/uk/after-effects/desktop/animate-in-after-effects/animation-keyframes/keyframe-interpolation.html)). In 009 v3 the droplet accelerates into contact at frame 732, the ripple expands over 17 frames, then the body opens. Set new contact frames from each story’s measured read.
