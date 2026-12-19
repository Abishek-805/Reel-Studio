# Working scene actions

For a submerged object follow src/projects/024-egg-v2/Scenes.tsx. Counter mounts Stage. Its origin is (496,780) on the master. Positive y points down. The vessel rim is at −337 and the visible floor near 300. Set the shell centre from the prop's measured height, the surface and the intended draft.

```tsx
import {Counter, GlassLiquidRig, depth, tr} from '../../studio-kit/GlassLiquidRig';
const y=depth(f,{from:53,to:-63,start:696,end:770,bob:14});
return <Counter frame={f}><GlassLiquidRig surface={-197} shadowY={y}>
  <g transform={tr(0,y)}><Egg/></g>
</GlassLiquidRig></Counter>;
```

Use the same travel with a greater end y to sink. The submerged copy uses a horizontal scale approximation. Define paint IDs outside the two clips. Frame 770 lands on the surface word. Render the 024-egg-v2 proof and inspect 43, 529, 755 and 771. Supply children with stable geometry and size relative to the vessel. Adjust light, backdrop and zoom on Counter.

Inside video-engine, start with src/projects/021-mint-v2/Scenes.tsx. Use the existing Stage once inside the 1080 × 1920 SVG. The original face paths come from 016 v2, the grip from Illustration.Actor.

```tsx
import {BoyRig} from '../../studio-kit/BoyRig';
<BoyRig frame={f} contact={184} reaction={33} recovery={83}
  prop={cut => <g transform="scale(.38)"><MintLeaf cut={cut}/></g>}/>
```

For a new bite align the grip to local (0,0) and the edible tip to (180,0). Use the cut fraction to clip the bitten piece behind the fingers. Set contact to the aligned bite word in frames. Anticipation leads contact, reaction and recovery are offsets after contact. The rig supplies a connected elbow and wrist, head tilt, gaze, blink and jaw. This example demonstrates a bite. It has no drinking action.

To inspect the existing scene, run `node src/projects/021-mint-v2/render.cjs proof` inside video-engine. Compare frames 162, 178, 184, 190 and 212 under projects/021-mint/v2/proof against 016. Check the mouth contact and the withdrawn prop. Use a separate project version for a different story. Each project uses a one-film films.json with local timing, words and the public audio folder. Use export instead of proof only in the matching revision with the same audio and running time. Its mux step preserves that episode's original AAC.
## PhysicalScene · three-dimensional shots

Import from `../../studio-kit/PhysicalScene` in a project. Inside a ThreeCanvas use `<GlassAndLiquid {...liquidAt({t:frame/30,seed:31,count:32})}/>`. The glass and shaders come from Raisins V2. The deterministic fizz sampler is new. Use `cameraTrack(keys)(frame/30)` with ordered seconds and position, target, field of view and aperture keys as in Orange's FILM_SHOT1_KEYS. Keep the imported projects present. No private vendor source is bundled into this kit.

For a spray, call `dropletAt(frame/30,{from:[-1,1,0],to:[1,1,0],release:0.4,contact:1.5,arc:0.12})`. Bind the endpoints to actual surfaces, hide on null and start the contact response at the contact time. This models the pre-impact arc only. Test geometry and review the actual render separately.

Run inside video-engine with Node and the existing esbuild package

~~~powershell
node -e "const js=require('esbuild').buildSync({entryPoints:['src/studio-kit/PhysicalScene.test.ts'],platform:'node',bundle:true,write:false}).outputFiles[0].text; new Function('require',js)(require); console.log('passed')"
~~~

