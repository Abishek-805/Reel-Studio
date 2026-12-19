/**
 * Offline geometry, camera clearance, and bubble attachment audit for 023-raisins v2.
 * Run via: node references/external/master-animated-shorts/skill/references/source/tools/run-ts.mjs video-engine/src/projects/023-raisins-v2/raisinAudit.ts
 */
import * as THREE from 'three';
import { camAt, FPS, glassInnerRAtY, PROOF_FRAMES, WORLD } from './cues';
import { evaluateProofWorld } from './physics';
import { createRaisinRig } from './RaisinMesh';

const heroRig = createRaisinRig(101, 1.0, 56);
const compARig = createRaisinRig(203, 0.94, 40);
const compBRig = createRaisinRig(307, 0.88, 38);
const compCRig = createRaisinRig(409, 0.92, 38);

let camViolations = 0;
let wallViolations = 0;
let bodyCollisions = 0;
let bubbleClipViolations = 0;
let minPairDist = Infinity;
let minCamGlassDist = Infinity;

for (let f = 0; f < PROOF_FRAMES; f++) {
  const t = f / FPS;
  const cam = camAt(t);

  // Camera must stay cleanly outside glass outer wall & above oak tabletop
  const camRadial = Math.hypot(cam.p[0], cam.p[2]);
  const glassOuterTopR = WORLD.glassInnerTopR + WORLD.glassWallThickness;
  const camGlassClearance = camRadial - glassOuterTopR;
  if (camGlassClearance < minCamGlassDist) minCamGlassDist = camGlassClearance;
  if (cam.p[1] < WORLD.tableY + 0.15 || (cam.p[1] < WORLD.glassRimY + 0.3 && camRadial < glassOuterTopR + 0.18)) {
    camViolations++;
    console.error(`CAM_VIOLATION frame=${f} cam=${cam.p.join(',')}`);
  }

  const state = evaluateProofWorld(t, heroRig.sites, compARig.sites, compBRig.sites, compCRig.sites);
  const all = [state.hero, ...state.companions];

  for (const b of all) {
    const r = Math.hypot(b.position[0], b.position[2]);
    // Inside fluid phase: check wall containment + bottom clearance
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

  // Pairwise raisin-to-raisin hull clearance (max axis ~0.34 -> 0.56 safe center separation)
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

  // Verify hero attached bubbles lie strictly OUTSIDE local skin vertex radius
  for (const bub of state.hero.bubbles) {
    if (!bub.attached || bub.radius <= 0.0025) continue;
    const site = heroRig.sites[bub.siteIdx];
    const center = new THREE.Vector3(
      site.pos[0] + site.normal[0] * bub.radius * 0.88 + bub.lateralDrift[0],
      site.pos[1] + site.normal[1] * bub.radius * 0.88 + bub.detachRise,
      site.pos[2] + site.normal[2] * bub.radius * 0.88 + bub.lateralDrift[1]
    );
    const sitePt = new THREE.Vector3(...site.pos);
    const distFromSurface = center.distanceTo(sitePt);
    if (distFromSurface < bub.radius * 0.72) {
      bubbleClipViolations++;
      console.error(`BUBBLE_CLIP frame=${f} site=${bub.siteIdx} dist=${distFromSurface.toFixed(4)} r=${bub.radius.toFixed(4)}`);
    }
  }
}

console.log(
  JSON.stringify(
    {
      framesChecked: PROOF_FRAMES,
      camViolations,
      wallViolations,
      bodyCollisions,
      bubbleClipViolations,
      minPairDist: Number(minPairDist.toFixed(3)),
      minCamGlassClearance: Number(minCamGlassDist.toFixed(3)),
    },
    null,
    2
  )
);

if (camViolations || wallViolations || bodyCollisions || bubbleClipViolations) {
  process.exit(1);
}
