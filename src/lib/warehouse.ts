// The warehouse series: the films' towns, bills and searches, ported line for line from the films' own check
// script (story/series/warehouse/data/numbers.py in the convex-optimization repo). Every widget computes from here.

export type P = [number, number];

// Piece 1: five towns on one road, at these miles.
export const ROAD = [0, 10, 20, 30, 100];
export const roadBill = (x: number, towns = ROAD) => towns.reduce((s, t) => s + Math.abs(x - t), 0);

// Pieces 2-6: five towns on a map, (miles east, miles north).
export const MAP: P[] = [[0, 45], [5, 20], [5, 15], [80, 50], [100, 45]];
export const dist = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const plain = (p: P) => MAP.reduce((s, t) => s + dist(p, t), 0);
export const CAP = 40; // piece 3: past 40 miles a partner carrier takes the trip for a flat 40
export const capped = (p: P) => MAP.reduce((s, t) => s + Math.min(dist(p, t), CAP), 0);

export const AVERAGE: P = [38, 35];   // the average of the towns: 221.5, said 222
export const CROSSING: P = [5, 45];   // the crossing of the middles: 230.2, said 230

// The best spot has no formula: a search finds it (Weiszfeld steps, as numbers.py).
export function weiszfeld(towns: P[], p?: P): P {
  let q: P = p ?? [towns.reduce((s, t) => s + t[0], 0) / towns.length, towns.reduce((s, t) => s + t[1], 0) / towns.length];
  for (let k = 0; k < 5000; k++) {
    const w = towns.map((t) => 1 / Math.max(dist(q, t), 1e-12));
    const W = w.reduce((a, b) => a + b, 0);
    q = [w.reduce((s, a, i) => s + a * towns[i][0], 0) / W, w.reduce((s, a, i) => s + a * towns[i][1], 0) / W];
  }
  return q;
}
export const BEST = weiszfeld(MAP, AVERAGE); // (12.3, 25.4): 206.8, said 207

// Each town's pull: a unit arrow from the warehouse toward the town. Their sum points where the total drops fastest.
export const pullsAt = (p: P): P[] => MAP.map((t) => { const d = dist(p, t); return d < 1e-9 ? [0, 0] : [(t[0] - p[0]) / d, (t[1] - p[1]) / d]; });
export const sumOf = (v: P[]): P => [v.reduce((s, a) => s + a[0], 0), v.reduce((s, a) => s + a[1], 0)];

// The films' walker: look in 36 directions, step downhill; when no step of this size helps, halve the step.
const DIRS: P[] = Array.from({ length: 36 }, (_, k) => [Math.cos((k * Math.PI) / 18), Math.sin((k * Math.PI) / 18)]);
export function walk(cost: (p: P) => number, p: P, h = 4, hmin = 1e-4): P[] {
  const path: P[] = [p];
  while (h > hmin) {
    let q = p, best = Infinity;
    for (const [dx, dy] of DIRS) { const c: P = [p[0] + dx * h, p[1] + dy * h]; const v = cost(c); if (v < best) { best = v; q = c; } }
    if (best < cost(p) - 1e-12) { p = q; path.push(p); } else h /= 2;
  }
  return path;
}
export const EAST_START: P = [90, 40], WEST_START: P = [20, 30]; // piece 3's two starts

// Piece 5: a lake (open rectangle) in the west of a rectangular county. Building on the shore is fine.
export const COUNTY = { x0: -10, x1: 110, y0: 0, y1: 60 };
export const LAKE = { x0: 8, x1: 40, y0: 10, y1: 40 };
export const inLake = (p: P) => LAKE.x0 < p[0] && p[0] < LAKE.x1 && LAKE.y0 < p[1] && p[1] < LAKE.y1;
const inCounty = (p: P) => COUNTY.x0 <= p[0] && p[0] <= COUNTY.x1 && COUNTY.y0 <= p[1] && p[1] <= COUNTY.y1;
export function walkLand(p: P, s = 8): P[] {
  const path: P[] = [p];
  while (s > 1e-4) {
    let best: P | null = null;
    for (let k = 0; k < 72; k++) {
      const a = (2 * Math.PI * k) / 72, q: P = [p[0] + s * Math.cos(a), p[1] + s * Math.sin(a)];
      if (inLake(q) || !inCounty(q)) continue;
      if (plain(q) < plain(p) - 1e-12 && (best === null || plain(q) < plain(best))) best = q;
    }
    if (best) { p = best; path.push(p); } else s /= 2;
  }
  return path;
}
export const LAKE_EAST_START: P = [90, 30], LAKE_WEST_START: P = [-5, 30];
// The four strips that cover the land (west, north, east, south of the lake); each is a rectangle.
export const STRIPS = [
  { name: 'west', box: [-10, 8, 0, 60] },
  { name: 'north', box: [-10, 110, 40, 60] },
  { name: 'east', box: [40, 110, 0, 60] },
  { name: 'south', box: [-10, 110, 0, 10] },
] as const;
export function walkBox(box: readonly number[]): P[] {
  const [a, b, c, d] = box; let p: P = [(a + b) / 2, (c + d) / 2], s = 8; const path: P[] = [p];
  while (s > 1e-4) {
    let moved = false;
    for (let k = 0; k < 72; k++) {
      const t = (2 * Math.PI * k) / 72, q: P = [Math.min(Math.max(p[0] + s * Math.cos(t), a), b), Math.min(Math.max(p[1] + s * Math.sin(t), c), d)];
      if (plain(q) < plain(p) - 1e-12) { p = q; path.push(p); moved = true; break; }
    }
    if (!moved) s /= 2;
  }
  return path;
}

// Piece 6: two warehouses; each town gets its truck from the nearer one.
export type W2 = [number, number, number, number];
export const two = (w: W2) => MAP.reduce((s, t) => s + Math.min(dist([w[0], w[1]], t), dist([w[2], w[3]], t)), 0);
export const serves = (w: W2) => MAP.map((t) => (dist([w[0], w[1]], t) <= dist([w[2], w[3]], t) ? 0 : 1));
export function walk2(w: W2, s = 8): W2[] {
  const path: W2[] = [w];
  while (s > 1e-3) {
    let best: W2 | null = null;
    for (const j of [0, 2]) for (let k = 0; k < 24; k++) {
      const a = (2 * Math.PI * k) / 24, q = [...w] as W2; q[j] += s * Math.cos(a); q[j + 1] += s * Math.sin(a);
      if (two(q) < two(w) - 1e-12 && (best === null || two(q) < two(best))) best = q;
    }
    if (best) { w = best; path.push(w); } else s /= 2;
  }
  return path;
}
export const CORNER: P = [-10, 0];       // the south-west corner of the county
export const MIDDLE: P = [50, 30];       // the middle of the county
export const SWAP: W2 = [5, 20, 90, 47.5]; // the swap example: a western town, and a spot on the eastern segment

// The fifteen splits of five towns between two warehouses (no empty group; swapped names counted once).
export function splits() {
  const out: { a: number[]; b: number[]; pa: P; pb: P; total: number }[] = [];
  for (let mask = 1; mask < 31; mask++) {
    if (!(mask & 1)) continue; // town 0 always in group a: each split once
    const a = [0, 1, 2, 3, 4].filter((i) => mask & (1 << i)), b = [0, 1, 2, 3, 4].filter((i) => !(mask & (1 << i)));
    if (!b.length) continue;
    const ta = a.map((i) => MAP[i]), tb = b.map((i) => MAP[i]);
    const pa = weiszfeld(ta), pb = weiszfeld(tb);
    out.push({ a, b, pa, pb, total: ta.reduce((s, t) => s + dist(pa, t), 0) + tb.reduce((s, t) => s + dist(pb, t), 0) });
  }
  return out;
}

// Drawing: the county (x -10..110 east, y 0..60 north) on a 680 x 350 canvas.
export const MW = 680, MH = 350;
export const mx = (x: number) => 10 + (x + 10) * 5.5;
export const my = (y: number) => 10 + (60 - y) * 5.5;
export const unx = (px: number) => (px - 10) / 5.5 - 10;
export const uny = (py: number) => 60 - (py - 10) / 5.5;
export const fmt0 = (v: number) => String(Math.round(v));
export const svgEl = (tag: string, attrs: Record<string, string | number>, text?: string) => {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  if (text !== undefined) e.textContent = text;
  return e;
};
// A pointer event's spot on a map svg, in miles.
export function mapPoint(svg: SVGSVGElement, ev: { clientX: number; clientY: number }): P {
  const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
  const q = pt.matrixTransform(svg.getScreenCTM()!.inverse());
  return [Math.min(110, Math.max(-10, unx(q.x))), Math.min(60, Math.max(0, uny(q.y)))];
}

// The base map every map widget draws on: the county's outline, a faint 10-mile grid (no numbers, as the films),
// optionally the lake, and the five towns. Returns layers to draw on top.
export function baseMap(svg: SVGSVGElement, opts: { lake?: boolean; county?: boolean } = {}) {
  svg.setAttribute('viewBox', `0 0 ${MW} ${MH}`);
  svg.replaceChildren();
  const g = (cls: string) => { const e = svgEl('g', { class: cls }); svg.appendChild(e); return e; };
  const ground = g('m-ground');
  ground.appendChild(svgEl('rect', { x: mx(-10), y: my(60), width: mx(110) - mx(-10), height: my(0) - my(60), class: 'm-land' }));
  for (let x = 0; x <= 100; x += 10) ground.appendChild(svgEl('line', { x1: mx(x), x2: mx(x), y1: my(60), y2: my(0), class: 'm-grid' }));
  for (let y = 10; y <= 50; y += 10) ground.appendChild(svgEl('line', { x1: mx(-10), x2: mx(110), y1: my(y), y2: my(y), class: 'm-grid' }));
  if (opts.county) ground.appendChild(svgEl('rect', { x: mx(-10), y: my(60), width: mx(110) - mx(-10), height: my(0) - my(60), class: 'm-county' }));
  if (opts.lake) {
    ground.appendChild(svgEl('rect', { x: mx(LAKE.x0), y: my(LAKE.y1), width: mx(LAKE.x1) - mx(LAKE.x0), height: my(LAKE.y0) - my(LAKE.y1), class: 'm-lake' }));
    ground.appendChild(svgEl('text', { x: (mx(LAKE.x0) + mx(LAKE.x1)) / 2, y: (my(LAKE.y0) + my(LAKE.y1)) / 2 + 5, 'text-anchor': 'middle', class: 'm-lake-t' }, 'lake'));
  }
  const under = g('m-under'), legs = g('m-legs'), towns = g('m-towns'), over = g('m-over');
  MAP.forEach((t) => towns.appendChild(svgEl('circle', { cx: mx(t[0]), cy: my(t[1]), r: 7, class: 'm-town' })));
  return { under, legs, towns, over };
}
export const pinEl = (p: P, cls = 'm-pin', label?: string, dy = -14, dx = 0) => {
  const g = svgEl('g', { class: cls, transform: `translate(${mx(p[0])} ${my(p[1])})` });
  g.appendChild(svgEl('circle', { r: 7.5 }));
  if (label !== undefined) g.appendChild(svgEl('text', { x: dx, y: dy, 'text-anchor': dx < 0 ? 'end' : dx > 0 ? 'start' : 'middle' }, label));
  return g;
};
export const lineEl = (a: P, b: P, cls: string) => svgEl('line', { x1: mx(a[0]), y1: my(a[1]), x2: mx(b[0]), y2: my(b[1]), class: cls });
export const pathEl = (pts: P[], cls: string) => svgEl('path', { d: pts.map((p, i) => `${i ? 'L' : 'M'} ${mx(p[0]).toFixed(1)} ${my(p[1]).toFixed(1)}`).join(' '), class: cls });
// Piece 3's two stops on the capped bill (from the east: 141; from the west: 110), computed once.
let _stops: { east: P; west: P } | null = null;
export function EAST_STOP_OF() {
  if (!_stops) { const e = walk(capped, EAST_START), w = walk(capped, WEST_START); _stops = { east: e[e.length - 1], west: w[w.length - 1] }; }
  return _stops;
}
