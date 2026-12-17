// A series is a few posts that work through one problem: the first poses it, the next ones solve it.
// Posts join a series with `series: <slug>` and `part: <n>` in their front matter.
// A series page lists only the parts that are published.
export type Series = { slug: string; name: string; topic: string; question: string; about: string; status: 'ongoing' | 'complete' };
export const SERIES: Series[] = [
  {
    slug: 'warehouse',
    name: 'The warehouse problem',
    topic: 'convex-optimization',
    question: 'Where should a new warehouse go so its trucks drive the fewest miles?',
    about: 'Amazon has to decide where each new warehouse goes. Part 1 shrinks the problem to one highway and five towns and meets the first idea of convex optimization, the bowl. The next parts work toward the real problem: many towns, many warehouses and rules on where you may build.',
    status: 'ongoing',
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
