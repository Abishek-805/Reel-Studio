---
videomd: 1
part: timeline
shots: 2
tokens: 325
---

# Timeline

One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
`story` job in the story and the point · `seen` what is on screen · `act` acting (emotion, strength, face) · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).

```videomd-timeline
#01 0.0-1.9 | story grab attention, Red chilli rests on three ice cu… | seen Red chilli rests on three ice cubes under pointer callout 'C… | camera static | overlay static sticker | made~ code / template render 92% · runner-up 3D render 2% | material~ rendered by the creator | remake code render · Part 1
#02 1.9-5.0 | story set the scene, Full-torso puppet boy in polo shi… | seen Full-torso puppet boy in polo shirt & navy pants stands rigi… | act Mild squeeze (light) · Full-torso puppet… | camera whole-frame zoom / pan | transition jump cut | made~ code / template render 76% · runner-up still image + pan/zoom 10% | material~ rendered by the creator | remake code render · Part 1
```
