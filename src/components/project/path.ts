/** The path down a project page, worked out from where the stops really are. */

export type Box = { left: number; top: number; width: number; height: number };
type Point = [number, number];
/** start, two handles, end */
type Curve = [Point, Point, Point, Point];
/** A point on the path, and how far along it is. */
export type Sample = { x: number; y: number; far: number };

/** Where the path begins, below the title. */
export const PATH_TOP = 22;

/**
 * Down from the top left, behind the toy, then swinging out to the outer edge
 * under each stop and ending in the middle, at the "Next stop" link.
 * `edge` is how close to the sides it may get.
 */
export function buildPath(
  size: { width: number; height: number },
  toy: Box,
  stops: (Box & { side: string })[],
  edge: number,
) {
  const { width, height } = size;
  const left = Math.max(edge, width * 0.1);
  const right = width - left;

  const start: Point = [Math.max(edge, width * 0.08), PATH_TOP];
  const out: Point = [right, toy.top + toy.height * 0.92];
  const drop = out[1] - start[1];
  const bend: Point = [width * 0.2, start[1] + drop * 0.46];

  const curves: Curve[] = [
    [start, [start[0], start[1] + drop * 0.22], [width * 0.1, start[1] + drop * 0.394], bend],
    [bend, [width * 0.5, start[1] + drop * 0.66], [right, start[1] + drop * 0.66], out],
  ];
  let at = out;
  for (const s of stops) {
    const to: Point = [s.side === "left" ? left : right, s.top + s.height * 0.85];
    const dy = to[1] - at[1];
    curves.push([at, [at[0], at[1] + dy * 0.59], [to[0], to[1] - dy * 0.65], to]);
    at = to;
  }
  const dy = height - at[1];
  curves.push([
    at,
    [at[0], at[1] + dy * 0.5],
    [width * (at[0] > width / 2 ? 0.6 : 0.4), at[1] + dy * 0.7],
    [width * 0.5, height],
  ]);

  const n = (v: number) => v.toFixed(1);
  const d =
    `M${n(start[0])} ${n(start[1])}` + curves.map(([, a, b, c]) => `C${[...a, ...b, ...c].map(n).join(" ")}`).join("");
  return { d, samples: sample(curves) };
}

/** Points along the path every few pixels, so scrolling never has to measure the SVG. */
function sample(curves: Curve[]) {
  const steps = 60;
  const points: Sample[] = [{ x: curves[0][0][0], y: curves[0][0][1], far: 0 }];
  for (const [a, b, c, d] of curves) {
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      const on = (k: 0 | 1) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
      const last = points[points.length - 1];
      const x = on(0);
      const y = on(1);
      points.push({ x, y, far: last.far + Math.hypot(x - last.x, y - last.y) });
    }
  }
  return points;
}

/** The point on the path at a given height. The path only ever goes down. */
export function pointAt(samples: Sample[], y: number): Sample {
  let lo = 0;
  let hi = samples.length - 1;
  if (y <= samples[0].y) return samples[0];
  if (y >= samples[hi].y) return samples[hi];
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].y < y) lo = mid;
    else hi = mid;
  }
  const a = samples[lo];
  const b = samples[hi];
  const t = (y - a.y) / (b.y - a.y || 1);
  return { x: a.x + (b.x - a.x) * t, y, far: a.far + (b.far - a.far) * t };
}
