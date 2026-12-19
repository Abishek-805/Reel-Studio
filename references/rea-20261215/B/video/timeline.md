---
videomd: 1
part: timeline
shots: 6
tokens: 585
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-1.7 | seen Presenter at desk directs attention to paired sound cards | camera static | made~ live action 55% · runner-up AI-generated video 25% | material~ the user's real material: live footage | remake reshoot · S1 | flag low confidence
#02 1.7-3.3 | seen Presenter at desk directs attention to paired sound cards | camera smooth move | transition jump cut | overlay graphic | made~ live action 44% · runner-up AI-generated video 31% | material~ the user's real material: live footage | remake reshoot · S1 | flag low confidence
#03 3.3-5.2 | seen Presenter at desk directs attention to paired sound cards | camera static (subject moves) | transition jump cut | overlay graphic | made~ live action 43% · runner-up AI-generated video 31% | material~ the user's real material: live footage | remake reshoot · S1 | flag low confidence
#04 5.2-7.1 | seen Presenter at desk directs attention to paired sound cards | camera static | transition jump cut | overlay graphic | made~ live action 43% · runner-up AI-generated video 31% | material~ the user's real material: live footage | remake reshoot · S1 | flag low confidence
#05 7.1-9.0 | seen Presenter at desk directs attention to paired sound cards | camera smooth move | transition jump cut | overlay graphic | made~ live action 56% · runner-up AI-generated video 24% | material~ the user's real material: live footage | remake reshoot · S1 | flag low confidence
#06 9.0-13.2 | seen Presenter at desk directs attention to paired sound cards | camera static (subject moves) | transition jump cut | overlay graphic | made~ live action 47% · runner-up AI-generated video 29% | material~ the user's real material: live footage | remake reshoot · S1 | flag low confidence
```
