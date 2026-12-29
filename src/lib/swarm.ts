// A toy search map with a best spot and a tempting second-best hill.
export type Point = { x: number; y: number };
export type Particle = Point & { vx: number; vy: number; best: Point; bestScore: number };
export type Swarm = { particles: Particle[]; leader: Point; score: number; steps: number };
export const DECOY: Point = { x: 0.22, y: 0.72 };
export const SEARCHERS = 16, STEPS = 25, GRID_SIDE = 20;

const hill = (p: Point, c: Point, w: number) => Math.exp(-((p.x - c.x) ** 2 + (p.y - c.y) ** 2) / (2 * w * w));
/** 0 to 100, highest exactly at the target. */
export const score = (p: Point, target: Point) => Math.max(100 * hill(p, target, 0.17), 62 * hill(p, DECOY, 0.2));

/** Small seeded generator, so runs can be repeated in tests. */
export function random(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const lead = (particles: Particle[], steps: number): Swarm => {
  const top = particles.reduce((a, b) => (b.bestScore > a.bestScore ? b : a));
  return { particles, leader: top.best, score: top.bestScore, steps };
};

export function start(target: Point, rnd: () => number): Swarm {
  return lead(Array.from({ length: SEARCHERS }, () => {
    const p = { x: rnd(), y: rnd() };
    return { ...p, vx: (rnd() - 0.5) * 0.1, vy: (rnd() - 0.5) * 0.1, best: p, bestScore: score(p, target) };
  }), 1);
}

export function step(s: Swarm, target: Point, rnd: () => number): Swarm {
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  return lead(s.particles.map((p) => {
    const pull = (v: number, own: number, all: number, at: number) => 0.68 * v + 1.4 * rnd() * (own - at) + 1.4 * rnd() * (all - at);
    const vx = pull(p.vx, p.best.x, s.leader.x, p.x), vy = pull(p.vy, p.best.y, s.leader.y, p.y);
    const at = { x: clamp(p.x + vx), y: clamp(p.y + vy) }, now = score(at, target);
    return { ...at, vx, vy, best: now > p.bestScore ? at : p.best, bestScore: Math.max(now, p.bestScore) };
  }), s.steps + 1);
}

export const gridPoints = (): Point[] =>
  Array.from({ length: GRID_SIDE ** 2 }, (_, i) => ({ x: ((i % GRID_SIDE) + 0.5) / GRID_SIDE, y: (Math.floor(i / GRID_SIDE) + 0.5) / GRID_SIDE }));
