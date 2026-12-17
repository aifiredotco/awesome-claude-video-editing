#!/usr/bin/env node
// Writes the body of the weekly "repos to review" issue from the JSON reports
// that search.mjs and scan-lists.mjs wrote. Prints nothing if there is nothing new.
// Usage: node scripts/weekly-issue.mjs report1.json [report2.json ...] > body.md
import { readFileSync, existsSync } from 'node:fs';

const items = process.argv.slice(2).filter(existsSync).flatMap(f => JSON.parse(readFileSync(f, 'utf8')));
if (!items.length) process.exit(0);

const seen = new Set();
const list = items
  .filter(c => !seen.has(c.repo.toLowerCase()) && seen.add(c.repo.toLowerCase()))
  .sort((a, b) => (b.stars || 0) - (a.stars || 0));
// Descriptions come from other people's repos: keep them on one line, stop them
// from breaking the table, and stop @mentions from notifying anyone.
const clean = s => String(s || '').replace(/[\r\n|]+/g, ' ').replace(/@/g, '(at)').replace(/[<>]/g, '').trim().slice(0, 140);
const from = c => (c.source || '').replace(/, \d{4}-\d{2}-\d{2}$/, '').replace(/^search: (.*)$/, 'search "$1"').replace(/^list: /, 'list ');

const SHOW = 150;
const out = [
  `This week's run found **${list.length} repos** that are not on the list and have not been reviewed yet. They are now in \`data/candidates.json\` with \`status: "todo"\`.`,
  '',
  'Nothing has been added to the list yet. Each repo still needs its README read against the [inclusion rules](https://github.com/aifiredotco/awesome-claude-video-editing/blob/main/AGENTS.md#inclusion-rules), and an entry written for the ones that fit. To do that with an agent, follow [docs/running-the-agent.md](https://github.com/aifiredotco/awesome-claude-video-editing/blob/main/docs/running-the-agent.md). Close this issue when the queue is reviewed.',
  '',
  '| Repo | Stars | Description | Found by |',
  '|---|---:|---|---|',
  ...list.slice(0, SHOW).map(c => `| [${c.repo}](https://github.com/${c.repo}) | ${c.stars ?? ''} | ${clean(c.description)} | ${clean(from(c))} |`),
];
if (list.length > SHOW) out.push('', `And ${list.length - SHOW} more with fewer stars, all in \`data/candidates.json\`.`);
process.stdout.write(out.join('\n') + '\n');
