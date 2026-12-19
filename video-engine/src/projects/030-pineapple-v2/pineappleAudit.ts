/**
 * Offline geometry, liquid bounds, camera frustum & plate seat audit for 030-pineapple v2 Gate 2.
 */
import * as THREE from 'three';
import { camAt, FPS, PROOF_FRAMES, WORLD } from './cues';
import { evalCannedDomeState, evalFreshPourState } from './GelatinPhysics';

let camViolations = 0;
let plateSeatViolations = 0;
let puddleBoundViolations = 0;
let marginViolations = 0;
let minMarginPx = Infinity;

const project = (pt: [number, number, number], camPose: ReturnType<typeof camAt>) => {
  const cam = new THREE.PerspectiveCamera(camPose.fov, 1080 / 1920, 0.1, 45);
  cam.position.set(...camPose.p);
  cam.lookAt(...camPose.l);
  cam.updateMatrixWorld(true);
  const v = new THREE.Vector3(...pt).project(cam);
  return {
    x: (v.x * 0.5 + 0.5) * 1080,
    y: (-v.y * 0.5 + 0.5) * 1920,
    z: v.z,
  };
};

for (let f = 0; f < PROOF_FRAMES; f++) {
  const t = f / FPS;
  const cam = camAt(t);
  const dome = evalCannedDomeState(t, 'opening');
  const pour = evalFreshPourState(t, 'opening');

  if (cam.p[1] < 0.7 || cam.p[2] < 2.0) {
    camViolations++;
    console.error(`CAM_VIOLATION frame=${f} p=${cam.p.join(',')}`);
  }

  if (t >= 0.28 && Math.abs(dome.basePos[1] - WORLD.plateSurfaceY) > 0.002) {
    plateSeatViolations++;
    console.error(`DOME_SEAT_VIOLATION frame=${f} baseY=${dome.basePos[1]}`);
  }

  if (pour.puddleR > WORLD.plateRadius * 0.88) {
    puddleBoundViolations++;
    console.error(`PUDDLE_OVERFLOW frame=${f} r=${pour.puddleR.toFixed(3)}`);
  }

  for (let i = 0; i < pour.freshChunks.length; i++) {
    const ch = pour.freshChunks[i];
    const rPlate = Math.hypot(ch.pos[0] - WORLD.freshPlatePos[0], ch.pos[2] - WORLD.freshPlatePos[2]);
    if (ch.pos[1] < WORLD.plateSurfaceY + 0.008) {
      plateSeatViolations++;
      console.error(`CHUNK_SINK frame=${f} idx=${i} y=${ch.pos[1].toFixed(3)}`);
    }
    if (rPlate > WORLD.plateRadius * 0.88 && t > 1.2) {
      puddleBoundViolations++;
      console.error(`CHUNK_OFF_PLATE frame=${f} idx=${i} r=${rPlate.toFixed(3)}`);
    }
  }

  // Verify BOTH dishes fit inside safe width margins across all wide contrast frames (0..118)
  if (f <= 118) {
    const pts: [number, number, number][] = [
      [WORLD.freshPlatePos[0] - WORLD.plateRadius * 0.96, 0.04, WORLD.freshPlatePos[2]],
      [WORLD.cannedPlatePos[0] + WORLD.plateRadius * 0.96, 0.04, WORLD.cannedPlatePos[2]],
    ];
    for (const p of pts) {
      const sp = project(p, cam);
      const m = Math.min(sp.x, 1080 - sp.x, sp.y, 1920 - sp.y);
      if (m < minMarginPx) minMarginPx = m;
      if (sp.x < 18 || sp.x > 1062) {
        marginViolations++;
        console.error(`MARGIN_CLIP frame=${f} px=${sp.x.toFixed(1)} py=${sp.y.toFixed(1)}`);
      }
    }
  }
}

console.log(
  JSON.stringify(
    {
      framesAudited: PROOF_FRAMES,
      camViolations,
      plateSeatViolations,
      puddleBoundViolations,
      marginViolations,
      minPlateEdgeMarginPx: Number(minMarginPx.toFixed(1)),
    },
    null,
    2
  )
);

if (camViolations || plateSeatViolations || puddleBoundViolations || marginViolations) {
  process.exit(1);
}
