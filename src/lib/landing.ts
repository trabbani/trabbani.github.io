// The landing film's toy, exactly as the film defines it (prod-sx/films/cs1/data.py and film.py).
// A push is an arrow T = (sideways, up) in fractions of the engine's full push; + sideways = toward the ship.
// The numbers and the searches' paths come from src/data/landing.json (exported from the film's data.py).
import D from '../data/landing.json';
export const DATA = D as any;

export const FLOOR = 0.45;          // the toy's lowest setting
export const WANT = [0.5, 0.25];    // the target push
export const SLAB = 0.3;            // the slab: sideways within 30 % either way
export const WEDGE = 60;            // the tilt rule: at most 60 degrees from straight up
export const KEYS = ['A', 'B', 'C', 'D', 'E'] as const;
// The film's start colours (on its dark glass) and a darker twin of each for the light page.
export const START_GLOW: Record<string, string> = { A: '#ff8fb1', B: '#b79cff', C: '#66d4ff', D: '#9ff07a', E: '#ffcf5a' };
export const START_INK: Record<string, string> = { A: '#c92a62', B: '#6a4fc9', C: '#1688c4', D: '#3a8a26', E: '#b67800' };

export const len = (T: number[]) => Math.hypot(T[0], T[1]);
export const tilt = (T: number[]) => (Math.atan2(T[0], T[1]) * 180) / Math.PI;
export const polar = (deg: number, r: number) => [r * Math.sin((deg * Math.PI) / 180), r * Math.cos((deg * Math.PI) / 180)];
// points = 50 x |T| + 100 x [(sideways - .50)^2 + 10 x (up - .25)^2]
export const miss = (T: number[]) => 100 * ((T[0] - WANT[0]) ** 2 + 10 * (T[1] - WANT[1]) ** 2);
export const cost = (T: number[]) => 50 * len(T) + miss(T);

const tiltOk = (T: number[]) => len(T) < 1e-9 || Math.abs(tilt(T)) <= WEDGE + 1e-9;
// The sets of allowed pushes, as the film draws them (the slab, wedge and half-plane are cut at the panel's edge, 1.12).
export const inside: Record<string, (T: number[]) => boolean> = {
  disc: (T) => len(T) <= 1 + 1e-9,
  ring: (T) => len(T) >= FLOOR - 1e-9 && len(T) <= 1 + 1e-9,
  slab: (T) => Math.abs(T[0]) <= SLAB + 1e-9 && Math.abs(T[1]) <= 1.12,
  half: (T) => T[1] >= -1e-9 && Math.abs(T[0]) <= 1.12,
  wedge: (T) => tiltOk(T) && len(T) <= 1.12,
  slice: (T) => tiltOk(T) && len(T) <= 1 + 1e-9,
  crescent: (T) => len(T) <= 0.8 && Math.hypot(T[0] - 0.32, T[1] - 0.12) > 0.62,
  blobs: (T) => Math.hypot(T[0] + 0.45, T[1] - 0.1) <= 0.32 || Math.hypot(T[0] - 0.45, T[1] + 0.05) <= 0.32,
};

// The push plane drawn as SVG: centre (C, C), full push = R pixels; up is up.
export const plane = (C = 300, R = 240) => ({
  C, R,
  x: (s: number) => C + s * R,
  y: (u: number) => C - u * R,
  pt: (T: number[]) => `${(C + T[0] * R).toFixed(1)} ${(C - T[1] * R).toFixed(1)}`,
});
const circ = (P: ReturnType<typeof plane>, r: number, a0 = 0, a1 = 360, n = 180) => {
  const out: string[] = [];
  for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; out.push(P.pt(polar(a, r))); }
  return out;
};
// SVG path for each set, on plane P (even-odd fill for the ring and the crescent).
export function regionPath(kind: string, P = plane()): string {
  const loop = (pts: string[]) => `M ${pts.join(' L ')} Z`;
  const ext = 1.12;
  switch (kind) {
    case 'disc': return loop(circ(P, 1));
    case 'ring': return loop(circ(P, 1)) + ' ' + loop(circ(P, FLOOR).reverse());
    case 'hole': return loop(circ(P, FLOOR));
    case 'slab': return loop([P.pt([-SLAB, ext]), P.pt([SLAB, ext]), P.pt([SLAB, -ext]), P.pt([-SLAB, -ext])]);
    case 'half': return loop([P.pt([-ext, 0]), P.pt([-ext, ext]), P.pt([ext, ext]), P.pt([ext, 0])]);
    case 'wedge': return loop([P.pt([0, 0]), ...circ(P, ext, -WEDGE, WEDGE, 60)]);
    case 'slice': return loop([P.pt([0, 0]), ...circ(P, 1, -WEDGE, WEDGE, 60)]);
    case 'crescent': {
      // the disc of radius .8 minus the bite (centre (.32, .12), radius .62): the outer arc outside the bite, then the
      // bite's arc inside the disc, walked back
      const N = 1440, bc = [0.32, 0.12], br = 0.62;
      const ang = (i: number) => (2 * Math.PI * i) / N;
      const onOuter = (i: number) => [0.8 * Math.cos(ang(i)), 0.8 * Math.sin(ang(i))];
      const onBite = (i: number) => [bc[0] + br * Math.cos(ang(i)), bc[1] + br * Math.sin(ang(i))];
      const outKeep = (i: number) => Math.hypot(onOuter(i)[0] - bc[0], onOuter(i)[1] - bc[1]) > br;
      const biteKeep = (i: number) => len(onBite(i)) <= 0.8;
      const arc = (keep: (i: number) => boolean, at: (i: number) => number[]) => {
        let s = 0; while (keep(s)) s++; while (!keep(s % N)) s++;     // first kept index after a gap
        const pts: number[][] = []; for (let k = 0; k < N && keep((s + k) % N); k++) pts.push(at((s + k) % N));
        return pts;
      };
      const outer = arc(outKeep, onOuter), bite = arc(biteKeep, onBite).reverse();
      return loop([...outer, ...bite].map((p) => P.pt(p)));
    }
    case 'blobs': {
      const b = (cx: number, cy: number) => { const p: string[] = []; for (let i = 0; i <= 120; i++) { const a = (2 * Math.PI * i) / 120; p.push(P.pt([cx + 0.32 * Math.sin(a), cy + 0.32 * Math.cos(a)])); } return loop(p); };
      return b(-0.45, 0.1) + ' ' + b(0.45, -0.05);
    }
  }
  return '';
}
// The crescent's visible region is the disc of radius .8 minus the bite: clip the bite to the disc when drawing.
export const pathOf = (pts: number[][], P = plane()) => pts.map((p, i) => `${i ? 'L' : 'M'} ${P.pt(p)}`).join(' ');
