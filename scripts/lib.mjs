// Shared rules for the list: categories, entry checks, and README rendering.

export const CATEGORIES = [
  { id: 'cut', title: '✂️ Cut & clean up', blurb: 'Remove silences, filler words, retakes and dead air from footage you already shot.' },
  { id: 'captions', title: '💬 Captions & subtitles', blurb: 'Transcribe, then burn in or export captions and subtitles.' },
  { id: 'shorts', title: '📱 Long video to shorts', blurb: 'Find the best moments in a long video and turn them into vertical clips.' },
  { id: 'broll', title: '🎞 B-roll, zooms & effects', blurb: 'Add B-roll, zooms, overlays, transitions and effects to existing footage.' },
  { id: 'dub', title: '🌐 Dubbing, voice & translation', blurb: 'Translate, dub, re-voice or clean up speech in a video.' },
  { id: 'audio-color', title: '🎚 Audio & color fixes', blurb: 'Level audio, remove noise, add music beds, correct or grade color.' },
  { id: 'editor', title: '🎛 Drive a video editor', blurb: 'Let an agent control Premiere Pro, DaVinci Resolve, CapCut, Final Cut or another editor.' },
  { id: 'engine', title: '🧰 Agent editors & toolkits', blurb: 'Full agent-driven editors, timelines and FFmpeg toolkits that cover several jobs at once.' },
];

export const NEEDS = {
  ffmpeg: '🎬 FFmpeg',
  gpu: '🖥️ GPU',
  'paid-api': '💳 Paid API',
  'free-api-key': '🔑 Free API key',
  python: '🐍 Python',
  node: '🟩 Node.js',
  'desktop-app': '🧩 Desktop app or Docker',
  mac: '🍎 macOS only',
};

export const WORKS_WITH = {
  'claude-code': 'Claude Code',
  codex: 'Codex',
  cursor: 'Cursor',
  mcp: 'Any MCP client',
  'any-agent': 'Any coding agent',
};

const REQUIRED = ['repo', 'category', 'what', 'input', 'output', 'needs', 'works_with', 'non_coder', 'tested', 'stars', 'pushed', 'license', 'checked'];

export function validate(entries) {
  const errs = [];
  const seen = new Set();
  const cats = new Set(CATEGORIES.map(c => c.id));
  for (const e of entries) {
    const id = e.repo || '(no repo)';
    for (const k of REQUIRED) {
      const v = e[k];
      if (v === undefined || v === null || v === '' || (Array.isArray(v) && k === 'works_with' && v.length === 0)) errs.push(`${id}: missing ${k}`);
    }
    if (e.repo && !/^[\w.-]+\/[\w.-]+$/.test(e.repo)) errs.push(`${id}: repo must be owner/name`);
    if (e.category && !cats.has(e.category)) errs.push(`${id}: unknown category "${e.category}"`);
    for (const n of e.needs || []) if (!NEEDS[n]) errs.push(`${id}: unknown need "${n}"`);
    for (const w of e.works_with || []) if (!WORKS_WITH[w]) errs.push(`${id}: unknown works_with "${w}"`);
    if (e.tested && !e.tested_note) errs.push(`${id}: tested entries need tested_note`);
    if (e.pick !== undefined) {
      if (![1, 2, 3].includes(e.pick)) errs.push(`${id}: pick must be 1, 2 or 3`);
      if (!e.tested) errs.push(`${id}: a pick must be tested first`);
      if (!e.pick_reason) errs.push(`${id}: a pick needs pick_reason`);
    }
    if (e.pushed && !/^\d{4}-\d{2}-\d{2}$/.test(e.pushed)) errs.push(`${id}: pushed must be YYYY-MM-DD`);
    const key = (e.repo || '').toLowerCase();
    if (key && seen.has(key)) errs.push(`${id}: duplicate repo`);
    seen.add(key);
  }
  return errs;
}

export const SITE = 'https://aifiredotco.github.io/awesome-claude-video-editing/';

// Editing apps a tool can drive. Used for the editor page sections, the README
// "Browse by editing app" table and the website filter.
export const APPS = [
  { id: 'premiere', title: 'Premiere Pro', anchor: 'premiere-pro', test: (r, t) => /premiere/i.test(r) || /Premiere/.test(t) },
  { id: 'resolve', title: 'DaVinci Resolve', anchor: 'davinci-resolve', test: (r, t) => /davinci|resolve/i.test(r) || /DaVinci|Resolve\b/.test(t) },
  { id: 'fcp', title: 'Final Cut Pro', anchor: 'final-cut-pro', test: (r, t) => /\bfcp|final-?cut|fcpx/i.test(r) || /Final Cut|FCPXML/.test(t) },
  { id: 'capcut', title: 'CapCut / JianYing', anchor: 'capcut-jianying', test: (r, t) => /capcut|jianying|vectcut/i.test(r) || /CapCut|JianYing|Jianying|剪映/.test(t) },
  { id: 'ae', title: 'After Effects', anchor: 'after-effects', test: (r, t) => /after-?effects|\bae-/i.test(r) || /After Effects/.test(t) },
];
const OTHER_APP = { id: 'other', title: 'Other editors', anchor: 'other-editors' };

export function appsOf(e) {
  const t = `${e.what} ${e.input} ${e.output}`;
  return APPS.filter(a => a.test(e.repo, t)).map(a => a.id);
}

const SHORT_WORKS = { 'claude-code': 'Claude Code', codex: 'Codex', cursor: 'Cursor', mcp: 'MCP', 'any-agent': 'Any agent' };
const icon = n => NEEDS[n].split(' ')[0];

const esc = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
const k = n => (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n));
const num = x => x.toLocaleString('en-US');
const gh = repo => `https://github.com/${repo}`;
const sortByStars = list => list.sort((a, b) => b.stars - a.stars || a.repo.localeCompare(b.repo));

export const LEGEND = [
  '- **What it does** in one plain sentence, then **In → Out**: what you give it and what you get back.',
  `- **Needs**: ${Object.values(NEEDS).join(' · ')} · 🆓 Nothing extra`,
  '- **Works with**: Claude Code, Codex, Cursor, any MCP client, or any coding agent.',
  '- 👋 **Easy for non-coders**: setup is a prompt or one or two commands, with no code editing.',
  '- ✅ **Tested**: we ran it on our own clip. 🔎 **Not tested yet**: the notes come from the README only.',
  '- ⚠️ Anything that could surprise you: paid plans, watermarks, OS limits, model downloads, licenses.',
  '- ⭐ stars · last push · license, refreshed every week.',
].join('\n');

// Full row with every note, for the category pages.
function row(e) {
  const needs = e.needs.length ? e.needs.map(n => NEEDS[n]).join('<br>') : '🆓 Nothing extra';
  const works = e.works_with.map(w => WORKS_WITH[w]).join(', ');
  const tags = [e.non_coder ? '👋 Easy for non-coders' : '', e.tested ? `✅ Tested: ${e.tested_note}` : '🔎 Not tested yet']
    .filter(Boolean)
    .join(' · ');
  const note = e.note ? `<br>⚠️ ${esc(e.note)}` : '';
  return `| [${e.repo}](${gh(e.repo)})<br><sub>⭐ ${k(e.stars)} · ${e.pushed} · ${esc(e.license)}</sub> | ${esc(e.what)}<br><sub>**In:** ${esc(e.input)} → **Out:** ${esc(e.output)}</sub><br><sub>${esc(tags)}</sub>${note} | ${needs} | ${works} |`;
}

// Short row for the README's top-10 tables.
function shortRow(e) {
  const [owner, name] = e.repo.split('/');
  const needs = e.needs.length ? e.needs.map(icon).join(' ') : '🆓';
  const works = e.works_with.map(w => SHORT_WORKS[w]).join(', ');
  return `| **[${name}](${gh(e.repo)})**<br><sub>${owner} · ⭐ ${k(e.stars)}</sub> | ${esc(e.what)}${e.non_coder ? ' 👋' : ''}${e.tested ? ' ✅' : ''} | ${needs} | ${works} |`;
}

const TOP = 10;

function group(entries) {
  const by = new Map(CATEGORIES.map(c => [c.id, []]));
  for (const e of entries) by.get(e.category)?.push(e);
  for (const list of by.values()) sortByStars(list);
  return by;
}

export function stats(entries, queue) {
  const reviewed = queue ? entries.length + queue.rejected : entries.length;
  return {
    listed: entries.length,
    reviewed,
    rejected: queue ? queue.rejected : 0,
    queued: queue ? queue.todo : 0,
    tested: entries.filter(e => e.tested).length,
    updated: entries.reduce((m, e) => (e.checked > m ? e.checked : m), ''),
  };
}

// The generated block of README.md.
export function render(entries, queue) {
  const by = group(entries);
  const used = CATEGORIES.filter(c => by.get(c.id).length);
  const s = stats(entries, queue);
  const picks = entries.filter(e => e.pick).sort((a, b) => a.pick - b.pick);

  const out = [];
  out.push(`**${num(s.listed)} repos** listed · every note checked against the repo's own README · ${s.tested ? `${s.tested} tested by hand` : 'none tested by hand yet (🔎 marks untested entries)'}.`, '');
  if (queue) {
    out.push(
      `**Review progress:** ${num(s.reviewed)} repos reviewed: ${num(s.listed)} listed, ${num(s.rejected)} not included (each with its reason in [data/candidates.json](data/candidates.json)). ${num(queue.todo)} candidates are still in the queue.`,
      '',
    );
  }
  out.push(`> 🔎 **[Search and filter all ${num(s.listed)} tools →](${SITE})** by job, editing app, setup and cost.`, '');
  if (picks.length) {
    out.push('## Start here', '');
    const medal = ['🥇', '🥈', '🥉'];
    for (const p of picks) out.push(`- ${medal[p.pick - 1]} **[${p.repo}](${gh(p.repo)})**: ${esc(p.pick_reason)}`);
    out.push('');
  }

  out.push('## Browse by job', '', '| Job | Tools | Top picks by stars | Full list with notes |', '|---|---:|---|---|');
  for (const c of used) {
    const n = by.get(c.id).length;
    out.push(`| ${c.title} | ${n} | [Top ${Math.min(TOP, n)}](#${c.id}) | [All ${n} →](lists/${c.id}.md) |`);
  }
  out.push('');

  const apps = [...APPS, OTHER_APP];
  const all = new Map(APPS.map(a => [a.id, 0]));
  for (const e of entries) for (const a of appsOf(e)) all.set(a, all.get(a) + 1);
  const drive = editorSections(by.get('editor') || []);
  out.push(
    '## Browse by editing app',
    '',
    'Tools that let an agent work inside the editor you already use.',
    '',
    '| App | Drive it from an agent | Every tool that mentions it |',
    '|---|---|---|',
  );
  for (const a of apps) {
    const d = drive.find(x => x.app.id === a.id);
    if (a.id === 'other') {
      if (d) out.push(`| ${a.title} | [${d.list.length} tools →](lists/editor.md#${a.anchor}) | |`);
      continue;
    }
    const left = d ? `[${d.list.length} tools →](lists/editor.md#${a.anchor})` : '';
    out.push(`| **${a.title}** | ${left} | [Search ${all.get(a.id)} →](${SITE}?app=${a.id}) |`);
  }
  out.push('');

  out.push(
    '## Most starred in each job',
    '',
    `<sub>Needs: ${Object.values(NEEDS).join(' · ')} · 🆓 Nothing extra. 👋 Easy for non-coders. Each category page has the full notes: requirements, costs, OS limits and licenses.</sub>`,
    '',
  );
  for (const c of used) {
    const list = by.get(c.id);
    out.push(`<a id="${c.id}"></a>`, `### ${c.title}`, '', c.blurb, '');
    out.push('| Tool | What it does | Needs | Works with |', '|---|---|---|---|');
    for (const e of list.slice(0, TOP)) out.push(shortRow(e));
    out.push('', `**[See all ${list.length} with setup notes →](lists/${c.id}.md)** · [↑ Back to top](#browse-by-job)`, '');
  }
  return out.join('\n').trimEnd();
}

// Groups editor tools by the first app they drive, in APPS order.
function editorSections(list) {
  const sections = [...APPS, OTHER_APP].map(app => ({ app, list: [] }));
  for (const e of list) {
    const first = appsOf(e)[0] || 'other';
    sections.find(s => s.app.id === first).list.push(e);
  }
  return sections.filter(s => s.list.length);
}

const HEAD = '<!-- Generated from data/repos.json by scripts/build-readme.mjs. Edit the data file, then run npm run build. -->';

// One page per category with every entry and its full notes.
export function renderCategory(id, entries) {
  const c = CATEGORIES.find(x => x.id === id);
  const list = group(entries).get(id);
  const out = [HEAD, '', `# ${c.title}`, '', `[← Back to the list](../README.md#browse-by-job) · [Search these tools](${SITE}?cat=${id})`, '', c.blurb, ''];
  out.push(`**${list.length} tools**, sorted by GitHub stars.`, '');
  const table = rows => ['| Repo | What it does | Needs | Works with |', '|---|---|---|---|', ...rows.map(row)];
  if (id === 'editor') {
    const sections = editorSections(list);
    out.push('Jump to: ' + sections.map(s => `[${s.app.title}](#${s.app.anchor}) (${s.list.length})`).join(' · '), '');
    out.push('<details><summary>How to read an entry</summary>', '', LEGEND, '', '</details>', '');
    for (const s of sections) {
      out.push(`<a id="${s.app.anchor}"></a>`, `## ${s.app.title}`, '', ...table(s.list), '', '[↑ Back to top](#readme-top)', '');
    }
  } else {
    out.push('<details><summary>How to read an entry</summary>', '', LEGEND, '', '</details>', '', ...table(list), '');
  }
  out.push('---', '', 'Something wrong or missing? [Suggest a tool or fix an entry](../CONTRIBUTING.md).');
  // The "back to top" anchor for GitHub's rendered page.
  out.splice(1, 0, '<a id="readme-top"></a>');
  return out.join('\n') + '\n';
}

// Data for the search page (docs/index.html).
export function renderData(entries, queue) {
  const s = stats(entries, queue);
  const repos = sortByStars([...entries]).map(e => ({
    repo: e.repo,
    category: e.category,
    what: e.what,
    input: e.input,
    output: e.output,
    needs: e.needs,
    works_with: e.works_with,
    non_coder: e.non_coder,
    tested: e.tested,
    ...(e.tested_note ? { tested_note: e.tested_note } : {}),
    ...(e.note ? { note: e.note } : {}),
    stars: e.stars,
    pushed: e.pushed,
    license: e.license,
    apps: appsOf(e),
  }));
  return JSON.stringify({
    stats: s,
    categories: CATEGORIES.map(({ id, title, blurb }) => ({ id, title, blurb })),
    apps: APPS.map(({ id, title }) => ({ id, title })),
    needs: NEEDS,
    works_with: WORKS_WITH,
    repos,
  }) + '\n';
}

export function badges(entries, queue) {
  const s = stats(entries, queue);
  const b = (label, msg, color, link) =>
    `  <a href="${link}"><img alt="${label}: ${msg}" src="https://img.shields.io/badge/${encodeURIComponent(label)}-${encodeURIComponent(msg.replace(/-/g, '--'))}-${color}?style=flat-square"></a>`;
  return [
    '<p align="center">',
    b('tools', num(s.listed), 'e5484d', SITE),
    b('repos reviewed', num(s.reviewed), '24292f', 'data/candidates.json'),
    b('stats', 'refreshed weekly', '24292f', '.github/workflows/refresh.yml'),
    b('license', 'CC0', '24292f', 'LICENSE'),
    '</p>',
  ].join('\n');
}

export function splice(readme, block, name = 'LIST') {
  const a = `<!-- ${name}:START -->`;
  const b = `<!-- ${name}:END -->`;
  const i = readme.indexOf(a);
  const j = readme.indexOf(b);
  if (i < 0 || j < i) throw new Error(`README is missing the ${name} markers`);
  return readme.slice(0, i + a.length) + '\n' + block + '\n' + readme.slice(j);
}

export function queueStats(candidates) {
  const count = s => candidates.filter(c => c.status === s).length;
  const todo = count('todo') + count('blocked');
  return { todo, rejected: count('rejected') };
}
