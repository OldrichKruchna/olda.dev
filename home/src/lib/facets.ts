// The name OLDA as cut glass. Each letter is a stroke with a raised ridge along its centre,
// split into triangles whose ridge points are nudged a little, so every facet catches light differently.

type Vec2 = [number, number];
type Vec3 = [number, number, number];

export interface Facet {
  points: string;
  normal: Vec3;
}

interface Stroke {
  path: Vec2[];
  closed?: boolean;
  half?: number;
  /** Direction of the cut at open ends. Defaults to square across the stroke. */
  cut?: Vec2;
}

export const WIDTH = 392;
export const HEIGHT = 100;
const HALF = 13;
const FACET_LENGTH = 30;

const shift = (dx: number, path: Vec2[]): Vec2[] => path.map(([x, y]) => [x + dx, y]);

const strokes: Stroke[] = [
  // O
  { closed: true, path: [[35, 13], [61, 13], [83, 35], [83, 65], [61, 87], [35, 87], [13, 65], [13, 35]] },
  // L
  { path: shift(110, [[13, 0], [13, 87], [66, 87]]) },
  // D
  { closed: true, path: shift(190, [[13, 13], [50, 13], [80, 38], [80, 62], [50, 87], [13, 87]]) },
  // A: crossbar first, so the legs cover its ends
  { half: 9, path: shift(292, [[22, 68], [74, 68]]) },
  { cut: [1, 0], path: shift(292, [[10, 100], [37, 13], [59, 13], [86, 100]]) },
];

/** Small seeded generator: the same cut on every build. */
function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

const lerp = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

function facet(a: Vec3, b: Vec3, c: Vec3): Facet {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const length = Math.hypot(n[0], n[1], n[2]) * Math.sign(n[2] || 1);
  return {
    points: [a, b, c].map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' '),
    normal: n.map((k) => Number((k / length).toFixed(3))) as Vec3,
  };
}

function cutStroke({ path, closed = false, half = HALF, cut }: Stroke, rand: () => number): Facet[] {
  const count = path.length;
  const normalOf = (i: number): Vec2 => {
    const [ax, ay] = path[i];
    const [bx, by] = path[(i + 1) % count];
    const length = Math.hypot(bx - ax, by - ay);
    return [-(by - ay) / length, (bx - ax) / length];
  };

  // Outline points on both sides of every corner.
  const corners = path.map((p, i) => {
    const before = closed || i > 0 ? normalOf((i - 1 + count) % count) : null;
    const after = closed || i < count - 1 ? normalOf(i) : null;
    const reference = (after ?? before)!;
    let [mx, my] = before && after ? [before[0] + after[0], before[1] + after[1]] : (cut ?? reference);
    const scale = half / (mx * reference[0] + my * reference[1]);
    mx *= scale;
    my *= scale;
    return {
      left: [p[0] + mx, p[1] + my] as Vec2,
      right: [p[0] - mx, p[1] - my] as Vec2,
      ridge: p,
      end: !(before && after),
    };
  });

  // At an open end the ridge starts a little inside, which leaves a sloped end facet.
  corners.forEach((corner, i) => {
    if (!corner.end) return;
    const neighbour = path[i === 0 ? 1 : i - 1];
    const length = Math.hypot(neighbour[0] - corner.ridge[0], neighbour[1] - corner.ridge[1]);
    corner.ridge = lerp(corner.ridge, neighbour, half / length);
  });

  const height = half * 0.8;
  const lift = () => height * (0.7 + rand() * 0.6);
  const heights = corners.map(lift);
  const flat = (p: Vec2): Vec3 => [p[0], p[1], 0];
  const facets: Facet[] = [];

  for (let i = 0; i < (closed ? count : count - 1); i++) {
    const a = corners[i];
    const j = (i + 1) % count;
    const b = corners[j];
    const length = Math.hypot(b.ridge[0] - a.ridge[0], b.ridge[1] - a.ridge[1]);
    const steps = Math.max(1, Math.round(length / FACET_LENGTH));
    const [nx, ny] = normalOf(i);
    const stations = Array.from({ length: steps + 1 }, (_, s) => {
      const inner = s > 0 && s < steps;
      const t = inner ? (s + (rand() - 0.5) * 0.5) / steps : s / steps;
      const [x, y] = lerp(a.ridge, b.ridge, t);
      const side = inner ? (rand() - 0.5) * half * 0.7 : 0;
      const z = inner ? lift() : heights[s === 0 ? i : j];
      return {
        left: flat(lerp(a.left, b.left, t)),
        right: flat(lerp(a.right, b.right, t)),
        ridge: [x + nx * side, y + ny * side, z] as Vec3,
      };
    });
    for (let s = 0; s < steps; s++) {
      const p = stations[s];
      const q = stations[s + 1];
      facets.push(facet(p.left, q.left, p.ridge), facet(q.left, q.ridge, p.ridge));
      facets.push(facet(p.right, q.right, q.ridge), facet(p.right, q.ridge, p.ridge));
    }
  }
  corners.forEach((corner, i) => {
    if (corner.end) facets.push(facet(flat(corner.left), flat(corner.right), [...corner.ridge, heights[i]]));
  });
  return facets;
}

export function nameFacets(): Facet[] {
  const rand = random(1918);
  return strokes.flatMap((stroke) => cutStroke(stroke, rand));
}

const RAMP: [number, Vec3][] = [
  [0, [24, 23, 20]],
  [0.45, [62, 59, 51]],
  [0.75, [138, 133, 120]],
  [1, [240, 236, 226]],
];
const AMBER: Vec3 = [224, 168, 74];

/** Colour of a facet when the light sits at (x, y), each from -1 to 1 across the name. */
export function shade([nx, ny, nz]: Vec3, x: number, y: number): string {
  const length = Math.hypot(x, y, 0.75);
  const main = Math.max(0, (nx * x + ny * y + nz * 0.75) / length);
  const upper = Math.max(1, RAMP.findIndex(([stop]) => stop >= main));
  const [from, a] = RAMP[upper - 1];
  const [to, b] = RAMP[upper];
  const t = Math.min(1, (main - from) / (to - from));
  // A faint amber light from the opposite side, seen only on facets turned away from the main one.
  const back = Math.max(0, (-nx * x - ny * y + nz * 0.25) / Math.hypot(x, y, 0.25)) ** 5;
  const mix = Math.min(1, back * 1.5);
  const rgb = a.map((k, i) => Math.round((k + (b[i] - k) * t) * (1 - mix) + AMBER[i] * mix));
  return `rgb(${rgb.join(' ')})`;
}
