---
videomd: 1
part: timeline
shots: 7
tokens: 714
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-5.3 | story grab attention, Pose an immediate sensory parado… | seen Opening hook showing a vanilla ice cream scoop resting in a … | camera static | made~ code / template render 90% · runner-up 3D render 6% | material~ rendered by the creator | remake code render · Part 1
#02 5.3-9.8 | story set the scene, Demonstrate the immediate human s… | seen Boy character in orange shirt seated inside an ice-cream sho… | act Surprise turning to (strong) · Pupils fo… | camera smooth move | overlay graphic | made~ AI-generated video 70% · runner-up 3D render 12% | material~ AI-generated | remake AI generation · G1 | flag to confirm,disputed
#03 9.8-14.5 | story add information, Establish how a heat-sensitive … | seen Microscopic membrane cross-section zooms from nerve forks in… | camera static (subject moves) | made~ code / template render 89% · runner-up 3D render 7% | material~ rendered by the creator | remake code render · Part 2
#04 14.5-16.7 | story add information, Introduce capsaicin from inside… | seen Large red chilli on deep navy particle backdrop slices open … | camera static | made~ code / template render 91% · runner-up AI-generated video 3% | material~ rendered by the creator | remake code render · Part 2
#05 16.7-20.4 | story show evidence, Prove visually that capsaicin bin… | seen Returns to the transmembrane receptor in the lipid bilayer, … | camera static (subject moves) | made~ code / template render 88% · runner-up 3D render 7% | material~ rendered by the creator | remake code render · Part 2
#06 20.4-23.0 | story add information, Complete the neural pathway sho… | seen Cyan-outlined human head profile containing a pink-crimson f… | camera static | overlay static sticker | made~ code / template render 92% · runner-up 2D animation 2% | material~ rendered by the creator | remake code render · Part 2
#07 23.0-30.6 | story deliver the conclusion, Return to the opening sp… | seen Returns cleanly to the exact hero silver spoon and chilli-fl… | camera whole-frame zoom / pan | transition jump cut | overlay static sticker | made~ code / template render 76% · runner-up still image + pan/zoom 10% | material~ rendered by the creator | remake code render · Part 2
```
