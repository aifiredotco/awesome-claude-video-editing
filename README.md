# Awesome Claude Video Editing

Open-source skills, MCP servers and toolkits that let **Claude Code, Codex and other AI agents edit video you already shot**: cut silences and retakes, add captions, turn long videos into shorts, add B-roll, dub, fix audio and color, or drive Premiere, DaVinci Resolve and CapCut for you.

> **Work in progress.** We add repos every day. Every entry is written from the repo's own README, in plain words, with what you need before you start. Star or watch the repo to follow along.

## How to read an entry

Each row tells you, before you install anything:

- **What it does**, in one plain sentence, and **In → Out**: what you give it and what you get back.
- **Needs**: 🎬 FFmpeg · 🖥️ GPU · 💳 Paid API · 🔑 Free API key · 🐍 Python · 🟩 Node.js · 🧩 Desktop app or Docker · 🍎 macOS only · 🆓 Nothing extra
- **Works with**: Claude Code, Codex, Cursor, any MCP client, or any coding agent.
- 👋 **Easy for non-coders**: setup is a prompt or one command, no code editing.
- ✅ **Tested**: we ran it on our own clip, with what happened. 🔎 **Not tested yet** means the notes come from the README only.
- ⭐ stars · last update · license, refreshed every week.
- ⚠️ Anything that could surprise you: paid plans, watermarks, Windows limits, licenses.

<!-- LIST:START -->
**3 repos** reviewed so far · 0 tested by hand · notes checked against each repo's own README.

## Contents

- [📱 Long video to shorts](#shorts) (2)
- [🧰 Agent editors & toolkits](#engine) (1)
- [From AI Fire (paid)](#from-ai-fire-paid)

<a id="shorts"></a>
## 📱 Long video to shorts

Find the best moments in a long video and turn them into vertical clips.

| Repo | What it does | Needs | Works with |
|---|---|---|---|
| [mutonby/openshorts](https://github.com/mutonby/openshorts)<br><sub>⭐ 11k · 2026-12-14 · MIT</sub> | Finds the strongest moments in a podcast, webinar or interview and returns finished 9:16 clips: reframed with face tracking, captioned, with a hook line and titles.<br><sub>**In:** A YouTube link or a video file → **Out:** Several vertical clips with captions</sub><br><sub>🔎 Not tested yet</sub><br>⚠️ Self-hosting runs in Docker and needs 8 GB+ RAM. The moment picker uses a Gemini key or a local model. Dubbing needs an ElevenLabs key. A hosted version exists with a watermarked free plan. | 🔑 Free API key<br>🧩 Desktop app or Docker | Any MCP client, Claude Code |
| [AgriciDaniel/claude-shorts](https://github.com/AgriciDaniel/claude-shorts)<br><sub>⭐ 838 · 2026-07-11 · MIT</sub> | A step-by-step Claude Code skill that scores 8 to 12 candidate moments in a long video, lets you pick, then renders vertical clips with animated word-by-word captions.<br><sub>**In:** A long video (talking head, podcast or screen recording) → **Out:** 1080x1920 clips for Shorts, TikTok or Reels</sub><br><sub>🔎 Not tested yet</sub><br>⚠️ A GPU is recommended, not required: it falls back to CPU. On Windows it needs WSL 2. Rendering uses Remotion; check Remotion's license terms for company use. | 🎬 FFmpeg<br>🐍 Python<br>🟩 Node.js<br>🖥️ GPU | Claude Code |

[↑ Back to contents](#contents)

<a id="engine"></a>
## 🧰 Agent editors & toolkits

Full agent-driven editors, timelines and FFmpeg toolkits that cover several jobs at once.

| Repo | What it does | Needs | Works with |
|---|---|---|---|
| [browser-use/video-use](https://github.com/browser-use/video-use)<br><sub>⭐ 32k · 2026-10-08 · MIT</sub> | Chat with your agent about a folder of raw takes and get a finished edit back: it cuts filler words and dead space, color grades, adds audio fades and burns in subtitles.<br><sub>**In:** A folder of raw footage → **Out:** edit/final.mp4 next to your sources</sub><br><sub>👋 Easy for non-coders · 🔎 Not tested yet</sub><br>⚠️ Transcription uses ElevenLabs Scribe, so you need an ElevenLabs API key. The setup is a prompt you paste into your agent. | 🎬 FFmpeg<br>🐍 Python<br>💳 Paid API | Claude Code, Codex, Any coding agent |

[↑ Back to contents](#contents)
<!-- LIST:END -->

## From AI Fire (paid)

Our own Claude video skills, listed separately because we sell them. They are not ranked against the open-source repos above.

| Skill | What it does | In → Out |
|---|---|---|
| **Full Edit** | Removes filler words, long pauses and retakes, then adds emphasis zooms, captions, transitions and effects. | Talking-head video → clean cut, 9:16 or 16:9 |
| **Short-Form Captions** | Big word-by-word captions, highlighted keywords, emoji and icons, light zooms. | Vertical video → captioned short |
| **Short-Form Pro Motion** | Adds labels, image cards, B-roll, big numbers, layouts and sound effects on top of captions. | Video + script + your media → motion-graphics short |
| **YouTube Long-Form Edit** | Trims silences, splits chapters, adds B-roll, lower-thirds, intro and outro. | Long horizontal video → finished YouTube edit |

Part of the Complete Claude Video Skill Pack. [See all the skills →](https://product.aifire.co/skills?utm_source=github&utm_medium=readme&utm_campaign=awesome-claude-video-editing)

## How a repo gets on the list

1. **It edits footage that already exists.** Tools that only generate new video from a prompt (explainers, motion graphics from scratch, avatars) belong in other lists, see Related lists below.
2. **An AI agent operates it**: a skill, a plugin, an MCP server, or a toolkit written for agents.
3. **It has a README that explains how to run it**, and it is not archived.
4. **We read the README ourselves.** Notes say only what the README or the code shows. If we have not run it, the entry says so.

Stars are shown but are not the bar to get in: a small repo that does one job well is welcome.

## Add a repo

Open an issue with the repo link and one line on what it edits. See [CONTRIBUTING.md](CONTRIBUTING.md). We review every suggestion by hand.

## Related lists

- [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills): all kinds of agent video skills, including generation.
- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code): Claude Code resources in general.
- [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills): agent skills across every topic.

---

Made by [AI Fire](https://www.aifire.co/?utm_source=github&utm_medium=readme&utm_campaign=awesome-claude-video-editing). Part of [1 Product a Day](https://github.com/aifiredotco/1-product-a-day). The list is [CC0](LICENSE): copy it freely.
