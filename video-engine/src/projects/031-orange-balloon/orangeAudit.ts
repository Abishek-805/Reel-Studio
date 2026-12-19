/**
 * Offline geometry, touch-free separation gap, camera clearance & safe margin audit
 * across all 144 frames of OrangeBalloonV1Proof AND all 840 frames of OrangeBalloonV1YouTube.
 */
import * as THREE from 'three';
import {
  camAt,
  camAtFilm,
  FPS,
  IMPACT_WORLD,
  PROOF_CAM_KEYS,
  PROOF_FRAMES,
  shotAt,
  TOTAL_FRAMES,
  WORLD,
} from './cues';

let camViolations = 0;
let contactViolations = 0;
let marginViolations = 0;
let minMarginPx = Infinity;

const peelBalloonGap = Math.hypot(
  WORLD.peelPos[0] + 0.24 - (WORLD.balloonBasePos[0] - WORLD.balloonMaxR),
  WORLD.peelPos[2] - WORLD.balloonBasePos[2]
);
if (peelBalloonGap < 0.22) {
  contactViolations++;
}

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
  const cam = camAt(t, PROOF_CAM_KEYS);

  if (cam.p[1] < 0.35 || cam.p[2] < 0.85) {
    camViolations++;
    console.error(`PROOF_CAM_VIOLATION frame=${f} p=${cam.p.join(',')}`);
  }

  const pts: [number, number, number][] = [
    [WORLD.peelPos[0] - 0.22, 0.18, WORLD.peelPos[2]],
    [WORLD.balloonBasePos[0] + WORLD.balloonMaxR * 0.94, WORLD.balloonWaistY, WORLD.balloonBasePos[2]],
    [WORLD.balloonBasePos[0], WORLD.balloonHeight, WORLD.balloonBasePos[2]],
  ];

  for (const p of pts) {
    const sp = project(p, cam);
    const m = Math.min(sp.x, 1080 - sp.x, sp.y, 1920 - sp.y);
    if (m < minMarginPx) minMarginPx = m;
    if (sp.x < 36 || sp.x > 1044 || sp.y < 180 || sp.y > 1420) {
      marginViolations++;
      console.error(`PROOF_MARGIN_VIOLATION frame=${f} px=${sp.x.toFixed(1)} py=${sp.y.toFixed(1)}`);
    }
  }
}

let labelTargetScreen: { x: number; y: number } | null = null;
for (let f = 0; f < TOTAL_FRAMES; f++) {
  const t = f / FPS;
  const s = shotAt(t);
  const cam = camAtFilm(t);

  if (cam.p[1] < 0.35 || cam.p[2] < 0.82) {
    camViolations++;
    console.error(`FILM_CAM_VIOLATION frame=${f} shot=${s} p=${cam.p.join(',')}`);
  }

  if (f === 360) {
    const sp = project(IMPACT_WORLD, cam);
    labelTargetScreen = { x: Number(sp.x.toFixed(1)), y: Number(sp.y.toFixed(1)) };
  }

  if (s === 1 || s === 5) {
    const isIntactBalloon = s === 1 && t <= WORLD.handoffS;
    const pts: [number, number, number][] = [
      [WORLD.peelPos[0] - 0.22, 0.18, WORLD.peelPos[2]],
      isIntactBalloon
        ? [WORLD.balloonBasePos[0] + WORLD.balloonMaxR * 0.94, WORLD.balloonWaistY, WORLD.balloonBasePos[2]]
        : [WORLD.balloonBasePos[0] + 0.18, 0.04, WORLD.balloonBasePos[2]],
      isIntactBalloon
        ? [WORLD.balloonBasePos[0], WORLD.balloonHeight, WORLD.balloonBasePos[2]]
        : [WORLD.balloonBasePos[0], 0.05, WORLD.balloonBasePos[2]],
    ];
    for (const p of pts) {
      const sp = project(p, cam);
      const m = Math.min(sp.x, 1080 - sp.x, sp.y, 1920 - sp.y);
      if (m < minMarginPx) minMarginPx = m;
      if (sp.x < 36 || sp.x > 1044 || sp.y < 180 || sp.y > 1420) {
        marginViolations++;
        console.error(`FILM_MARGIN_VIOLATION frame=${f} shot=${s} px=${sp.x.toFixed(1)} py=${sp.y.toFixed(1)}`);
      }
    }
  }
}

console.log(
  JSON.stringify(
    {
      proofFramesAudited: PROOF_FRAMES,
      filmFramesAudited: TOTAL_FRAMES,
      camViolations,
      contactViolations,
      marginViolations,
      peelToBalloonGapUnits: Number(peelBalloonGap.toFixed(3)),
      minSafeMarginPx: Number(minMarginPx.toFixed(1)),
      shot3LimoneneTargetScreenF360: labelTargetScreen,
    },
    null,
    2
  )
);

if (camViolations || contactViolations || marginViolations) {
  process.exit(1);
}
