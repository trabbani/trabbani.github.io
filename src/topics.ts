// The topics. Add one here to start a new topic; its card and page appear once a post names it.
export type Topic = { slug: string; name: string; tagline: string; tint: string; ink: string };
export const TOPICS: Topic[] = [
  { slug: 'causal-inference', name: 'Causal inference', tagline: 'What causes what, and how we can tell.', tint: '#e6e9d8', ink: '#5b6a32' },
  { slug: 'reinforcement-learning', name: 'Reinforcement learning', tagline: 'Learning to act from what happens next.', tint: '#e6e5f2', ink: '#4e4e8c' },
  { slug: 'ab-testing', name: 'A/B testing', tagline: 'Better decisions through experiments.', tint: '#f6e2d8', ink: '#b0532e' },
  { slug: 'convex-optimization', name: 'Convex optimization', tagline: 'Finding the best answer, one small step at a time.', tint: '#f5ebd3', ink: '#9a6a12' },
];
export const topicBySlug = (s?: string) => TOPICS.find((t) => t.slug === s);
