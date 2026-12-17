#!/usr/bin/env node
// Finds new candidate repos on GitHub and adds them to data/candidates.json.
// Usage: GITHUB_TOKEN=... node scripts/search.mjs [--pages 2] [--report new.json]
//   --report  also write the repos added in this run to a JSON file (used by the weekly workflow)
// Without a token GitHub allows about 10 searches a minute, so the script waits between queries.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const read = p => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
const queries = readFileSync(new URL('data/queries.txt', root), 'utf8')
  .split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#'));
const pages = Number(process.argv.includes('--pages') ? process.argv[process.argv.indexOf('--pages') + 1] : 1) || 1;
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'awesome-claude-video-editing' };
if (token) headers.Authorization = `Bearer ${token}`;
const wait = ms => new Promise(r => setTimeout(r, ms));

const listed = new Set(read('data/repos.json').map(e => e.repo.toLowerCase()));
const candidates = read('data/candidates.json');
const known = new Set(candidates.map(c => c.repo.toLowerCase()));
let added = 0;
const today = new Date().toISOString().slice(0, 10);
const fresh = [];
const arg = name => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : null);

for (const q of queries) {
  for (let page = 1; page <= pages; page++) {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=50&page=${page}`;
    const res = await fetch(url, { headers });
    if (res.status === 403 || res.status === 429) {
      console.warn('Rate limited, waiting 60s…');
      await wait(60_000);
      page--;
      continue;
    }
    if (!res.ok) { console.warn(`${q}: HTTP ${res.status}`); break; }
    const { items = [] } = await res.json();
    for (const it of items) {
      const key = it.full_name.toLowerCase();
      if (listed.has(key) || known.has(key) || it.fork || it.archived) continue;
      known.add(key);
      const c = { repo: it.full_name, status: 'todo', source: `search: ${q}, ${today}`, stars: it.stargazers_count, description: (it.description || '').slice(0, 200) };
      candidates.push(c);
      fresh.push(c);
      added++;
    }
    if (items.length < 50) break;
    await wait(token ? 2_500 : 7_000);
  }
  console.log(`${q} → ${added} new so far`);
}
writeFileSync(new URL('data/candidates.json', root), JSON.stringify(candidates, null, 2) + '\n');
if (arg('--report')) writeFileSync(arg('--report'), JSON.stringify(fresh, null, 2) + '\n');
console.log(`Added ${added} candidates. Queue now has ${candidates.filter(c => c.status === 'todo').length} to review.`);
