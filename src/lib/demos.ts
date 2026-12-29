// Pure helpers behind the earnings, film and dataset demos.
export type Call = { ticker: string; name: string; about: string; quarter: string; date: string; said: string[]; move: number; p: number };
export const beat = (c: Call) => c.move > 0;
export const modelSays = (c: Call) => c.p >= 0.5;

export type Film = [title: string, year: number, poster: string];
export const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/** Titles starting with the query first, then those with a word starting with it, then any match. */
export function searchFilms(films: Film[], query: string, limit = 8): number[] {
  const q = plain(query);
  if (!q) return [];
  const rank = (t: string) => (t.startsWith(q) ? 0 : t.includes(' ' + q) ? 1 : t.includes(q) ? 2 : 3);
  return films.map((f, i) => [rank(plain(f[0])), i]).filter(([r]) => r < 3).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, limit).map(([, i]) => i);
}

export const DOTS = 500;
/** How many of the 500 dots stay lit; never zero while something survives. */
export const litDots = (n: number, total: number) => (n ? Math.max(1, Math.round((n / total) * DOTS)) : 0);
/** A fixed scatter order, so dots thin out evenly across the grid. */
export const dotRank = (i: number) => (i * 193) % DOTS;
