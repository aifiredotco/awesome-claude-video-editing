# AGENTS.md

Instructions for the AI agent that grows this list. Read this whole file before you start, and again after any context reset.

## Goal

Build the most complete and most carefully noted list of open-source tools that let AI agents **edit existing video**. Quality of each note matters more than speed. A reader who has never coded should be able to tell, from one row, whether a tool fits them and what it will cost them to run.

## Files

- `data/repos.json`: the list. One object per repo. **Everything below is generated from this file by `npm run build`. Never edit by hand the parts of README.md between the BADGES and LIST markers, the pages in `lists/`, or `docs/repos.json`.**
- `lists/<category>.md`: one page per category with every entry and its full notes. The README shows only the top 10 per category, because GitHub stops rendering a README past about 512 KB.
- `docs/index.html` and `docs/repos.json`: the search page served by GitHub Pages. The HTML is written by hand; the JSON is generated.
- `data/candidates.json`: the review queue. `status` is `todo`, `added` or `rejected` (with a `reason`).
- `data/queries.txt`: GitHub searches used to find candidates.
- `scripts/lib.mjs`: categories, allowed values and validation rules. Read it.
- `scripts/scan-lists.mjs` and `data/sources.txt`: read other public lists and add repos we have not reviewed to `data/candidates.json`. `scripts/weekly-issue.mjs` writes the weekly review issue. All three run in `.github/workflows/discover.yml` every Monday; they never add anything to `data/repos.json`.
- `scripts/build-readme.mjs`: validates `repos.json` and rebuilds README.md, `lists/` and `docs/repos.json`. It fails if any page grows past 400 KB.
- `scripts/search.mjs`: adds new candidates from GitHub search.
- `scripts/refresh-stats.mjs`: refreshes stars, dates and licenses.
- `data/blocked.md`: notes on candidates you could not finish, for a human to look at.
- `docs/running-the-agent.md`: how a human starts and checks a run.

## The loop

Repeat until the queue is empty, then refill it and continue:

1. If `candidates.json` has fewer than 20 `todo` items, run `node scripts/search.mjs` (set `GITHUB_TOKEN` first if you can). Add new queries to `queries.txt` whenever a good repo suggests a pattern (a topic tag, a product name, a phrase).
2. Take the next 10 `todo` candidates.
3. For each one:
   - Fetch its metadata: `https://api.github.com/repos/<owner>/<name>`.
   - Read its full README (`https://raw.githubusercontent.com/<owner>/<name>/HEAD/README.md`). If the README points to a SKILL.md, install.md or docs page for setup, read that too.
   - Decide with the **inclusion rules** below. If it fails, set `status: "rejected"` and a short `reason`.
   - If it passes, write an entry (format below) into `repos.json` and set the candidate's `status: "added"`.
4. Run `npm test` and `npm run build`. Both must pass. Commit the rebuilt README.md, `lists/` and `docs/repos.json` together with the data.
5. Commit with a message like `Add 8 repos, reject 2 (captions, shorts)` and `git push`.
6. Go back to step 1.

Every few hundred entries, run `node scripts/refresh-stats.mjs`, then build, commit and push.

## Inclusion rules

Add a repo only if **all** are true:

1. It **edits footage that already exists**: cutting, trimming, silence or filler removal, captions or subtitles, long-to-short clipping, reframing, B-roll, zooms, effects, overlays, dubbing, voice cleanup, audio leveling, color, or driving an editing app. Pure generation from a prompt (text-to-video, explainers from scratch, avatars, motion graphics with no source footage) does not count.
2. **An AI agent operates it**: an agent skill (SKILL.md), a Claude Code plugin, an MCP server, or a toolkit whose README is written for agents. A plain library or app with no agent angle does not count, even if it edits video well (for example ffmpeg itself or whisper itself).
3. It has a README that explains how to run it.
4. It is not archived, not a fork with no changes, and not a template with no working code.
5. It is not malware bait: be suspicious of repos whose README only says to download a release .exe/.zip, or that have many stars but almost no code. Reject them with reason `suspicious`.

Stars do not decide inclusion. Small repos are welcome if they meet the rules.

## Entry format

```json
{
  "repo": "owner/name",
  "category": "cut | captions | shorts | broll | dub | audio-color | editor | engine",
  "what": "One plain sentence: what it does for the user. Start with a verb. No hype words.",
  "input": "What you give it",
  "output": "What you get back",
  "needs": ["ffmpeg", "gpu", "paid-api", "free-api-key", "python", "node", "desktop-app", "mac"],
  "works_with": ["claude-code", "codex", "cursor", "mcp", "any-agent"],
  "non_coder": true,
  "tested": false,
  "note": "Optional. Anything that could surprise a user.",
  "stars": 123,
  "pushed": "YYYY-MM-DD",
  "license": "MIT",
  "checked": "YYYY-MM-DD"
}
```

- **category**: pick the one job the user would come for. Full editors that do many jobs go in `engine`. Tools that control Premiere, DaVinci, CapCut/Jianying or Final Cut go in `editor`.
- **needs**: list every requirement the README states. `paid-api` means a paid service is required to use the core feature (for example ElevenLabs, OpenAI, fal.ai). `free-api-key` means a key with a usable free tier (for example Gemini). Use `desktop-app` for Docker, a paid editor (Premiere), or a desktop install. Empty array only if it truly needs nothing beyond the agent.
- **non_coder**: `true` only if setup is a prompt to paste or one or two copy-paste commands, with no code or config editing.
- **note**: put here paid plans, watermarks, Windows or WSL limits, required accounts, model downloads, license limits, and anything the README says is unfinished.
- **stars, pushed, license**: copy from the API (`stargazers_count`, `pushed_at` date, `license.spdx_id`; use `"See repo"` if missing or NOASSERTION).
- **checked**: today's date.

## Writing rules

- Write every sentence yourself, in plain English. Never paste the repo's own tagline. Never cut a sentence short.
- Say only what the README or the code shows. If you are unsure, leave it out or say "the README does not say".
- No hype: no "powerful", "seamless", "revolutionary", "viral", "best". No exclamation marks.
- If the README is not in English, still write the entry in English, and add `"note": "README is in Chinese."` (or the language).
- Never mark `tested: true` unless a human ran it and wrote `tested_note`. Never add `pick` without testing.
- Never call a repo "safe" or "secure". We do not audit code.

## Never

- Never commit secrets, tokens or `.env` files.
- Never star repos, open issues or PRs on other repos, or post anywhere to promote this list.
- Never remove an entry without a reason in the commit message.
- Never change the "From AI Fire (paid)" section, the inclusion rules in README.md, or this file, unless a human asks.
- Never force-push.

## If you get stuck

If GitHub rate limits you, wait and retry; with no token, searches are limited to about 10 a minute and API calls to 60 an hour, so prefer reading READMEs from raw.githubusercontent.com. If the build fails, fix `repos.json` before doing anything else.
