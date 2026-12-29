// Three-parameter logistic item response theory, scored on a grid.
export type Item = { a: number; b: number; c: number };
export type Answer = { item: Item; correct: boolean };

export const GRID = Array.from({ length: 121 }, (_, i) => -3 + i * 0.05);
const STEP = 0.05;

export const pCorrect = (t: number, { a, b, c }: Item) => c + (1 - c) / (1 + Math.exp(-a * (t - b)));

/** Posterior density over GRID, starting from a standard normal prior. */
export function posterior(answers: Answer[]): number[] {
  const raw = GRID.map((t) =>
    answers.reduce((d, { item, correct }) => {
      const p = pCorrect(t, item);
      return d * (correct ? p : 1 - p);
    }, Math.exp(-(t ** 2) / 2)),
  );
  const area = raw.reduce((s, v) => s + v, 0) * STEP;
  return raw.map((v) => v / area);
}

export function summary(density: number[]) {
  const mean = density.reduce((s, d, i) => s + d * GRID[i], 0) * STEP;
  const variance = density.reduce((s, d, i) => s + d * (GRID[i] - mean) ** 2, 0) * STEP;
  return { mean, sd: Math.sqrt(variance) };
}

export function information(t: number, item: Item) {
  const p = pCorrect(t, item);
  return item.a ** 2 * ((1 - p) / p) * ((p - item.c) / (1 - item.c)) ** 2;
}

/** Index of the unused item that tells us most at ability t. */
export function nextItem(t: number, items: Item[], used: number[]): number {
  let best = -1;
  items.forEach((item, i) => {
    if (!used.includes(i) && (best < 0 || information(t, item) > information(t, items[best]))) best = i;
  });
  return best;
}
