---
videomd: 1
part: timeline
shots: 6
tokens: 600
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-3.8 | story grab attention, Open directly with dough rising … | seen Inside a sunlit kitchen, a clear curved glass bowl sits on a… | camera smooth move | made~ code / template render 90% · runner-up 3D render 10% | material~ rendered by the creator | remake code render · Part 1
#02 3.8-13.4 | story add information, Show yeast releasing gas and th… | seen Microscopic warm amber dough matrix framed by undulating glu… | camera smooth move | made~ code / template render 90% · runner-up 3D render 12% | material~ rendered by the creator | remake code render · Part 1
#03 13.4-15.7 | story show evidence, Bridge microscopic bubble growth … | seen Pulls smoothly back out from the aerated internal cross-sect… | camera static | made~ code / template render 89% · runner-up 3D render 9% | material~ rendered by the creator | remake code render · Part 1
#04 15.7-18.4 | story add information, Demonstrate oven spring and hea… | seen Warm glowing oven cavity with converging wire rack slats and… | camera static | made~ code / template render 87% · runner-up 3D render 6% | material~ rendered by the creator | remake code render · Part 1
#05 18.4-23.7 | story deliver the conclusion, Deliver tactile real-wor… | seen Returns to the sunlit kitchen wooden table. Two articulated … | camera smooth move | made~ code / template render 89% · runner-up 3D render 12% | material~ rendered by the creator | remake code render · Part 1
#06 23.7-30.0 | story call to action, Tease the upcoming chilli topic … | seen Clean transition teaser on the same sunlit kitchen tabletop:… | camera static | transition jump cut | overlay static sticker | made~ code / template render 90% · runner-up 3D render 3% | material~ rendered by the creator | remake code render · Part 1
```
