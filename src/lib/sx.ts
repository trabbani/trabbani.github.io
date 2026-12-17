// The landing series (five films, prod-sx): the same toy as src/lib/landing.ts, with the series' own extra numbers
// (story/series/spacex/data/numbers.py and prod-sx/films/sx1/data.py). Nothing here is new: each constant is one the
// films draw or say.
import { DATA, WANT, FLOOR, len, tilt, miss, cost, plane } from './landing';
export { DATA, WANT, FLOOR, len, tilt, miss, cost, plane };

export const R = (x: number) => Math.floor(x + 0.5);           // round half up, as the films say numbers
export const fuel = (T: number[]) => 50 * len(T);               // a full push burns 50 points, in proportion
export const sideMiss = (T: number[]) => 100 * (T[0] - WANT[0]) ** 2;       // (sideways miss in tens of %) times itself
export const upMiss = (T: number[]) => 1000 * (T[1] - WANT[1]) ** 2;        // ten times (up miss in tens of %) times itself
export const BEST = DATA.best.disc as number[];                 // the disc's best: 38 %, 52 degrees, 23 points
export const RIGHT = DATA.best.right as number[];               // the ring's best: 45 %, 57 degrees, 24 points
export const LEFT = DATA.best.left as number[];                 // the ring's trap: 45 %, 40 degrees away, 94 points
export const WEAK_WANT = [0.2, 0.1];                            // piece 5: a target push weaker than the lowest setting
export const MISS_CHECK = [[0.5, 0.25], [0.1, 0.25]];           // piece 2: misses of 0 and 40 % sideways, same up part
export const HUMP_TILT = -21.56887;                             // piece 3: the top of the bill's climb along the hole's edge
// piece 5: the loosened bill, fuel on the throttle g
export const cost3 = (T: number[], g: number) => 50 * g + miss(T);
// the five starts, ordered by their tilt (A -75, B -35, C -5, D 30, E 75 degrees from straight up; + = toward the ship).
// The films draw no letters on them, so neither do we: each is its colour and its lean.
export const KEYS = ['A', 'B', 'C', 'D', 'E'] as const;
export const INK: Record<string, string> = { A: '#c92a62', B: '#6a4fc9', C: '#1688c4', D: '#3a8a26', E: '#b67800' };
export const GLOW: Record<string, string> = { A: '#ff8fb1', B: '#b79cff', C: '#66d4ff', D: '#9ff07a', E: '#ffcf5a' };
export const lean = (deg: number) => `${Math.abs(deg)}° ${deg >= 0 ? 'toward' : 'away from'} the ship`;
export const star = (cx: number, cy: number, r = 13) => {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.42 : r, a = (Math.PI * i) / 5 - Math.PI / 2; p.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`); }
  return `M ${p.join(' L ')} Z`;
};
// an arrowhead at (tx, ty) pointing away from (ox, oy)
export const head = (ox: number, oy: number, tx: number, ty: number, s = 14) => {
  const L = Math.hypot(tx - ox, ty - oy) || 1, ux = (tx - ox) / L, uy = (ty - oy) / L;
  return `M ${tx + 2 * ux} ${ty + 2 * uy} L ${tx - s * ux - s * 0.5 * uy} ${ty - s * uy + s * 0.5 * ux} L ${tx - s * ux + s * 0.5 * uy} ${ty - s * uy - s * 0.5 * ux} Z`;
};
// the shaded disc ("darker means fewer points"), drawn into a canvas and returned as a data URL (client only)
export function shadeDisc(px = 300, f: (T: number[]) => number = cost, lo = 23, hi = 160, ring = false): string {
  const c = document.createElement('canvas'); c.width = c.height = px;
  const g = c.getContext('2d')!, img = g.createImageData(px, px);
  for (let j = 0; j < px; j++) for (let i = 0; i < px; i++) {
    const T = [(2 * (i + 0.5)) / px - 1, 1 - (2 * (j + 0.5)) / px], r = len(T), k = 4 * (j * px + i);
    if (r > 1 || (ring && r < FLOOR)) { img.data[k + 3] = 0; continue; }
    const u = Math.min(1, Math.max(0, (Math.log(f(T)) - Math.log(lo)) / (Math.log(hi) - Math.log(lo))));
    // light where the bill is high, deep blue where it is low
    img.data[k] = 18 + 214 * u; img.data[k + 1] = 40 + 196 * u; img.data[k + 2] = 120 + 128 * u; img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c.toDataURL();
}
