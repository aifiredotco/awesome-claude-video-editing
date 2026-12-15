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

const esc = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
const k = n => (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n));

function row(e) {
  const needs = e.needs.length ? e.needs.map(n => NEEDS[n]).join('<br>') : '🆓 Nothing extra';
  const works = e.works_with.map(w => WORKS_WITH[w]).join(', ');
  const tags = [e.non_coder ? '👋 Easy for non-coders' : '', e.tested ? `✅ Tested: ${e.tested_note}` : '🔎 Not tested yet']
    .filter(Boolean)
    .join(' · ');
  const note = e.note ? `<br>⚠️ ${esc(e.note)}` : '';
  return `| [${e.repo}](https://github.com/${e.repo})<br><sub>⭐ ${k(e.stars)} · ${e.pushed} · ${esc(e.license)}</sub> | ${esc(e.what)}<br><sub>**In:** ${esc(e.input)} → **Out:** ${esc(e.output)}</sub><br><sub>${esc(tags)}</sub>${note} | ${needs} | ${works} |`;
}

export function render(entries, queue) {
  const by = new Map(CATEGORIES.map(c => [c.id, []]));
  for (const e of entries) by.get(e.category)?.push(e);
  for (const list of by.values()) list.sort((a, b) => b.stars - a.stars || a.repo.localeCompare(b.repo));
  const used = CATEGORIES.filter(c => by.get(c.id).length);
  const tested = entries.filter(e => e.tested).length;
  const picks = entries.filter(e => e.pick).sort((a, b) => a.pick - b.pick);

  const out = [];
  out.push(`**${entries.length} repos** listed · ${tested} tested by hand · every note checked against the repo's own README.`, '');
  if (queue) {
    const n = x => x.toLocaleString('en-US');
    out.push(
      `**Review progress:** ${n(entries.length + queue.rejected)} repos reviewed: ${n(entries.length)} listed, ${n(queue.rejected)} not included (each with its reason in [data/candidates.json](data/candidates.json)). ${n(queue.todo)} candidates are still in the queue.`,
      '',
    );
  }
  if (picks.length) {
    out.push('## Start here', '');
    const medal = ['🥇', '🥈', '🥉'];
    for (const p of picks) out.push(`- ${medal[p.pick - 1]} **[${p.repo}](https://github.com/${p.repo})**: ${esc(p.pick_reason)}`);
    out.push('');
  }
  out.push('## Contents', '');
  for (const c of used) out.push(`- [${c.title}](#${c.id}) (${by.get(c.id).length})`);
  out.push('- [From AI Fire (paid)](#from-ai-fire-paid)', '');
  for (const c of used) {
    out.push(`<a id="${c.id}"></a>`, `## ${c.title}`, '', c.blurb, '');
    out.push('| Repo | What it does | Needs | Works with |', '|---|---|---|---|');
    for (const e of by.get(c.id)) out.push(row(e));
    out.push('', '[↑ Back to contents](#contents)', '');
  }
  return out.join('\n').trimEnd();
}

export function splice(readme, block) {
  const a = '<!-- LIST:START -->';
  const b = '<!-- LIST:END -->';
  const i = readme.indexOf(a);
  const j = readme.indexOf(b);
  if (i < 0 || j < i) throw new Error('README is missing the LIST markers');
  return readme.slice(0, i + a.length) + '\n' + block + '\n' + readme.slice(j);
}

export function queueStats(candidates) {
  const count = s => candidates.filter(c => c.status === s).length;
  const todo = count('todo') + count('blocked');
  return { todo, rejected: count('rejected') };
}
