import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { posterior, summary, nextItem, GRID } from './irt.ts';
import { laytime } from './laytime.ts';
import { questions } from '../data/questions.ts';

const near = (a: number, b: number, tol = 1e-6) => assert.ok(Math.abs(a - b) < tol, `${a} vs ${b}`);
const run = (know: (b: number) => boolean) => {
  const answers: { item: (typeof questions)[0]; correct: boolean }[] = [], used: number[] = [];
  for (let k = 0; k < 5; k++) {
    const i = nextItem(summary(posterior(answers)).mean, questions, used);
    used.push(i); answers.push({ item: questions[i], correct: know(questions[i].b) });
  }
  return { ...summary(posterior(answers)), used };
};
const stages = [{ days: 2, percent: 50, counts: true }, { days: 5.5, percent: 100, counts: true }, { days: 0.5, percent: 100, counts: false }];
const base = { cargo: 50000, ratePerDay: 10000, stages, demurrage: 12000, despatch: 6000 };

test('prior is centred with sd near 1', () => { const s = summary(posterior([])); near(s.mean, 0); near(s.sd, 1, 0.03); assert.equal(GRID.length, 121); });
test('strong, middling and weak visitors are ordered and narrower than the prior', () => {
  const hi = run(() => true), mid = run((b) => b < 0.5), lo = run(() => false);
  assert.ok(hi.mean > mid.mean && mid.mean > lo.mean);
  for (const r of [hi, mid, lo]) { assert.ok(r.sd < 0.85); assert.equal(new Set(r.used).size, 5); }
});
test('every question has a valid answer', () => questions.forEach((q) => assert.ok(q.options[q.answer] && new Set(q.options).size === 4)));
test('README worked example: 6.5 days used, $18,000 demurrage', () => { const r = laytime(base); near(r.used, 6.5); near(r.allowed, 5); near(r.amount, 18000); assert.equal(r.kind, 'demurrage'); });
test('early finish earns despatch', () => { const r = laytime({ ...base, stages: [{ days: 4, percent: 100, counts: true }] }); assert.equal(r.kind, 'despatch'); near(r.amount, 6000); });
test('exactly on time owes nothing', () => { const r = laytime({ ...base, stages: [{ days: 5, percent: 100, counts: true }] }); assert.equal(r.kind, 'even'); assert.equal(r.amount, 0); });

test('visible text uses full words, not short forms like "I\u2019m"', () => {
  const root = new URL('../', import.meta.url);
  const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((f) => /\.(tsx|ts|astro|json)$/.test(f) && !f.includes('.test.'));
  assert.ok(files.length > 20);
  const short = /[a-z]n[\u2019']t\b|\b(?:I|you|we|they|he|she|it|that|there|here|what|who|how|let)[\u2019'](?:m|re|ve|ll|d|s)\b/gi;
  for (const f of files) assert.deepEqual(readFileSync(new URL(f.replaceAll('\\', '/'), root), 'utf8').match(short) ?? [], [], f);
});
