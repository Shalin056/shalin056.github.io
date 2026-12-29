import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DOTS, dotRank, litDots, modelSays, searchFilms, type Call, type Film } from './demos.ts';

const read = (p: string) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const { films, recs, reasons } = read('../../public/data/films.json') as { films: Film[]; recs: [number, number][][][]; reasons: string[] };
const trust = read('../data/trust.json'), calls = read('../data/calls.json');

test('film search ignores case and accents, and puts title starts first', () => {
  const f: Film[] = [['The Matrix', 1999, ''], ['Amélie', 2001, ''], ['Matilda', 1996, '']];
  assert.deepEqual(searchFilms(f, 'mat'), [2, 0]);
  assert.deepEqual(searchFilms(f, 'AMELIE'), [1]);
  assert.deepEqual(searchFilms(f, '  '), []);
});
test('every film has six suggestions per method, none of them itself', () => recs.forEach((r, i) => {
  assert.equal(r.length, 3);
  r.forEach((l) => { assert.equal(l.length, 6); l.forEach(([j, w]) => assert.ok(j !== i && films[j] && reasons[w])); });
}));
test('adding a rule never adds datasets', () => {
  assert.equal(trust.combos[0].n, trust.total);
  for (let m = 0; m < 32; m++) for (let b = 0; b < 5; b++) if (!(m >> b & 1)) assert.ok(trust.combos[m | 1 << b].n <= trust.combos[m].n);
});
test('counts match the published findings: 39% no README, 50% no licence', () => {
  assert.equal(Math.round(100 - trust.combos[2].n / 50), 39);
  assert.equal(Math.round(100 - trust.combos[4].n / 50), 50);
});
test('dot order is a permutation and lit dots are bounded', () => {
  assert.equal(new Set(Array.from({ length: DOTS }, (_, i) => dotRank(i))).size, DOTS);
  assert.equal(litDots(5000, 5000), DOTS); assert.equal(litDots(3, 5000), 1); assert.equal(litDots(0, 5000), 0);
});
test('calls are complete', () => calls.calls.forEach((c: Call) => { assert.equal(c.said.length, 3); assert.ok(c.move !== 0 && typeof modelSays(c) === 'boolean'); }));
