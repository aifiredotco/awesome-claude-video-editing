#!/usr/bin/env node
// Rebuilds every generated file from data/repos.json:
//   README.md (the BADGES and LIST blocks), lists/<category>.md and docs/repos.json.
// Usage: node scripts/build-readme.mjs [--check]
//   --check  fail if any generated file is out of date (no write)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { validate, render, renderCategory, renderData, badges, splice, queueStats, CATEGORIES } from './lib.mjs';

const root = new URL('..', import.meta.url);
const read = p => (existsSync(new URL(p, root)) ? readFileSync(new URL(p, root), 'utf8') : null);
const entries = JSON.parse(read('data/repos.json'));
const errs = validate(entries);
if (errs.length) {
  console.error(`data/repos.json has ${errs.length} problem(s):\n- ` + errs.join('\n- '));
  process.exit(1);
}
const queue = queueStats(JSON.parse(read('data/candidates.json')));

const files = new Map();
let readme = read('README.md');
readme = splice(readme, badges(entries, queue), 'BADGES');
readme = splice(readme, render(entries, queue), 'LIST');
files.set('README.md', readme);
for (const c of CATEGORIES) {
  if (entries.some(e => e.category === c.id)) files.set(`lists/${c.id}.md`, renderCategory(c.id, entries));
}
files.set('docs/repos.json', renderData(entries, queue));

// GitHub stops rendering a README past about 512 KB, so keep every page well under it.
const LIMIT = 400 * 1024;
for (const [path, body] of files) {
  const size = Buffer.byteLength(body);
  if (path.endsWith('.md') && size > LIMIT) {
    console.error(`${path} is ${Math.round(size / 1024)} KB; GitHub cuts off long pages. Split it up.`);
    process.exit(1);
  }
}

if (process.argv.includes('--check')) {
  const stale = [...files].filter(([p, body]) => read(p) !== body).map(([p]) => p);
  if (stale.length) {
    console.error(`Out of date: ${stale.join(', ')}. Run: npm run build`);
    process.exit(1);
  }
  console.log('README.md, lists/ and docs/repos.json are up to date.');
} else {
  mkdirSync(new URL('lists/', root), { recursive: true });
  mkdirSync(new URL('docs/', root), { recursive: true });
  for (const [p, body] of files) writeFileSync(new URL(p, root), body);
  console.log(`Rebuilt README.md, ${files.size - 2} category pages and docs/repos.json: ${entries.length} repos.`);
}
