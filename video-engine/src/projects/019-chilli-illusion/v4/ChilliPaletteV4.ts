/**
 * Shared UnknownEnergy visual tokens and deterministic retiming curve
 * for 019-chilli-illusion (v4).
 */
export const CHILLI_V4_PALETTE = {
  // Kitchen & Wordmark scrim (017-bread-rising + 010-popcorn top legibility)
  topScrim: '#041a2c',
  wallLight: '#2a6e72',
  wallMid: '#144454',
  wallDeep: '#091f30',
  sunShaft: '#ffe29c',
  oakLight: '#995e3a',
  oakMid: '#764328',
  oakDeep: '#4a2617',

  // Saucer & Faceted Ice (014-soda double-rim speculars)
  plateRim: '#e9f6fb',
  plateMid: '#bdd9e6',
  plateShadow: '#7aa0b5',
  iceTop: '#e8fcff',
  iceMid: '#9fe7f5',
  iceDeep: '#4aa3c2',
  iceRim: '#ffffff',

  // Canon Hero Chilli (017 red jewel shading + cool cyan bottom bounce)
  chilliHighlight: '#ffbc69',
  chilliBright: '#f3441e',
  chilliCore: '#b10a1f',
  chilliDeep: '#350914',
  chilliFrostBounce: '#82edff',
  stemBright: '#9ed952',
  stemMid: '#3c7d29',
  stemDeep: '#173d16',
  pithLight: '#fff0d4',
  pithMid: '#efba7d',
  seedBright: '#ffe496',
  seedDeep: '#cf8934',

  // Young Boy Rig (016-brain-freeze-v2 Kid DNA)
  skinLight: '#ffe2af',
  skinMid: '#f6a167',
  skinShade: '#bb4c3e',
  skinDeep: '#8c312e',
  cheekBlush: '#f26a56',
  hairLight: '#693449',
  hairMid: '#321e39',
  hairDeep: '#181632',
  irisLight: '#6ab8af',
  irisMid: '#1c545e',
  irisDeep: '#172337',
  shirtHighlight: '#ffb95e',
  shirtBright: '#fa6339',
  shirtMid: '#ae2440',
  shirtDeep: '#371938',
  shirtCollar: '#ffd088',
  mouthInterior: '#4a1324',
  tongue: '#eb7882',

  // Scientific Cutaway & Neural Palette (010 / 012 / 014 / 016)
  bioBgTop: '#163f52',
  bioBgDeep: '#061124',
  heatBgTop: '#3e231c',
  lipidHeadLight: '#ffd29d',
  lipidHeadDeep: '#c86c3d',
  trpv1Light: '#d1ffff',
  trpv1Mid: '#4ec2ba',
  trpv1Deep: '#196672',
  trpv1Shadow: '#0d2e42',
  capsaicinBright: '#ffe8a1',
  capsaicinMid: '#ff9830',
  capsaicinDeep: '#b83b14',
  amberAlert: '#ffad4d',
  coldAccent: '#7be8ff',
} as const;

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * clamp01(t);

export const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp01((x - edge0) / Math.max(1e-6, edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export interface ArmIKResult {
  shoulder: readonly [number, number];
  elbow: readonly [number, number];
  wrist: readonly [number, number];
  upperAngleDeg: number;
  foreAngleDeg: number;
}

/**
 * Exact 2-link planar IK solver keeping shoulder -> elbow -> wrist locked
 * without floating tubes or length stretch (REPORT.md coordinate discipline).
 */
export function solveArm2Link(
  shoulder: readonly [number, number],
  targetWrist: readonly [number, number],
  upperLen: number,
  foreLen: number,
  bendSign: 1 | -1,
): ArmIKResult {
  const dx = targetWrist[0] - shoulder[0];
  const dy = targetWrist[1] - shoulder[1];
  const rawDist = Math.hypot(dx, dy);
  const minDist = Math.abs(upperLen - foreLen) + 6;
  const maxDist = upperLen + foreLen - 4;
  const dist = Math.max(minDist, Math.min(maxDist, rawDist));
  const ux = rawDist > 1e-4 ? dx / rawDist : 0;
  const uy = rawDist > 1e-4 ? dy / rawDist : 1;
  const clampedWrist: readonly [number, number] = [
    shoulder[0] + ux * dist,
    shoulder[1] + uy * dist,
  ];
  const baseAngle = Math.atan2(uy, ux);
  const cosA = Math.max(
    -1,
    Math.min(1, (upperLen * upperLen + dist * dist - foreLen * foreLen) / (2 * upperLen * dist)),
  );
  const angleOffset = Math.acos(cosA) * bendSign;
  const upperAngle = baseAngle + angleOffset;
  const elbow: readonly [number, number] = [
    shoulder[0] + Math.cos(upperAngle) * upperLen,
    shoulder[1] + Math.sin(upperAngle) * upperLen,
  ];
  const foreAngle = Math.atan2(clampedWrist[1] - elbow[1], clampedWrist[0] - elbow[0]);
  return {
    shoulder,
    elbow,
    wrist: clampedWrist,
    upperAngleDeg: (upperAngle * 180) / Math.PI,
    foreAngleDeg: (foreAngle * 180) / Math.PI,
  };
}
