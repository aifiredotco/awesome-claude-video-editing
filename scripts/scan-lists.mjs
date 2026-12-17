#!/usr/bin/env node
// Reads the other lists in data/sources.txt and adds repos they link to that we have
// not reviewed yet, if the repo's name or description is about editing video.
// Usage: GITHUB_TOKEN=... node scripts/scan-lists.mjs [--report new.json]
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'awesome-claude-video-editing' };
if (token) headers.Authorization = `Bearer ${token}`;
const arg = name => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : null);
const wait = ms => new Promise(r => setTimeout(r, ms));
const today = new Date().toISOString().slice(0, 10);

// Words that suggest a tool works on existing footage. Anything else is left out
// here; a person or agent still reviews every candidate before it is listed.
const EDIT = /edit|cut|trim|caption|subtit|premiere|resolve|davinci|capcut|jianying|final ?cut|fcpx|clip|shorts|reel|dub|silence|b-?roll|footage|highlight|reframe|timeline|剪辑|剪映|字幕|配音/i;
const SKIP_OWNERS = new Set(['topics', 'sponsors', 'orgs', 'features', 'marketplace', 'collections', 'settings', 'apps', 'login', 'about']);

const sources = read('data/sources.txt').split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#'));
const listed = new Set(JSON.parse(read('data/repos.json')).map(e => e.repo.toLowerCase()));
const candidates = JSON.parse(read('data/candidates.json'));
const known = new Set(candidates.map(c => c.repo.toLowerCase()));
const fresh = [];

async function api(path) {
  for (let i = 0; i < 3; i++) {
    const res = await fetch(`https://api.github.com/${path}`, { headers });
    if (res.status === 403 || res.status === 429) { await wait(60_000); continue; }
    return res.ok ? res.json() : null;
  }
  return null;
}

for (const src of sources) {
  const res = await fetch(`https://raw.githubusercontent.com/${src}/HEAD/README.md`, { headers: { 'User-Agent': headers['User-Agent'] } });
  if (!res.ok) { console.warn(`${src}: README HTTP ${res.status}`); continue; }
  const text = await res.text();
  const links = new Set();
  for (const m of text.matchAll(/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/g)) {
    const owner = m[1];
    const name = m[2].replace(/\.git$/, '').replace(/[.]+$/, '');
    if (SKIP_OWNERS.has(owner.toLowerCase()) || !name) continue;
    const key = `${owner}/${name}`.toLowerCase();
    if (key === src.toLowerCase() || listed.has(key) || known.has(key)) continue;
    links.add(`${owner}/${name}`);
  }
  let kept = 0;
  for (const repo of links) {
    // A renamed repo can show up under its old and new name: skip the second one.
    if (known.has(repo.toLowerCase())) continue;
    known.add(repo.toLowerCase());
    const meta = await api(`repos/${repo}`);
    if (!meta || meta.archived || meta.fork) continue;
    const full = meta.full_name;
    if (full.toLowerCase() !== repo.toLowerCase() && (listed.has(full.toLowerCase()) || known.has(full.toLowerCase()))) continue;
    if (!EDIT.test(`${full} ${meta.description || ''} ${(meta.topics || []).join(' ')}`)) continue;
    known.add(full.toLowerCase());
    const c = { repo: full, status: 'todo', source: `list: ${src}, ${today}`, stars: meta.stargazers_count, description: (meta.description || '').slice(0, 200) };
    candidates.push(c);
    fresh.push(c);
    kept++;
  }
  console.log(`${src}: ${links.size} unseen links, ${kept} added`);
}

writeFileSync(new URL('data/candidates.json', root), JSON.stringify(candidates, null, 2) + '\n');
if (arg('--report')) writeFileSync(arg('--report'), JSON.stringify(fresh, null, 2) + '\n');
console.log(`Added ${fresh.length} candidates from other lists.`);
