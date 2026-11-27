// One place to control how fast every animation plays.
// 1 = original speed. 1.6 = 60% slower. Raise it if you still want it slower.
export const SLOW = 1.6;

export const slow = <T extends { ms: number }>(frames: T[]): T[] =>
  frames.map(fr => ({ ...fr, ms: Math.round(fr.ms * SLOW) }));
