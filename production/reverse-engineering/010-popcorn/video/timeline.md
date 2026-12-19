---
videomd: 1
part: timeline
shots: 3
tokens: 403
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-5.2 | story grab attention, Pose the size-and-jump question … | seen Pose the size-and-jump question on the hopping kernel beside… | camera static (subject moves) | overlay static sticker | made~ code / template render 88% · runner-up 3D render 8% | material~ rendered by the creator | remake code render · Part 1
#02 5.2-28.7 | story show evidence, Zoom inside the kernel hull to sh… | seen Zoom inside the kernel hull to show water droplets heating i… | camera static | transition wipe 1.3s | overlay static sticker | made~ code / template render 91% · runner-up 3D render 12% | material~ rendered by the creator | remake code render · Part 1
#03 28.7-34.6 | story call to action, Return to a striped bucket full … | seen Return to a striped bucket full of crisp puffed foam and tri… | camera static | transition dissolve 1.1s | overlay static sticker | made~ code / template render 88% · runner-up AI-generated video 4% | material~ rendered by the creator | remake code render · Part 1
```
