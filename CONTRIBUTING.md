# Contributing

Thanks for helping. This list is for open-source tools that let AI agents **edit video that already exists**.

## Suggest a repo

Open an issue with:

1. The repo link.
2. One line on what it edits (for example: "removes silences from talking-head videos").
3. Whether you have run it yourself.

You can suggest your own repo. We read every README by hand and write the entry ourselves, so please don't send a ready-made description.

## What we accept

See "How a repo gets on the list" in the [README](README.md). In short: it edits existing footage, an agent operates it, it has a README that explains how to run it, and it is maintained.

## Fix an entry

If a note is wrong or out of date (a new requirement, a paid plan, a moved repo), open an issue or a PR that changes `data/repos.json` only. Then run:

```bash
npm test
npm run build
```

Do not edit the generated part of README.md by hand.
