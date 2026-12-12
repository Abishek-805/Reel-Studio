// Frame units, relative to a spoken accent or a shot boundary.
// The curve belongs to the outgoing segment. Build once outside React render.
const curves = {
  hold: () => 0,
  linear: (t: number) => t,
  accelerate: (t: number) => t * t,
  brake: (t: number) => 1 - (1 - t) ** 3,
  smooth: (t: number) => t * t * (3 - 2 * t),
};

type Key = readonly [frame: number, value: number, outgoing?: keyof typeof curves];

export const poseTrack = (keys: readonly Key[]) => {
  if (!keys.length || keys.some(([f, v], i) =>
    !Number.isFinite(f) || !Number.isFinite(v) || (i > 0 && keys[i - 1][0] >= f))) {
    throw new Error("Use finite pose values and strictly increasing frame numbers");
  }
  return (frame: number): number => {
    if (frame <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [end, to] = keys[i];
      if (frame < end) {
        const [start, from, curve = "smooth"] = keys[i - 1];
        const t = (frame - start) / (end - start);
        return from + (to - from) * curves[curve](t);
      }
    }
    return keys[keys.length - 1][1];
  };
};

// Quadratic Bezier for a free trajectory. For joints use rotation about the socket.
type Point = readonly [number, number];
export const arcPoint = (from: Point, control: Point, to: Point, progress: number): Point => {
  const t = Math.min(1, Math.max(0, progress));
  const axis = (i: number) =>
    (1 - t) ** 2 * from[i] + 2 * (1 - t) * t * control[i] + t ** 2 * to[i];
  return [axis(0), axis(1)];
};
