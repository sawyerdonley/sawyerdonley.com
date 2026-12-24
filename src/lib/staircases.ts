/**
 * The first family of n-page book inequalities (L. Csirmaz, "Book inequalities",
 * arXiv:1312.6490v3, Definition 8), used for the drawings on this site.
 *
 * A staircase S is a downward-closed set of cells (k, l) with k, l >= 0 and
 * k + l <= n - 2. There are Catalan(n) of them, counting the empty one. Each gives
 *
 *   x[abcd] + (a,b|c) + y C + z D >= 0
 *
 * where (x, y, z) sums binom(k+l, k) * (1, k+1, l) over the cells of S,
 * C = (a,c|b) + (b,c|a) and D = (a,d|b) + (b,d|a).
 *
 * The plate fixes [abcd] = -1 and (a,b|c) = t, which leaves the line
 * y C + z D = x - t for each staircase, with C across and D up.
 */
export interface Staircase {
  /** rows[l] is the number of cells in row l. */
  rows: number[];
  x: number;
  y: number;
  z: number;
  /** Smallest n for which this staircase appears. */
  level: number;
}

/** Range of C and D shown on the plate. */
export const VIEW = { C: 0.72, D: 0.86 };

export function binom(n: number, k: number): number {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}

/** Every non-empty staircase for n-page books, in lexicographic order. */
export function staircases(n: number): Staircase[] {
  const depth = n - 1;
  const out: Staircase[] = [];
  const build = (rows: number[]) => {
    const l = rows.length;
    if (l === depth) {
      if (rows[0] > 0) out.push(measure(rows));
      return;
    }
    const max = Math.min(l ? rows[l - 1] : depth, depth - l);
    for (let w = 0; w <= max; w++) build([...rows, w]);
  };
  build([]);
  return out;
}

function measure(all: number[]): Staircase {
  const rows = all.filter((w) => w > 0);
  let x = 0;
  let y = 0;
  let z = 0;
  let level = 2;
  rows.forEach((w, l) => {
    for (let k = 0; k < w; k++) {
      const b = binom(k + l, k);
      x += b;
      y += b * (k + 1);
      z += b * l;
    }
    level = Math.max(level, w - 1 + l + 2);
  });
  return { rows, x, y, z, level };
}

/** Path data for one line in a 1000 x 1000 box, or '' when it misses the view. */
export function linePath(s: Staircase, t: number): string {
  const c = s.x - t;
  if (c <= 0) return '';
  const { C, D } = VIEW;
  const point = (u: number, v: number) => `${Math.round((u / C) * 10000) / 10} ${Math.round((1 - v / D) * 10000) / 10}`;
  const ends: string[] = [];
  if (c / s.y <= C) ends.push(point(c / s.y, 0));
  else if (s.z > 0) {
    const d = (c - s.y * C) / s.z;
    if (d <= D) ends.push(point(C, d));
  }
  if (s.z > 0 && c / s.z <= D) ends.push(point(0, c / s.z));
  else {
    const u = (c - s.z * D) / s.y;
    if (u <= C) ends.push(point(u, D));
  }
  return ends.length === 2 ? `M${ends[0]}L${ends[1]}` : '';
}

/** Cells of a staircase with their binomial weights. */
export function cells(s: Staircase) {
  return s.rows.flatMap((w, l) => Array.from({ length: w }, (_, k) => ({ k, l, weight: binom(k + l, k) })));
}

/** Outline of the full triangle for n pages, in the 132 x 132 drawing box. */
export function outline(n: number): string {
  const depth = n - 1;
  const size = 22;
  let d = `M0 132V${132 - depth * size}`;
  for (let i = 1; i <= depth; i++) d += `H${i * size}V${132 - (depth - i) * size}`;
  return `${d}Z`;
}
