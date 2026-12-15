import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate, render, splice, queueStats, CATEGORIES } from '../scripts/lib.mjs';

const ok = (over = {}) => ({
  repo: 'acme/cutter',
  category: 'cut',
  what: 'Removes silences and filler words from a talking-head video.',
  input: 'Talking-head MP4',
  output: 'Shorter MP4 plus an edit list',
  needs: ['ffmpeg'],
  works_with: ['claude-code'],
  non_coder: true,
  tested: false,
  stars: 120,
  pushed: '2026-12-01',
  license: 'MIT',
  checked: '2026-12-15',
  ...over,
});

test('a complete entry passes', () => {
  assert.deepEqual(validate([ok()]), []);
});

test('missing fields, unknown category, bad needs and duplicates are reported', () => {
  const errs = validate([
    ok({ what: '' }),
    ok({ repo: 'acme/b', category: 'nope' }),
    ok({ repo: 'acme/c', needs: ['magic'] }),
    ok({ repo: 'ACME/Cutter' }),
  ]);
  assert.ok(errs.some(e => e.includes('acme/cutter') && e.includes('what')));
  assert.ok(errs.some(e => e.includes('acme/b') && e.includes('category')));
  assert.ok(errs.some(e => e.includes('acme/c') && e.includes('magic')));
  assert.ok(errs.some(e => e.toLowerCase().includes('duplicate')));
});

test('a pick must be tested and give a reason', () => {
  const errs = validate([ok({ pick: 1 })]);
  assert.ok(errs.some(e => e.includes('pick')));
  assert.deepEqual(validate([ok({ pick: 1, tested: true, tested_note: 'Cut 2 min to 1:20 in 3 min.', pick_reason: 'Fastest clean cut.' })]), []);
});

test('render groups by category, sorts by stars and counts entries', () => {
  const md = render([
    ok({ repo: 'a/low', stars: 5 }),
    ok({ repo: 'a/high', stars: 900 }),
    ok({ repo: 'b/caps', category: 'captions', stars: 50 }),
  ]);
  const cut = CATEGORIES.find(c => c.id === 'cut');
  assert.ok(md.includes(`${cut.title}](#${cut.id}) (2)`));
  assert.ok(md.indexOf('a/high') < md.indexOf('a/low'));
  assert.ok(md.includes('**3 repos**'));
  assert.ok(!md.includes('(0)'), 'empty categories are left out of the contents');
});

test('render escapes pipes and marks tested vs not tested', () => {
  const md = render([
    ok({ what: 'Cuts | trims' }),
    ok({ repo: 'a/t', tested: true, tested_note: 'Worked on our clip.' }),
  ]);
  assert.ok(md.includes('Cuts \\| trims'));
  assert.ok(md.includes('✅ Tested: Worked on our clip.'));
});

test('splice replaces only the generated block', () => {
  const readme = 'head\n<!-- LIST:START -->\nold\n<!-- LIST:END -->\ntail';
  const out = splice(readme, 'new');
  assert.equal(out, 'head\n<!-- LIST:START -->\nnew\n<!-- LIST:END -->\ntail');
  assert.throws(() => splice('no markers', 'x'));
});

test('review progress counts the queue and is left out when no queue is given', () => {
  const q = queueStats([
    { repo: 'a/1', status: 'added' },
    { repo: 'a/2', status: 'rejected' },
    { repo: 'a/3', status: 'todo' },
    { repo: 'a/4', status: 'blocked' },
  ]);
  assert.deepEqual(q, { todo: 2, rejected: 1 });
  const md = render([ok()], { todo: 1500, rejected: 1 });
  assert.ok(md.includes('**Review progress:** 2 repos reviewed: 1 listed, 1 not included'));
  assert.ok(md.includes('1,500 candidates are still in the queue.'));
  assert.ok(!render([ok()]).includes('Review progress'));
});
