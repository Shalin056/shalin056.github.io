import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gridPoints, random, score, start, step, SEARCHERS, STEPS } from './swarm.ts';
import { projects } from '../data/projects.ts';
import { stories } from '../data/stories.ts';
import { countries } from '../data/countries.ts';

const target = { x: 0.7, y: 0.3 };
test('the target scores 100 and nothing beats it', () => {
  assert.equal(score(target, target), 100);
  gridPoints().forEach((p) => assert.ok(score(p, target) <= 100));
});
test('swarm stays on the map, never loses ground and usually finds the target', () => {
  let found = 0;
  for (let seed = 0; seed < 50; seed++) {
    const rnd = random(seed); let s = start(target, rnd);
    for (let k = 1; k < STEPS; k++) {
      const n = step(s, target, rnd);
      assert.ok(n.score >= s.score);
      n.particles.forEach((p) => assert.ok(p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1));
      s = n;
    }
    assert.equal(s.steps * SEARCHERS, gridPoints().length);
    if (s.score > 95) found++;
  }
  assert.ok(found >= 40, `${found} of 50`);
});
test('every project has a unique id and complete copy', () => {
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
  projects.forEach((p) => assert.ok(p.demo.title && p.demo.intro && p.engineers && p.links.length));
});
test('every project has a full story, and no story is left over', () => {
  assert.deepEqual(Object.keys(stories).sort(), projects.map((p) => p.id).sort());
  Object.values(stories).forEach((s) => assert.ok(s.problem && s.did.length === 3 && s.learned && s.limit));
});
test('US country figures match the project card', () => {
  assert.equal(countries[0].model, 0.718);
  assert.equal(projects.find((p) => p.id === 'youtube')!.compare![0].value, countries[0].model);
  assert.equal((countries[0].model - countries[0].base).toFixed(3), '0.105');
  countries.forEach((c) => assert.ok(c.model > c.base));
});
