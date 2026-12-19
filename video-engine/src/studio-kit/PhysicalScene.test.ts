import assert from 'node:assert/strict';
import {cameraTrack, liquidAt, dropletAt, type Flight} from './PhysicalScene';
import {glassInnerRAtY,WORLD} from '../projects/023-raisins-v2/cues';
import {FILM_SHOT1_KEYS,IMPACT_WORLD,camAt} from '../projects/031-orange-balloon/cues';

const camera=cameraTrack(FILM_SHOT1_KEYS);
const flight:Flight={from:[-1,1,0],to:IMPACT_WORLD,release:0.4,contact:1.5,arc:0.12};
assert.equal(dropletAt(0,flight),null);
assert.deepEqual(dropletAt(flight.contact,flight),IMPACT_WORLD);
assert.equal(dropletAt(2,flight),null);
assert.throws(()=>cameraTrack([]));
assert.throws(()=>dropletAt(1,{...flight,contact:0.4}));
for(let f=0;f<150;f++){
  const t=f/30;
  const args={seed:31,count:32,t};
  const bubbles=liquidAt(args).freeBubbles;
  assert.deepEqual(bubbles,liquidAt(args).freeBubbles);
  for(const {pos:[x,y,z],r} of bubbles) {
    assert.ok(Math.hypot(x,z)+r<glassInnerRAtY(y));
    assert.ok(y-r>=WORLD.glassFloorY && y+r<=WORLD.liquidTopY);
  }
  assert.deepEqual(camera(t).p,camAt(t,FILM_SHOT1_KEYS).p);
}
