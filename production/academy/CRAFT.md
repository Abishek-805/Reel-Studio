# 6–9 · Direct, draw, animate and implement

## 6 · Direct a change

Use [the inspected proof board](../portable/acceptance/storyboard.json) as a field example and [its frames](../portable/acceptance/board.jpg) to judge execution. It is a candidate. For every scene record the phrase, claim, purpose, estimated duration, aligned range once available, subject, material, environment, lighting, focus, three poses, physical cause, expression, framing, camera, transition, label, sound, benchmark and observable result. Keep those in the studio storyboard. Never hide final timing in prose.

**Worked shot from Bread.** C2 explains trapped gas. The spoken phrase names a stretchy network. Use the same bubble from the fermentation shot. Frame the membrane at the edge of a pore, give the near wall a pale rim and let the rear layer fall into amber shadow. Start with a small cavity, increase radius as the wall deforms, then expose several expanded cells. The cut back must show the dough has risen. The earlier film's story map puts section boundaries at actual frames 259, 355 and 401. Check [word times](../../video-engine/src/projects/017-bread-rising/words.json) before assigning emphasis. Pick an existing ping only if it helps locate expansion. Success means the viewer can identify what traps the gas.

**Rewrite “animate a bite”.** Read [Actor and Pepper](../../video-engine/src/components/Illustration.tsx) and [the proof entry](../../video-engine/src/ChilliAcceptance.tsx). In the 5–10 s shot the local hand origin begins near (−333,342) relative to the face. Grip the stem with fingers above and palm behind the object. Keep the elbow near (−355,693). Start at −19 degrees. The wrist follows an arc toward (−180,150), the jaw anticipates and the upper teeth overlap the tip. Around output frame 184 tooth contact is visible. By 192 the pulled-back pepper must show the missing edge. By 231 the eyes and brows carry discomfort. Compare the registered pose times with the actual render. Local actor time is scaled by 0.83 in this example. Moving a key in local time without accounting for that changes contact.

The grip, arm and pepper must share coordinates. Animate the wrist once, pass the cut amount into the prop, then draw the near fingertips and teeth in front. If a forearm ends in empty space, anchor its other end to a shoulder or elbow. If the edge disappears before closure, drive the clip mask from the contact interval. If the pose reads as pain before chewing, delay brow and shoulder motion. A short hold after contact is useful because it lets the viewer see what was lost.

## 7 · Build surfaces from shapes

![Candidate demonstrations above historical references](../portable/acceptance/catalogue.jpg)

Draw a solid silhouette first at 180 px wide. A kernel has a taper and a swollen side. Use a cubic curve for separate entry and exit tangents, a quadratic for a single bend and a smooth continuation only where the tangent should carry through. At a seam, put handles on the same line for softness or break their alignment for a fracture. Close the shape before adding detail. Clip texture to the same path that defines the moving boundary. Choose a light direction from the environment. The cast shadow belongs on the receiver. The bright rim belongs on the object.

| Study | Build in order | Failure and repair |
|---|---|---|
| [Kernel](../portable/010-180.jpg) | Tapered outer hull, inset cut face, clustered pale starch, bright rim | A smooth orange circle reads as fruit. Restore tip and asymmetric thickness. |
| [Fruit](../portable/013-30.jpg) | Two lobes, stem notch, red skin strip, cream flesh, seed cavities | A uniform ring looks plastic. Vary skin width and reset highlights at the cut. |
| [Crust](../portable/017-540.jpg) and crumb | Dome, darker lower edge, split slashes, flecks, clipped irregular pores | Repeated identical circles look drilled. Group pores and vary spacing deterministically. |
| [Chocolate](../portable/015-30.jpg) | Thick slab, bevel, inset faces, thin edge glints, broken chips | Wet highlights before melting spoil the contrast. Keep hard edges until the transition. |
| [Gum](../portable/012-540.jpg) | Rounded ribbon, pinched waist, strands, long specular band | Scaling the whole SVG thickens the ends. Move control points instead. |
| [Soda](../portable/014-180.jpg) | Rear glass, clipped amber fill, gas markers, front rim and reflected strip | If liquid covers the rim, separate front and back. For clear water retain edge distortion and reduce fill. Water is an adaptation exercise. |
| [Ice](../portable/acceptance/board.jpg) | Overlapping facets, translucent cool body, narrow bright edges, contact shade | Equal opaque blue squares read as blocks. Let the counter show through. Candidate example. |
| [Skin and hair](../portable/016-30.jpg) | Warm base, cheek wash, nose shadow, jaw, hair masses, directional locks and glints | Eye whites without lids look fixed. Animate lids and face together. |
| [Membrane](../portable/acceptance/board.jpg) | Two leaflets, repeating heads and tails, rear subunits, front channel, charged markers | Keep the middle clear. Show ligand binding before crossing. Candidate schematic. |

## 8 · Read working code

From [Gum v2](../../video-engine/src/projects/012-gum-v2/Film.tsx), simplified to the non-hero branch.

~~~tsx
const z = move(f,675,714) - move(f,728,761);
const w = 274 + z * 187;
const h = 155 - z * 85;
~~~

At 675 the two ramps are zero. At 714 the width parameter reaches 461 while the waist parameter falls to 70. Hold through 728. At 761 both ramps equal one and their difference returns to zero. Read the following path in Elastic to see which handles consume w and h. These control values are illustration parameters, not physical units. For a bending leaf, keep the stem point fixed and map the ramp to a changing tip and trailing tangent. For a brittle object, split paths on contact instead of returning elastically.

From [Bread](../../video-engine/src/projects/017-bread-rising/Film.tsx) the expression `interpolate(f,timing.actual,timing.story)` lets the artist stage a complete action once, then assign speech landmarks. Use strictly increasing output anchors. At each retime inspect the fastest action a frame before, on and after contact. Rebuild labels, cues and transcripts from output time. A local Sequence resets frame zero. Keep board keys global.

## 9 · An original implementation recipe

Work in video-engine/src/projects/NNN-slug. Export a named scene for the validator. Register a separate proof entry only for the new project. Here is a minimal wiring pattern. Replace Subject with the actual exported scene. Reserve StudioMaster for delivery.

~~~tsx
import {Composition, registerRoot, useCurrentFrame} from 'remotion';
import {Subject} from './Subject';
const Preview = () => {
  const frame = useCurrentFrame();
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <Subject frame={frame}/>
  </svg>;
};
registerRoot(() => <Composition id="Study" component={Preview}
  width={1080} height={1920} fps={30} durationInFrames={180}/>);
~~~

Inside Subject mount Stage once if using its paint definitions. Avoid duplicate gradient IDs. Nest transforms as world → camera → body → joint → object. Calculate every position from the frame. Seed texture by stable indices. Avoid wall clocks, CSS transitions and fresh random values. [filmMotion](../../video-engine/src/components/filmMotion.ts) supplies eased progress, arc and settle. Use one acceleration into impact, a brief change in silhouette and a smaller recovery. Let loose parts lag. A camera push cannot substitute for a state change. For a liquid level keep the free surface level in world space even when the vessel tilts. For ions, move through the pore after opening. For nerveless materials, never reuse a nerve signal simply because its glow looks good.

Test three readings. At thumbnail size check the silhouette. At normal speed check the cause. Frame by frame check masks, occlusion, foot sliding, popping textures, loop resets and disappearing props. Show the mechanism without captions once, then restore the locked presentation. See [reference C](../../references/rea-20261215/C-turn.jpg) for an economical face change and [the original study](../../references/rea-20261215/REPORT.md) for why the timing works.

