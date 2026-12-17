// A series is a few posts that work through one problem: the first poses it, the next ones solve it.
// Posts join a series with `series: <slug>` and `part: <n>` in their front matter.
// A series page lists only the parts that are published.
export type Series = { slug: string; name: string; topic: string; question: string; about: string; status: 'ongoing' | 'complete' };
export const SERIES: Series[] = [
  {
    slug: 'warehouse',
    name: 'The warehouse problem',
    topic: 'convex-optimization',
    question: 'Where should a warehouse go so its trucks drive the fewest miles?',
    about: 'A warehouse stays put for years, and trucks leave it every single day, so where should Amazon build one? Six short films. 1: on a road, the middle town, because every town gets one vote. 2: on a map, where the pulls cancel; no formula, so a search. 3: a search can stop, sure of itself, and be wrong, when the bill has two valleys; the string test and convex functions. 4: why a stop in a bowl can be trusted, and why the plain bill is a bowl. 5: a lake we may not build in; the road test and convex sets. 6: two warehouses break the bowl; fifteen splits bring the guarantee back.',
    status: 'complete',
  },
  {
    slug: 'landing',
    name: 'The landing problem',
    topic: 'convex-optimization',
    question: 'How does a computer find the best landing plan fast, and know it\'s the best?',
    about: 'A booster lands on a ship, and a computer on board plans the landing in a fraction of a second. Part 1 shrinks it to one moment and one push, and finds the best push is shorter than the target push. Part 2 asks whether a search, which sees only the pushes around it, can be trusted. Part 3 gives the engine a lowest setting: the pushes become a ring, and a search can stop sure of itself and be wrong. Part 4 adds one more number, the throttle, and the ring becomes the wall of a solid that passes the straight-line test. Part 5 shows the loosening lost nothing: lossless convexification.',
    status: 'complete',
  },
];
export const seriesBySlug = (slug?: string) => SERIES.find((s) => s.slug === slug);
