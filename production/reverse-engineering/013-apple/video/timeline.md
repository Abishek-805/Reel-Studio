---
videomd: 1
part: timeline
shots: 4
tokens: 462
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-3.4 | story grab attention, Introduce crisp whole red apple … | seen Introduce crisp whole red apple resting under warm window gl… | camera static | overlay animated sticker / GIF | made~ code / template render 94% · runner-up 2D animation 2% | material~ rendered by the creator | remake code render · Part 1
#02 3.4-24.6 | story show evidence, Blade breaks cell barrier so cyan… | seen Blade breaks cell barrier so cyan enzymes combine hexagons a… | camera static | overlay animated sticker / GIF, static sticker | made~ code / template render 90% · runner-up 3D render 3% | material~ rendered by the creator | remake code render · Part 1
#03 24.6-28.0 | story deliver the conclusion, Split open apple cross-s… | seen Split open apple cross-section turns warm tan-brown across e… | camera static | made~ code / template render 94% · runner-up 2D animation 2% | material~ rendered by the creator | remake code render · Part 1
#04 28.0-34.0 | story call to action, Transition cleanly to glass soda… | seen Transition cleanly to glass soda bottle bubbling ('Next, why… | camera smooth move | made~ code / template render 94% · runner-up 2D animation 2% | material~ rendered by the creator | remake code render · Part 1
```
