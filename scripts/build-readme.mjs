#!/usr/bin/env node
// Rebuilds the generated part of README.md from data/repos.json.
// Usage: node scripts/build-readme.mjs [--check]
//   --check  fail if the README is out of date (no write)
import { readFileSync, writeFileSync } from 'node:fs';
import { validate, render, splice, queueStats } from './lib.mjs';

const root = new URL('..', import.meta.url);
const entries = JSON.parse(readFileSync(new URL('data/repos.json', root), 'utf8'));
const errs = validate(entries);
if (errs.length) {
  console.error(`data/repos.json has ${errs.length} problem(s):\n- ` + errs.join('\n- '));
  process.exit(1);
}
const path = new URL('README.md', root);
const before = readFileSync(path, 'utf8');
const candidates = JSON.parse(readFileSync(new URL('data/candidates.json', root), 'utf8'));
const after = splice(before, render(entries, queueStats(candidates)));
if (process.argv.includes('--check')) {
  if (before !== after) {
    console.error('README.md is out of date. Run: npm run build');
    process.exit(1);
  }
  console.log('README.md is up to date.');
} else {
  writeFileSync(path, after);
  console.log(`README.md rebuilt: ${entries.length} repos.`);
}
