# Contributing

Thanks for helping. This list is for open-source tools that let AI agents **edit video that already exists**.

## Suggest a tool

[Open a "Suggest a tool" issue](https://github.com/aifiredotco/awesome-claude-video-editing/issues/new?template=suggest-a-tool.yml) with the repo link and one line on what it edits. You can suggest your own repo. We read every README and write the entry ourselves, so please don't send a ready-made description.

Before you suggest a tool, [search the list](https://aifiredotco.github.io/awesome-claude-video-editing/) to check it is not already there. Repos we reviewed and left out are in [data/candidates.json](data/candidates.json) with the reason.

## What we accept

See [How a repo gets on the list](README.md#how-a-repo-gets-on-the-list). In short: it edits existing footage, an agent operates it, it has a README that explains how to run it, and it is not archived.

## Fix an entry

If a note is wrong or out of date (a new requirement, a paid plan, a moved repo), [open a "Fix an entry" issue](https://github.com/aifiredotco/awesome-claude-video-editing/issues/new?template=fix-an-entry.yml), or send a pull request that changes `data/repos.json` only. Then run:

```bash
npm test
npm run build
```

`npm run build` regenerates the list part of README.md, the category pages in `lists/` and the search page data in `docs/repos.json`. Commit those files with your change, and do not edit them by hand.

## How the repo is laid out

| Path | What it is |
|---|---|
| `data/repos.json` | The list. One object per tool. The source for everything else. |
| `data/candidates.json` | Every repo we reviewed, with `added` or `rejected` and a reason. |
| `lists/*.md` | One page per category with full notes. Generated. |
| `docs/index.html` | The search page on GitHub Pages. Reads `docs/repos.json`, which is generated. |
| `scripts/` | Validation, the README builder, GitHub search and the weekly stats refresh. |
