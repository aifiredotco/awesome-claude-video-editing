<!-- Generated from data/repos.json by scripts/build-readme.mjs. Edit the data file, then run npm run build. -->
<a id="readme-top"></a>

# 🎚 Audio & color fixes

[← Back to the list](../README.md#browse-by-job) · [Search these tools](https://aifiredotco.github.io/awesome-claude-video-editing/?cat=audio-color)

Level audio, remove noise, add music beds, correct or grade color.

**7 tools**, sorted by GitHub stars.

<details><summary>How to read an entry</summary>

- **What it does** in one plain sentence, then **In → Out**: what you give it and what you get back.
- **Needs**: 🎬 FFmpeg · 🖥️ GPU · 💳 Paid API · 🔑 Free API key · 🐍 Python · 🟩 Node.js · 🧩 Desktop app or Docker · 🍎 macOS only · 🆓 Nothing extra
- **Works with**: Claude Code, Codex, Cursor, any MCP client, or any coding agent.
- 👋 **Easy for non-coders**: setup is a prompt or one or two commands, with no code editing.
- ✅ **Tested**: we ran it on our own clip. 🔎 **Not tested yet**: the notes come from the README only.
- ⚠️ Anything that could surprise you: paid plans, watermarks, OS limits, model downloads, licenses.
- ⭐ stars · last push · license, refreshed every week.

</details>

| Repo | What it does | Needs | Works with |
|---|---|---|---|
| [Clipwing/skills](https://github.com/Clipwing/skills)<br><sub>⭐ 335 · 2026-12-15 · See repo</sub> | Adds real recorded sound effects from your own library to a finished video or screen recording, each placed on the frame where something happens, while keeping the music and voice.<br><sub>**In:** A rendered video, screen recording or HyperFrames project, plus a folder of sound effects → **Out:** A new MP4 with sound design and a separate SFX track</sub><br><sub>🔎 Not tested yet</sub><br>⚠️ The Real SFX skill ships without a sound library except 78 CC0 UI sounds; you point it at your own folders with a setup script. The second skill in the repo converts HyperFrames projects to After Effects 2023+ and was only tested on Windows. There is no license file at the repo level; the Real SFX README says its scripts are MIT. | 🎬 FFmpeg<br>🐍 Python | Claude Code |
| [js713-lab/sonic-match-mcp](https://github.com/js713-lab/sonic-match-mcp)<br><sub>⭐ 153 · 2026-10-23 · MIT</sub> | Analyzes a video clip through MCP and suggests license-labeled background music, a short hook window and an FFmpeg ducking recipe for mixing it under speech.<br><sub>**In:** Local video file or public URL → **Out:** Ranked music suggestions with licenses, cut suggestions, a mix spec and FFmpeg command, plus an optional preview mix</sub><br><sub>🔎 Not tested yet</sub><br>⚠️ Works without API keys using a built-in seed catalog of about 20 tracks that have no hosted audio, so the preview mix uses a generated demo bed. Optional Gemini, Jamendo and Freesound keys add video analysis and real music search. The code is MIT, but each track has its own license, which the README says to check. | 🎬 FFmpeg<br>🐍 Python | Codex, Cursor, Any MCP client |
| [Rahuchpred/agentic-color-grading](https://github.com/Rahuchpred/agentic-color-grading)<br><sub>⭐ 27 · 2026-11-30 · See repo</sub> | Applies a ready-made 10-node cinematic color grade to iPhone Apple Log clips in DaVinci Resolve, adjusts each clip and exports ProRes masters.<br><sub>**In:** iPhone Apple Log clips open in DaVinci Resolve → **Out:** Graded ProRes 422 HQ masters</sub><br><sub>👋 Easy for non-coders · 🔎 Not tested yet</sub><br>⚠️ Built for iPhone Apple Log; other cameras are described as untested. The Daylight LUT used by one node is from a paid pack and is not included, so the look differs without it. Free DaVinci Resolve works. A separate code-only local app applies the look without Resolve. The repo has no license file. | 🧩 Desktop app or Docker | Claude Code |
| [himanshuparmeshwar-wq/claude-sound](https://github.com/himanshuparmeshwar-wq/claude-sound)<br><sub>⭐ 3 · 2026-12-06 · MIT</sub> | Reads a Premiere Pro timeline, plans sound effects as markers for you to approve, then places your own SFX on empty audio tracks and checks the mix against the voice.<br><sub>**In:** A finished Premiere Pro timeline and a folder of your own sound effects → **Out:** SFX clips placed on the audio tracks you name, with a mix check</sub><br><sub>🔎 Not tested yet</sub><br>⚠️ macOS only; the README says Windows is not supported yet. Needs a paid Claude plan for Claude Code. No sound effects are included. Install uses Homebrew and about four pasted commands. Transcript lookups need Whisper, installed separately. | 🎬 FFmpeg<br>🐍 Python<br>🧩 Desktop app or Docker<br>🍎 macOS only | Claude Code, Any MCP client |
| [rick8393/reference-color-match](https://github.com/rick8393/reference-color-match)<br><sub>⭐ 3 · 2026-09-17 · See repo</sub> | Matches the color style of a reference image or film still to a frame of your footage, writes a .cube 3D LUT, and applies it to the current clip in DaVinci Resolve through a Resolve MCP.<br><sub>**In:** A reference image and a frame from your footage → **Out:** A .cube LUT file, a preview image and the LUT applied to the clip in Resolve</sub><br><sub>🔎 Not tested yet</sub><br>⚠️ README is in Chinese and uses the Doubao app for install. It expects a separate DaVinci Resolve MCP bridge that this repo does not include; without one it only delivers the LUT and preview image. The repo has no license file. | 🎬 FFmpeg<br>🐍 Python<br>🧩 Desktop app or Docker | Any coding agent |
| [RBYHNDRDS/add-sfx](https://github.com/RBYHNDRDS/add-sfx)<br><sub>⭐ 1 · 2026-08-11 · MIT</sub> | Lets an agent place whooshes, pops and clicks under text, overlays and transitions in a finished video, then mixes them below the voice with FFmpeg.<br><sub>**In:** A finished local video and your own licensed sound library with a manifest → **Out:** A separate video with the effects mixed in, plus a reviewable cue sheet</sub><br><sub>🔎 Not tested yet</sub><br>⚠️ The repo contains no audio files; you must supply a sound pack you have rights to and write a library.json manifest for it. Setup is a git clone plus a symlink into the agent's skills folder. The scripts make no network requests. | 🎬 FFmpeg<br>🐍 Python | Claude Code, Codex, Any coding agent |
| [RBYHNDRDS/match-color](https://github.com/RBYHNDRDS/match-color)<br><sub>⭐ 0 · 2026-08-11 · MIT</sub> | Compares a reference shot with a target clip and renders a matched copy with corrected exposure, contrast, saturation and color balance using FFmpeg.<br><sub>**In:** A reference shot and a target clip, such as A-roll and B-roll → **Out:** A separate color-matched video and a JSON report of the measurements</sub><br><sub>🔎 Not tested yet</sub><br>⚠️ SDR footage only; HDR (PQ or HLG) files must be converted first, and the tool stops when it detects them. Setup is a git clone plus a symlink into the agent's skills folder. The script makes no network requests. | 🎬 FFmpeg<br>🐍 Python | Claude Code, Codex, Any coding agent |

---

Something wrong or missing? [Suggest a tool or fix an entry](../CONTRIBUTING.md).
