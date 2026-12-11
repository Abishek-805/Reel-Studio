# First approval gate — unapproved direction study

Review the narrator and visual direction before the full experimental Short.
Production settings, previous renders and approved exports are preserved.

- [13.4-second animated opening](../../projects/003-pistol-shrimp-plasma-bubble/renders/opening-cinematic-v4-unapproved.mp4)
- [Six full-story narrator auditions, loudness matched](artifacts/narrator-auditions-v2.wav)
- [Proposed script, eight-question brief and claim sources](story.md)
- [Measured hardware and inference audit](audit.md)
- [Rendering measurements](render-benchmark-results.json)
- [Voice measurements](final-tts-metadata.json)
- [Opening quality report](quality-report.md)

| Track | Start–end | Candidate |
|---|---|---|
| 1 | 0:00–0:29.96 | Candidate 06 Turbo Michael, hybrid CUDA baseline |
| 2 | 0:30.96–1:00.64 | Standard Michael, exaggeration .5 / CFG .5 |
| 3 | 1:01.64–1:31.20 | Standard Michael, exaggeration .65 / CFG .4 |
| 4 | 1:32.20–2:04.84 | Qwen Ryan, CPU float32 |
| 5 | 2:05.84–2:40.40 | Qwen Ryan, GPU BF16 alternate take |
| 6 | 2:41.40–3:10.24 | Kokoro Michael CPU fallback |

All use the same complete story, with one-second gaps. Measured loudness is
-17.10 LUFS, maximum spread 0.01 LU; true peaks remain below -2 dBTP.
All six original takes pass raw Whisper completeness (100%, no missing runs).
Human listening judgment of maturity, warmth and expression remains pending.
The opening provisionally uses track 4; this does not select a permanent narrator.

Three extracted reference frames:

![Habitat and character](artifacts/style-reference-v4-01.png)
![Articulated claw and water jet](artifacts/style-reference-v4-02.png)
![Bubble macro](artifacts/style-reference-v4-03.png)

The restrained illustrated rig shares teal/coral colour, texture and lighting
with the habitat. It still has visibly drawn contours; whether that achieves
the requested cohesion is a creative approval decision. Generated whole-animal
plates with incorrect anatomy were rejected. Only cropped water/plant imagery
and shell material are used; there is no copied reference artwork or visible jar.

Gate 1: choose a narrator track and approve or refine this visual direction and
script. Then complete the full `review-cinematic-v1.mp4` and side-by-side review.
Gate 2: approve that completed benchmark before promoting staged skills or
changing regular production. No publishing or other-project rerenders occurred.

Media stays local and is excluded from Git. Source, configuration, provenance,
measured JSON evidence and staged guidance are versioned on the experiment branch.
