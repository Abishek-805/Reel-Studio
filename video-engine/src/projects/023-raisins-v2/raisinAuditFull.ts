/**
 * Full 804-frame offline geometry, collision, camera clearance, bubble skin-offset,
 * and Scene-3/4a macro isolation verification for 023-raisins v2.
 */
import * as THREE from 'three';
import { camAt, FILM_CAM_KEYS, FPS, glassInnerRAtY, STORY_FRAMES, WORLD } from './cues';
import { evaluateFilmWorld } from './physics';
import { createRaisinRig } from './RaisinMesh';

const heroRig = createRaisinRig(101, 1.0, 56);
const compARig = createRaisinRig(203, 0.94, 42);
const compBRig = createRaisinRig(307, 0.88, 40);
const compCRig = createRaisinRig(462, 0.92, 40);

let camViolations = 0;
let wallViolations = 0;
let bodyCollisions = 0;
let bubbleClipViolations = 0;
let macroIntrusionViolations = 0;
let minPairDist = Infinity;
let minCamGlassDist = Infinity;

const cam = new THREE.PerspectiveCamera(40, 1080 / 1920, 0.1, 45);

for (let f = 0; f < STORY_FRAMES; f++) {
  const t = f / FPS;
  const c = camAt(t, FILM_CAM_KEYS);

  const camRadial = Math.hypot(c.p[0], c.p[2]);
  const glassOuterTopR = WORLD.glassInnerTopR + WORLD.glassWallThickness;
  const camGlassClearance = camRadial - glassOuterTopR;
  if (camGlassClearance < minCamGlassDist) minCamGlassDist = camGlassClearance;
  if (c.p[1] < WORLD.tableY + 0.15 || (c.p[1] < WORLD.glassRimY + 0.3 && camRadial < glassOuterTopR + 0.18)) {
    camViolations++;
    console.error(`CAM_VIOLATION frame=${f}`);
  }

  const state = evaluateFilmWorld(t, heroRig.sites, compARig.sites, compBRig.sites, compCRig.sites);
  const all = [state.hero, ...state.companions];

  for (const b of all) {
    const r = Math.hypot(b.position[0], b.position[2]);
    if (b.phase !== 'air_drop') {
      const innerR = glassInnerRAtY(b.position[1]);
      if (r + 0.34 > innerR) {
        wallViolations++;
        console.error(`WALL_VIOLATION frame=${f} id=${b.id} r=${r.toFixed(3)} innerR=${innerR.toFixed(3)}`);
      }
      if (b.position[1] - 0.19 < WORLD.glassFloorY - 0.01) {
        wallViolations++;
        console.error(`FLOOR_VIOLATION frame=${f} id=${b.id} y=${b.position[1].toFixed(3)}`);
      }
    }
  }

  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      const d = Math.hypot(
        all[i].position[0] - all[j].position[0],
        all[i].position[1] - all[j].position[1],
        all[i].position[2] - all[j].position[2]
      );
      if (d < minPairDist) minPairDist = d;
      if (d < 0.54) {
        bodyCollisions++;
        console.error(`PAIR_COLLISION frame=${f} ${all[i].id}<->${all[j].id} d=${d.toFixed(3)}`);
      }
    }
  }

  for (const bub of state.hero.bubbles) {
    if (!bub.attached || bub.radius <= 0.0025) continue;
    const site = heroRig.sites[bub.siteIdx];
    const center = new THREE.Vector3(
      site.pos[0] + site.normal[0] * bub.radius * 0.9 + bub.lateralDrift[0],
      site.pos[1] + site.normal[1] * bub.radius * 0.9 + bub.detachRise,
      site.pos[2] + site.normal[2] * bub.radius * 0.9 + bub.lateralDrift[1]
    );
    if (center.distanceTo(new THREE.Vector3(...site.pos)) < bub.radius * 0.72) {
      bubbleClipViolations++;
    }
  }

  // Check unobstructed solitary hero focal composition across Scene 3 & early Scene 4 (f180..325, t=6.0..10.83s)
  if (f >= 180 && f <= 325) {
    cam.fov = c.fov;
    cam.position.set(c.p[0], c.p[1], c.p[2]);
    cam.lookAt(c.l[0], c.l[1], c.l[2]);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();

    for (const comp of state.companions) {
      const p = new THREE.Vector3(...comp.position).project(cam);
      // Flag if companion center OR outer radius overlaps unobstructed macro frame [-1.55..1.55, -1.40..1.40]
      if (p.z < 1 && Math.abs(p.x) < 1.55 && Math.abs(p.y) < 1.4) {
        macroIntrusionViolations++;
        console.error(`MACRO_INTRUSION frame=${f} (t=${t.toFixed(2)}s) comp=${comp.id} ndc=(${p.x.toFixed(2)},${p.y.toFixed(2)}) worldY=${comp.position[1].toFixed(2)}`);
      }
    }
  }
}

console.log(
  JSON.stringify(
    {
      framesChecked: STORY_FRAMES,
      camViolations,
      wallViolations,
      bodyCollisions,
      bubbleClipViolations,
      macroIntrusionViolations,
      minPairDist: Number(minPairDist.toFixed(3)),
      minCamGlassClearance: Number(minCamGlassDist.toFixed(3)),
    },
    null,
    2
  )
);

if (camViolations || wallViolations || bodyCollisions || bubbleClipViolations || macroIntrusionViolations) {
  process.exit(1);
}
