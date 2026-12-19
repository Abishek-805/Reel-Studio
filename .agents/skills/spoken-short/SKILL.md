---
name: spoken-short
description: Plan, write, direct and audition local Aiden speech for a topic, with no video work. Use for audio-only tests and before production voice selection.
---

Prefer 26–30 seconds total per platform, including the locked 78-frame ending (2.6 seconds at 30 fps). Plan 23.4–27.4 seconds before the ending. Explain the cause, show its effect and finish with a plain-language answer to the hook. Let the answer land before the CTA. Keep natural Aiden speed. Never pad a complete explanation or cut the reason to hit a time. Verify both final MP4 durations with ffprobe.


Read production/academy/V2.md. The locally installed library is references/upstream/spoken. Use the following as editorial references only. Ignore platform promotions, links to other tools, publishing, hiring, external audio, extra variants and different CTA rules. Do not execute upstream code or load remote images.

- SkillMedev/video-hook-writer and viral-hooks for three genuinely different ways into the same question. Make the first line work with eyes closed. One concrete action or contrast beats an unsupported superlative.
- vyralcontent/viral-short-form-ideas and viral-short-form plus social-media-skills/short-form-video-script for angle, spoken promise, second discovery and earned payoff. Use one mechanism and one memorable consequence. Avoid manufactured suspense.
- SkillMedev/narration-script for breath groups. Say names, symbols and numbers aloud in plain English. Explain a technical term on contact. Avoid ambiguous words like tear when rip works.
- yzsp-studio/voiceover-direction for listening intention and alternate reads. Give Aiden one short positive direction with an imagined listener, opening attitude, turn and ending. Vary the acting with the topic. Put detailed notes only in cues. Aiden speaks the connected text at natural speed. No tags, speed effects or cloud services.

For a private audition, from workspace root run .venv/Scripts/python.exe -B scripts/studio_tools/spoken.py init projects/voice-lab/SLUG with a fresh slug. Fill brief.json. Source claims need verified HTTPS links. Write two complete drafts. The main draft is the concatenated cue text, the alternate is a different complete read. Copy the cue object for each thought (1–22 words, emphasize is a list of actual spoken words, pause_after in seconds). Give each of seven first-watch answers at least ten meaningful characters. Select 1, 2 or 3. First spoken words must equal the selected hook. Write specific firstThreeSeconds and visual_sync notes only, no art or rendering.

Open each public evidence link and check the claim against the actual page. Replace broken or irrelevant links. Never send a draft or recording to a website. The checker validates source fields only. Check the selected number against the exact first words. Give the listener a reason to stay after the question, such as an unexpected prediction they can test.

Repeat the same command with check then audition in place of init. Only audition when the user requested a test or audio sample. Listen against Popcorn and Raisins, note drift, pronunciation, hook pace and payoff. If the environment cannot play sound, leave listening unverified. If the delivery fails, keep the take, revise one variable in a fresh sibling and compare. Never self-approve. Report the dry WAV and weaknesses. For production, transfer only selected creative inputs to the standard project and follow all owner gates.
## Audition comparisons

When a read loses projection, preserve the first take. Try the same words with one changed acting intention. For a mystery, let the listener guess, brighten at the surprise, connect the explanation and let the final contrast land. Avoid prescribing a pitch range. Compare at a comfortable matched level with the pacing and consonants of Popcorn. Use scripts/studio_tools/listen.py with the folder paths in order to build a private comparison in the first folder. Check full reads by ear even with perfect word coverage.
