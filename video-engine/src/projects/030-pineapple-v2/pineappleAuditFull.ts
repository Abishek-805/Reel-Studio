/**
 * Full 744-frame story + 78-frame ending spatial, plate-seat, margin, and camera clearance audit
 * for 030-pineapple v2 (`PineappleV2YouTube` & `PineappleV2Follow`).
 */
import * as THREE from 'three';
import { camAt, FILM_CAM_KEYS, FPS, STORY_FRAMES, TOTAL_FRAMES, WORLD } from './cues';
import { stageAtTime } from './FilmScene';
import { evalCannedDomeState, evalFreshPourState } from './GelatinPhysics';

let camViolations = 0;
let plateSeatViolations = 0;
let puddleBoundViolations = 0;
let marginViolations = 0;
let minMarginPx = Infinity;

const plateDist = Math.hypot(
  WORLD.freshPlatePos[0] - WORLD.cannedPlatePos[0],
  WORLD.freshPlatePos[2] - WORLD.cannedPlatePos[2]
);
const platePairOverlap = plateDist < WORLD.plateRadius * 2 ? 1 : 0;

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

for (let f = 0; f < TOTAL_FRAMES; f++) {
  const t = Math.min(f, STORY_FRAMES - 1) / FPS;
  const cam = camAt(t, FILM_CAM_KEYS);
  const stage = stageAtTime(t);

  if (stage === 'opening' || stage === 'ending') {
    const mode = stage === 'opening' ? 'opening' : 'ending';
    const localT = stage === 'opening' ? t : t - 20.133;
    const dome = evalCannedDomeState(localT, mode);
    const pour = evalFreshPourState(localT, mode);

    if (cam.p[1] < 0.7 || cam.p[2] < 1.8) {
      camViolations++;
      console.error(`TABLE_CAM_VIOLATION frame=${f} p=${cam.p.join(',')}`);
    }
    if ((mode === 'ending' || localT >= 0.28) && Math.abs(dome.basePos[1] - WORLD.plateSurfaceY) > 0.002) {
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
      if (rPlate > WORLD.plateRadius * 0.88 && (mode === 'ending' || localT > 1.2)) {
        puddleBoundViolations++;
        console.error(`CHUNK_OFF_PLATE frame=${f} idx=${i} r=${rPlate.toFixed(3)}`);
      }
    }

    // Wide tabletop framing checks across opening before pineapple push (f0..90) & full payoff (f605..821)
    if (f <= 90 || f >= 605) {
      const pts: [number, number, number][] = [
        [WORLD.freshPlatePos[0] - WORLD.plateRadius * 0.96, 0.04, WORLD.freshPlatePos[2]],
        [WORLD.cannedPlatePos[0] + WORLD.plateRadius * 0.96, 0.04, WORLD.cannedPlatePos[2]],
      ];
      for (const p of pts) {
        const sp = project(p, cam);
        const m = Math.min(sp.x, 1080 - sp.x, sp.y, 1920 - sp.y);
        if (m < minMarginPx) minMarginPx = m;
        if (sp.x < 16 || sp.x > 1064) {
          marginViolations++;
          console.error(`MARGIN_CLIP frame=${f} px=${sp.x.toFixed(1)} py=${sp.y.toFixed(1)}`);
        }
      }
    }
  } else {
    // Micro stages Shots 02..05 must maintain healthy near-clip clearance (> 1.8u)
    if (cam.fd < 1.8 || cam.p[2] < 1.8) {
      camViolations++;
      console.error(`MICRO_CAM_VIOLATION frame=${f} fd=${cam.fd.toFixed(2)}`);
    }
  }
}

console.log(
  JSON.stringify(
    {
      framesAudited: TOTAL_FRAMES,
      camViolations,
      plateSeatViolations,
      puddleBoundViolations,
      marginViolations,
      platePairOverlap,
      platePairDistance: Number(plateDist.toFixed(3)),
      minPlateEdgeMarginPx: Number(minMarginPx.toFixed(1)),
    },
    null,
    2
  )
);

if (camViolations || plateSeatViolations || puddleBoundViolations || marginViolations || platePairOverlap) {
  process.exit(1);
}
