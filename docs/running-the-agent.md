# Running the list agent

How we keep this list growing with an AI agent on a spare machine.

## One-time setup

1. Install Node.js 18 or newer, Git, and Claude Code.
2. Clone the repo and sign Git in to GitHub with an account that can push to it:

   ```bash
   git clone https://github.com/aifiredotco/awesome-claude-video-editing.git
   cd awesome-claude-video-editing
   npm test
   ```

3. Optional but faster: create a GitHub token with no scopes (public data only) and set it as `GITHUB_TOKEN` in the shell. Without it, GitHub search is limited to about 10 requests a minute.

## Where new repos come from

Every Monday the "Find new repos" GitHub Action searches GitHub with `data/queries.txt`, scans the other lists in `data/sources.txt`, adds anything not yet reviewed to `data/candidates.json` as `todo`, and opens an issue labelled `review-queue` with the list. It does not add anything to the list itself. Run the agent below to review the queue, then close the issue. You can also start the Action by hand from the Actions tab.

## Start a run

Open Claude Code in the repo folder and paste:

```text
Read AGENTS.md and follow the loop in it. Work in batches of 10 candidates.
After each batch run npm test and npm run build, then commit and push.
Keep going without asking me until I stop you. If something blocks you,
write it in data/blocked.md, skip that candidate and continue.
```

To keep it going across long runs, use `/loop` with the same prompt, so the agent picks up again after each batch.

## Check progress

- The README header shows how many repos are listed.
- `data/candidates.json` shows what is still `todo` and why repos were `rejected`.
- `git log` shows one commit per batch.
