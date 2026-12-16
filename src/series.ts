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
    question: 'What makes a search for a landing plan safe to trust?',
    about: 'A rocket booster brakes with its engine to land, and a computer on board plans the landing. The plan should be the best one, so the search for it can\'t stop at a wrong answer. Part 1 draws one moment\'s push as an arrow, meets convex sets and the test for them, and lifts the real engine\'s ring of pushes one dimension up, into a cone.',
    status: 'ongoing',
  },
];
export const seriesBySlug = (slug?: string) => SERIES.find((s) => s.slug === slug);
