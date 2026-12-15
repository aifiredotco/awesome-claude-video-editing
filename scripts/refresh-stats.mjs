#!/usr/bin/env node
// Updates stars, last push date and license for every listed repo, and flags archived or missing ones.
// Usage: GITHUB_TOKEN=... node scripts/refresh-stats.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL('../data/repos.json', import.meta.url);
const entries = JSON.parse(readFileSync(path, 'utf8'));
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'awesome-claude-video-editing' };
if (token) headers.Authorization = `Bearer ${token}`;
const gone = [];

for (const e of entries) {
  const res = await fetch(`https://api.github.com/repos/${e.repo}`, { headers });
  if (res.status === 404) { gone.push(e.repo); continue; }
  if (!res.ok) { console.warn(`${e.repo}: HTTP ${res.status}, kept old numbers`); continue; }
  const r = await res.json();
  if (r.full_name !== e.repo) e.repo = r.full_name; // renamed or moved
  e.stars = r.stargazers_count;
  e.pushed = r.pushed_at.slice(0, 10);
  e.license = r.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION' ? r.license.spdx_id : 'See repo';
  if (r.archived) e.note = 'Archived by its owner: no longer maintained.';
}
writeFileSync(path, JSON.stringify(entries, null, 2) + '\n');
console.log(`Refreshed ${entries.length} repos.`);
if (gone.length) console.log(`Not found (remove or check by hand): ${gone.join(', ')}`);
