<a id="readme-top"></a>

<p align="center">
  <a href="https://aifiredotco.github.io/awesome-claude-video-editing/"><img src="assets/banner.svg" alt="Awesome Claude Video Editing: open-source tools that let AI agents edit the video you already shot" width="100%"></a>
</p>

# Awesome Claude Video Editing

**Open-source skills, MCP servers and toolkits that let Claude Code, Codex and other AI agents edit the video you already shot.** Cut silences and retakes, add captions, turn long videos into shorts, add B-roll, dub, fix audio and color, or have an agent drive Premiere Pro, DaVinci Resolve, Final Cut Pro and CapCut for you.

<!-- BADGES:START -->
<p align="center">
  <a href="https://aifiredotco.github.io/awesome-claude-video-editing/"><img alt="tools: 604" src="https://img.shields.io/badge/tools-604-e5484d?style=flat-square"></a>
  <a href="data/candidates.json"><img alt="repos reviewed: 1,072" src="https://img.shields.io/badge/repos%20reviewed-1%2C072-24292f?style=flat-square"></a>
  <a href=".github/workflows/refresh.yml"><img alt="stats: refreshed weekly" src="https://img.shields.io/badge/stats-refreshed%20weekly-24292f?style=flat-square"></a>
  <a href="LICENSE"><img alt="license: CC0" src="https://img.shields.io/badge/license-CC0-24292f?style=flat-square"></a>
</p>
<!-- BADGES:END -->

<p align="center">
  <a href="https://aifiredotco.github.io/awesome-claude-video-editing/"><b>🔎 Search all tools</b></a> ·
  <a href="#browse-by-job">Browse by job</a> ·
  <a href="#browse-by-editing-app">Browse by app</a> ·
  <a href="#how-a-repo-gets-on-the-list">How we pick</a> ·
  <a href="CONTRIBUTING.md">Suggest a tool</a> ·
  <a href="#from-ai-fire-paid">From AI Fire (paid)</a>
</p>

## Why this list

- **Only tools that edit footage you already have.** Text-to-video generators, avatar makers and motion graphics built from scratch belong in other lists. If a tool cannot take your recording as input, it is not here.
- **Plain notes before you install.** Every entry is written from the repo's own README and setup docs: what you give it, what you get back, what it needs (FFmpeg, a GPU, a paid API key, macOS only) and anything that could surprise you, such as watermarks, paid plans or non-commercial licenses.
- **Nothing is ranked by hype.** Lists are sorted by GitHub stars, small repos are welcome, and nothing is marked as tested until a person has run it on a real clip.
- **The turned-down repos are public too.** Every repo we reviewed and left out is in [data/candidates.json](data/candidates.json) with a one-line reason.
- **Kept fresh.** Stars, last push dates and licenses are refreshed every week by a GitHub Action.

<!-- LIST:START -->
**604 repos** listed · every note checked against the repo's own README · none tested by hand yet (🔎 marks untested entries).

**Review progress:** 1,072 repos reviewed: 604 listed, 468 not included (each with its reason in [data/candidates.json](data/candidates.json)). 946 candidates are still in the queue.

> 🔎 **[Search and filter all 604 tools →](https://aifiredotco.github.io/awesome-claude-video-editing/)** by job, editing app, setup and cost.

## Browse by job

| Job | Tools | Top picks by stars | Full list with notes |
|---|---:|---|---|
| ✂️ Cut & clean up | 31 | [Top 10](#cut) | [All 31 →](lists/cut.md) |
| 💬 Captions & subtitles | 25 | [Top 10](#captions) | [All 25 →](lists/captions.md) |
| 📱 Long video to shorts | 93 | [Top 10](#shorts) | [All 93 →](lists/shorts.md) |
| 🎞 B-roll, zooms & effects | 48 | [Top 10](#broll) | [All 48 →](lists/broll.md) |
| 🌐 Dubbing, voice & translation | 24 | [Top 10](#dub) | [All 24 →](lists/dub.md) |
| 🎚 Audio & color fixes | 7 | [Top 7](#audio-color) | [All 7 →](lists/audio-color.md) |
| 🎛 Drive a video editor | 164 | [Top 10](#editor) | [All 164 →](lists/editor.md) |
| 🧰 Agent editors & toolkits | 212 | [Top 10](#engine) | [All 212 →](lists/engine.md) |

## Browse by editing app

Tools that let an agent work inside the editor you already use.

| App | Drive it from an agent | Every tool that mentions it |
|---|---|---|
| **Premiere Pro** | [37 tools →](lists/editor.md#premiere-pro) | [Search 58 →](https://aifiredotco.github.io/awesome-claude-video-editing/?app=premiere) |
| **DaVinci Resolve** | [43 tools →](lists/editor.md#davinci-resolve) | [Search 71 →](https://aifiredotco.github.io/awesome-claude-video-editing/?app=resolve) |
| **Final Cut Pro** | [19 tools →](lists/editor.md#final-cut-pro) | [Search 50 →](https://aifiredotco.github.io/awesome-claude-video-editing/?app=fcp) |
| **CapCut / JianYing** | [46 tools →](lists/editor.md#capcut-jianying) | [Search 70 →](https://aifiredotco.github.io/awesome-claude-video-editing/?app=capcut) |
| **After Effects** | [3 tools →](lists/editor.md#after-effects) | [Search 15 →](https://aifiredotco.github.io/awesome-claude-video-editing/?app=ae) |
| Other editors | [16 tools →](lists/editor.md#other-editors) | |

## Most starred in each job

<sub>Needs: 🎬 FFmpeg · 🖥️ GPU · 💳 Paid API · 🔑 Free API key · 🐍 Python · 🟩 Node.js · 🧩 Desktop app or Docker · 🍎 macOS only · 🆓 Nothing extra. 👋 Easy for non-coders. Each category page has the full notes: requirements, costs, OS limits and licenses.</sub>

<a id="cut"></a>
### ✂️ Cut & clean up

Remove silences, filler words, retakes and dead air from footage you already shot.

| Tool | What it does | Needs | Works with |
|---|---|---|---|
| **[chengfeng-videocut-skills](https://github.com/Agentchengfeng/chengfeng-videocut-skills)**<br><sub>Agentchengfeng · ⭐ 3.3k</sub> | Installs a Codex plugin that transcribes a Chinese talking-head recording, finds slips, filler and repeated sentences, lets you review the cut list in a local studio, then adds subtitles and exports. | 🟩 💳 | Codex |
| **[capcut-ai-editor](https://github.com/mrbuslov/capcut-ai-editor)**<br><sub>mrbuslov · ⭐ 133</sub> | Reads the auto-generated captions in a CapCut project, then cuts out pauses longer than one second and earlier repeated takes so only the last attempt stays. | 🐍 🧩 | Claude Code, MCP |
| **[cut-video](https://github.com/louisedesadeleer/cut-video)**<br><sub>louisedesadeleer · ⭐ 129</sub> | Removes silences, filler words, false starts and retakes from a long recording while keeping laughs and comedic pauses, and shows you the cut list before it renders. | 🎬 🐍 | Claude Code |
| **[jinchenma-ai-video-editing](https://github.com/jinchenma94/jinchenma-ai-video-editing)**<br><sub>jinchenma94 · ⭐ 125</sub> | Transcribes a Chinese talking-head recording, lets you strike out retakes and fix wrong characters in the transcript, then cuts a rough edit and exports it with subtitles only or with motion graphics added. 👋 | 🎬 🐍 🍎 | Any agent |
| **[editor](https://github.com/MakeMyClip/editor)**<br><sub>MakeMyClip · ⭐ 107</sub> | Removes silences and repeated takes from talking-head recordings, cuts by transcript, adds captions, reframes to vertical and exports an MP4 or a Final Cut Pro, DaVinci Resolve or Premiere Pro project. | 🟩 🎬 | Claude Code, Codex, Cursor, MCP |
| **[video-editing-skill](https://github.com/6missedcalls/video-editing-skill)**<br><sub>6missedcalls · ⭐ 59</sub> | Lets an agent trim a video, remove silences, burn in captions in three styles, add text overlays and change speed, alone or chained in one command, using Bash scripts around FFmpeg and Whisper. | 🎬 🐍 | Claude Code, Codex |
| **[video-editing-skill](https://github.com/social-media-skills/video-editing-skill)**<br><sub>social-media-skills · ⭐ 58</sub> | Cuts pauses, fillers, stutters and retakes from a talking-head video after you approve a cut list, hides jump cuts with punch-ins, levels the audio to -14 LUFS, and writes SRT captions and YouTube chapters. | 🐍 🎬 | Claude Code, Codex, Cursor, Any agent |
| **[JJKoubo](https://github.com/darrenli6/JJKoubo)**<br><sub>darrenli6 · ⭐ 42</sub> | Cleans up a talking-head video by cutting breaths, filler and repeated lines, moves a strong hook to the start, then adds motion captions and a matching cover image. | 🎬 🐍 🟩 | Codex, Claude Code, Any agent |
| **[codex-video-short-maker-skill](https://github.com/Kappaemme-git/codex-video-short-maker-skill)**<br><sub>Kappaemme-git · ⭐ 37</sub> | Removes dead air and pauses from a local video to hit a target length in Codex, and can crop it to 9:16 and burn in captions made locally with whisper.cpp. 👋 | 🎬 🐍 🟩 | Codex |
| **[agent-video-editor](https://github.com/rahadexe/agent-video-editor)**<br><sub>rahadexe · ⭐ 23</sub> | Turns a raw recording into a clean cut by removing silences, false starts, retakes and background voices, then can add Remotion motion graphics timed to the words. 👋 | 🎬 🐍 🟩 | Claude Code, Codex, Cursor, Any agent |

**[See all 31 with setup notes →](lists/cut.md)** · [↑ Back to top](#browse-by-job)

<a id="captions"></a>
### 💬 Captions & subtitles

Transcribe, then burn in or export captions and subtitles.

| Tool | What it does | Needs | Works with |
|---|---|---|---|
| **[subtle](https://github.com/0xpratzyy/subtle)**<br><sub>0xpratzyy · ⭐ 184</sub> | Transcribes a talking-head video on your computer and burns in animated captions in one of 35 styles, writing numbers as figures, highlighting key words and keeping text off faces. | 🎬 🟩 🐍 | Claude Code, Codex, Any agent |
| **[tscaps](https://github.com/francozanardi/tscaps)**<br><sub>francozanardi · ⭐ 154</sub> | Lets an agent drive an in-browser editor that transcribes a talking-head video, adds animated captions, cuts silences, splits shots and exports a short vertical video. 👋 | 🟩 | Claude Code, Codex, Cursor, MCP |
| **[oil-subtitle](https://github.com/oil-oil/oil-subtitle)**<br><sub>oil-oil · ⭐ 139</sub> | Transcribes a finished video into Chinese subtitles, lets the agent proofread them, opens a local editor for your review, then burns the captions into the video and can add an English SRT on the same timing. | 🎬 🐍 🟩 💳 🍎 | Claude Code, Codex |
| **[equalang-skill](https://github.com/equalang/equalang-skill)**<br><sub>equalang · ⭐ 84</sub> | Sends audio or video to the Equalang service and returns a transcript or translated subtitles as SRT, VTT, TXT or JSON files. | 🐍 💳 | Claude Code, Codex, Cursor, MCP |
| **[claude-caption-styles](https://github.com/Vibha-Ramprakash/claude-caption-styles)**<br><sub>Vibha-Ramprakash · ⭐ 58</sub> | Adds animated, word-timed captions in one of seven styles to a video you give Claude Code, picking one key word per line to highlight and leaving the original video and audio unchanged. 👋 | 🎬 🟩 🐍 🧩 | Claude Code |
| **[edit-reel](https://github.com/artemisln/edit-reel)**<br><sub>artemisln · ⭐ 48</sub> | Turns a raw talking-head take into a 9:16 reel with word-by-word karaoke subtitles in any language, silences and retakes cut, light zooms, sound effects and image overlays. | 🐍 🎬 | Claude Code |
| **[claude-skill-youtube-kr-subtitle](https://github.com/Koomook/claude-skill-youtube-kr-subtitle)**<br><sub>Koomook · ⭐ 25</sub> | Downloads a YouTube video with its English subtitles, has the agent translate them into Korean using context from the video and the web, and burns the Korean subtitles into the video with FFmpeg. | 🎬 🐍 | Claude Code |
| **[video-subtitle-toolkit](https://github.com/binnu-dev/video-subtitle-toolkit)**<br><sub>binnu-dev · ⭐ 19</sub> | Downloads a YouTube or X video, transcribes or extracts its speech, has the agent translate it into Korean and English, and burns two-line bilingual subtitles into the video with FFmpeg. | 🎬 🐍 🟩 | Claude Code, Codex, Cursor, Any agent |
| **[auto-captions-skill](https://github.com/social-media-skills/auto-captions-skill)**<br><sub>social-media-skills · ⭐ 18</sub> | Transcribes your video on your own computer, lets the agent proofread names and numbers, burns in captions in one of 8 styles for each social app, and writes SRT and VTT files and translated versions. | 🎬 🐍 | Claude Code, Codex, Cursor, Any agent |
| **[darija-word-captions](https://github.com/benmouad-ai/darija-word-captions)**<br><sub>benmouad-ai · ⭐ 16</sub> | Creates word-by-word captions that stay in sync for speech that mixes Moroccan Darija, Arabic, French and English, using speech-to-text and forced alignment, then renders them onto the video with HyperFrames or Remotion. | 🎬 🐍 🟩 🔑 | Claude Code, Codex |

**[See all 25 with setup notes →](lists/captions.md)** · [↑ Back to top](#browse-by-job)

<a id="shorts"></a>
### 📱 Long video to shorts

Find the best moments in a long video and turn them into vertical clips.

| Tool | What it does | Needs | Works with |
|---|---|---|---|
| **[autoclip](https://github.com/zhouxiaoka/autoclip)**<br><sub>zhouxiaoka · ⭐ 24k</sub> | Finds highlight moments in a long video, live-stream replay or linked recording, then cuts them into vertical clips with speaker tracking, burned-in captions, covers and titles, with an MCP server and agent skills for driving it. | 🎬 🐍 | Claude Code, Codex, Cursor, MCP |
| **[openshorts](https://github.com/mutonby/openshorts)**<br><sub>mutonby · ⭐ 11k</sub> | Finds the strongest moments in a podcast, webinar or interview and returns finished 9:16 clips: reframed with face tracking, captioned, with a hook line and titles. | 🔑 🧩 | MCP, Claude Code |
| **[neonclipping](https://github.com/iamajmeena/neonclipping)**<br><sub>iamajmeena · ⭐ 3.6k</sub> | Turns long YouTube, Twitch or Kick videos, or your own MP4, into vertical captioned clips with titles and hooks, and exposes clip creation and export to an agent through a local MCP connector. | 🎬 🐍 🧩 | MCP |
| **[Youtube-clipper-skill](https://github.com/op7418/Youtube-clipper-skill)**<br><sub>op7418 · ⭐ 2.4k</sub> | Downloads a YouTube video, has Claude split it into topic chapters from the subtitles, then cuts the chapters you choose and can burn in bilingual subtitles. | 🎬 🐍 | Claude Code |
| **[claude-shorts](https://github.com/AgriciDaniel/claude-shorts)**<br><sub>AgriciDaniel · ⭐ 838</sub> | A step-by-step Claude Code skill that scores 8 to 12 candidate moments in a long video, lets you pick, then renders vertical clips with animated word-by-word captions. | 🎬 🐍 🟩 🖥️ | Claude Code |
| **[clipify](https://github.com/louisedesadeleer/clipify)**<br><sub>louisedesadeleer · ⭐ 729</sub> | Transcribes a long talking-head video, proposes 3 to 5 moments worth clipping, then cuts the one you pick, reframes it to 9:16 to follow whoever is speaking and burns in word-by-word captions. | 🎬 🐍 | Claude Code |
| **[openclip](https://github.com/linzzzzzz/openclip)**<br><sub>linzzzzzz · ⭐ 588</sub> | Downloads or opens a long video such as a livestream, transcribes it, has an LLM pick highlight moments, then cuts them into clips with titles, covers and optional burned-in subtitles. | 🎬 🐍 🔑 | Claude Code, Cursor, Any agent |
| **[hotclip](https://github.com/xixihhhh/hotclip)**<br><sub>xixihhhh · ⭐ 586</sub> | Finds highlight moments in long videos, livestream replays and podcasts and cuts them into vertical captioned clips through an MCP server that an agent can call. 👋 | 🟩 🎬 | Claude Code, Cursor, MCP |
| **[ViralMint](https://github.com/openclaw-easy/ViralMint)**<br><sub>openclaw-easy · ⭐ 232</sub> | Turns long videos into captioned vertical clips on a local timeline, and gives an agent 69 MCP tools to pick, cut, caption, reframe, trim and remove silences. 👋 | 🐍 🟩 🎬 | MCP, Claude Code, Codex, Cursor |
| **[beyondgtaclips](https://github.com/beyondtahir/beyondgtaclips)**<br><sub>beyondtahir · ⭐ 181</sub> | Finds the most viewed GTA 6 streams on YouTube (or takes a stream link), picks the highest-reaction moments and cuts them into vertical 9:16 clips with a hook, word-by-word captions and a posting pack of caption and hashtags. 👋 | 🎬 🐍 | Claude Code, Codex |

**[See all 93 with setup notes →](lists/shorts.md)** · [↑ Back to top](#browse-by-job)

<a id="broll"></a>
### 🎞 B-roll, zooms & effects

Add B-roll, zooms, overlays, transitions and effects to existing footage.

| Tool | What it does | Needs | Works with |
|---|---|---|---|
| **[motion-graphics](https://github.com/Barty-Bart/motion-graphics)**<br><sub>Barty-Bart · ⭐ 1.8k</sub> | Reads your video and its transcript, then renders motion-graphic B-roll clips timed to your words; sister skills cut a subject out of the background with SAM 2.1 and add measured sound effects to a video. 👋 | 🎬 🐍 🟩 | Claude Code, Any agent |
| **[wallstreet-explainer](https://github.com/HeyChengC/wallstreet-explainer)**<br><sub>HeyChengC · ⭐ 1.6k</sub> | Builds a finance or tech explainer short around a talking-host video you supply, adding evidence screenshots, large-type callouts, charts, sound mix and caption timing in 16:9 or 9:16. | 🎬 🐍 🟩 | Claude Code, Codex |
| **[claude-video-effects](https://github.com/Vibha-Ramprakash/claude-video-effects)**<br><sub>Vibha-Ramprakash · ⭐ 1.5k</sub> | Adds one or more of 56 face-aware effects to a talking-head clip, such as text behind your head, punch-ins, checklists or a spotlight, timed to words you name. 👋 | 🎬 🐍 | Claude Code |
| **[adu-motion-video](https://github.com/adunext/adu-motion-video)**<br><sub>adunext · ⭐ 1.2k</sub> | Wraps your edited talking-head video in animated template scenes, timed to your script, with a face-tracked presenter window, subtitles, music and sound effects, and exports an MP4 plus an editable project. | 🟩 🐍 🎬 | Codex, Claude Code, Cursor, Any agent |
| **[SeeCut](https://github.com/YeJe-cpu/SeeCut)**<br><sub>YeJe-cpu · ⭐ 606</sub> | Edits a short talking-head or AI-avatar clip into a motion-graphics short with real screenshots, cards and annotations, then has Gemini watch each version and keeps only versions that beat the last one. | 🎬 🟩 🐍 🔑 | Claude Code |
| **[ytb-edit-kit](https://github.com/Mohcen56/ytb-edit-kit)**<br><sub>Mohcen56 · ⭐ 227</sub> | Tightens your voiceover and builds a YouTube edit on top of it, placing screens, b-roll, GIFs, charts and sound effects on the words you say, in a style you set up once. | 🎬 🐍 🟩 | Claude Code, Codex |
| **[claude-editing-skills](https://github.com/artemnovitckii/claude-editing-skills)**<br><sub>artemnovitckii · ⭐ 159</sub> | Adds word-timed graphics to your talking-head clip in Claude Code, such as panels behind a cut-out of you, split screens, tier lists and image cards, and renders a 1080x1920 reel next to the clip. | 🎬 🟩 🐍 🔑 | Claude Code |
| **[tabretake](https://github.com/gnawbit/tabretake)**<br><sub>gnawbit · ⭐ 141</sub> | Adds click zooms, cursor effects and captions to an existing screen recording, or records a web app walkthrough from saved steps, and exports a README GIF and a 9:16 video. | 🟩 | Claude Code, Codex, Cursor |
| **[eva-video-style](https://github.com/RoverEva/eva-video-style)**<br><sub>RoverEva · ⭐ 129</sub> | Adds motion-graphics templates, sound effects and bilingual burned-in captions around your talking-head footage, keeping the speaker in a window that changes shape from scene to scene. | 🎬 🐍 🟩 | Any agent |
| **[cookbook](https://github.com/naomimetzger/cookbook)**<br><sub>naomimetzger · ⭐ 107</sub> | Gives your agent eleven single-effect recipes for talking-head reels, such as giant spoken words, chest-height captions, a title behind your head and proof photos that pop in, each shown as a still before it renders. 👋 | 🐍 🎬 | Claude Code, Codex, Any agent |

**[See all 48 with setup notes →](lists/broll.md)** · [↑ Back to top](#browse-by-job)

<a id="dub"></a>
### 🌐 Dubbing, voice & translation

Translate, dub, re-voice or clean up speech in a video.

| Tool | What it does | Needs | Works with |
|---|---|---|---|
| **[OpenCreator](https://github.com/krillinai/OpenCreator)**<br><sub>krillinai · ⭐ 15k</sub> | Translates and dubs an existing video by transcribing it, translating the subtitles, adding bilingual subtitles or dubbed audio, and rendering landscape or portrait versions, driven from a desktop workspace or a Codex agent. | 🧩 💳 | Codex |
| **[violin](https://github.com/shang-zhu/violin)**<br><sub>shang-zhu · ⭐ 1.1k</sub> | Transcribes the speech in a video, translates it, adds a synthetic voice-over in the target language and writes subtitles. | 🎬 🐍 💳 | Claude Code |
| **[pivis-video-dubbing-agent-kit](https://github.com/PivisYYY/pivis-video-dubbing-agent-kit)**<br><sub>PivisYYY · ⭐ 101</sub> | Lets an agent run a local pipeline that transcribes an English video, translates it into Chinese, generates Chinese speech and writes bilingual subtitles. | 🎬 🐍 🍎 | Any agent |
| **[AllVoiceLab-MCP](https://github.com/allvoicelab/AllVoiceLab-MCP)**<br><sub>allvoicelab · ⭐ 66</sub> | Gives an MCP client tools to translate and dub the speech in an existing video, remove hard-coded subtitles and pull subtitles out of a video using the AllVoiceLab service. | 🐍 💳 | MCP, Cursor |
| **[perso-dubbing-plugin](https://github.com/perso-ai/perso-dubbing-plugin)**<br><sub>perso-ai · ⭐ 40</sub> | Adds slash commands to coding agents that dub a video into other languages with voice cloning, make and translate SRT subtitles, burn styled subtitles, and cut vertical clips at given timecodes or picked highlights. 👋 | 🟩 💳 | Claude Code, Codex, Cursor |
| **[tachidubb](https://github.com/tachikomared/tachidubb)**<br><sub>tachikomared · ⭐ 39</sub> | Lets an agent dub a YouTube link or local video into one or more of 28 languages with cloned voices, keeping background music, and can stitch several dubs into one showcase reel. | 🎬 🖥️ 🐍 | Claude Code, MCP, Any agent |
| **[StarryVT](https://github.com/Ker0el/StarryVT)**<br><sub>Ker0el · ⭐ 15</sub> | Translates a foreign-language video into Chinese subtitles and Chinese dubbing, burns them into the video, and lets an agent start jobs and check progress through an MCP server. | 🧩 💳 | Claude Code, Codex, Cursor, MCP |
| **[skills](https://github.com/synchronicity-labs/skills)**<br><sub>synchronicity-labs · ⭐ 8</sub> | Gives an agent skills for sync. labs that lip-sync an existing video to new audio, dub it into other languages with matching lips, change a few spoken words, and localize a set of videos. 👋 | 💳 | Claude Code, Codex, Cursor, MCP, Any agent |
| **[khmer-dub-skills](https://github.com/realsannimith/khmer-dub-skills)**<br><sub>realsannimith · ⭐ 6</sub> | Dubs short dramas and video clips into Khmer: separates voice from background music, translates the subtitles, generates a Khmer voice for each character, mixes it back under the music and writes a dubbed video with an SRT file; it can also transcribe Khmer speech into subtitles. 👋 | 🎬 🐍 | Claude Code, Codex, Cursor, Any agent |
| **[video-localize-dub](https://github.com/emstudio010-hub/video-localize-dub)**<br><sub>emstudio010-hub · ⭐ 2</sub> | Turns a Chinese short video into an English version by detecting and removing the original on-screen text, adding English voiceover over the kept background music, and rendering English subtitles. | 🎬 🐍 🟩 🔑 | Claude Code, Any agent |

**[See all 24 with setup notes →](lists/dub.md)** · [↑ Back to top](#browse-by-job)

<a id="audio-color"></a>
### 🎚 Audio & color fixes

Level audio, remove noise, add music beds, correct or grade color.

| Tool | What it does | Needs | Works with |
|---|---|---|---|
| **[skills](https://github.com/Clipwing/skills)**<br><sub>Clipwing · ⭐ 335</sub> | Adds real recorded sound effects from your own library to a finished video or screen recording, each placed on the frame where something happens, while keeping the music and voice. | 🎬 🐍 | Claude Code |
| **[sonic-match-mcp](https://github.com/js713-lab/sonic-match-mcp)**<br><sub>js713-lab · ⭐ 153</sub> | Analyzes a video clip through MCP and suggests license-labeled background music, a short hook window and an FFmpeg ducking recipe for mixing it under speech. | 🎬 🐍 | Codex, Cursor, MCP |
| **[agentic-color-grading](https://github.com/Rahuchpred/agentic-color-grading)**<br><sub>Rahuchpred · ⭐ 27</sub> | Applies a ready-made 10-node cinematic color grade to iPhone Apple Log clips in DaVinci Resolve, adjusts each clip and exports ProRes masters. 👋 | 🧩 | Claude Code |
| **[claude-sound](https://github.com/himanshuparmeshwar-wq/claude-sound)**<br><sub>himanshuparmeshwar-wq · ⭐ 3</sub> | Reads a Premiere Pro timeline, plans sound effects as markers for you to approve, then places your own SFX on empty audio tracks and checks the mix against the voice. | 🎬 🐍 🧩 🍎 | Claude Code, MCP |
| **[reference-color-match](https://github.com/rick8393/reference-color-match)**<br><sub>rick8393 · ⭐ 3</sub> | Matches the color style of a reference image or film still to a frame of your footage, writes a .cube 3D LUT, and applies it to the current clip in DaVinci Resolve through a Resolve MCP. | 🎬 🐍 🧩 | Any agent |
| **[add-sfx](https://github.com/RBYHNDRDS/add-sfx)**<br><sub>RBYHNDRDS · ⭐ 1</sub> | Lets an agent place whooshes, pops and clicks under text, overlays and transitions in a finished video, then mixes them below the voice with FFmpeg. | 🎬 🐍 | Claude Code, Codex, Any agent |
| **[match-color](https://github.com/RBYHNDRDS/match-color)**<br><sub>RBYHNDRDS · ⭐ 0</sub> | Compares a reference shot with a target clip and renders a matched copy with corrected exposure, contrast, saturation and color balance using FFmpeg. | 🎬 🐍 | Claude Code, Codex, Any agent |

**[See all 7 with setup notes →](lists/audio-color.md)** · [↑ Back to top](#browse-by-job)

<a id="editor"></a>
### 🎛 Drive a video editor

Let an agent control Premiere Pro, DaVinci Resolve, CapCut, Final Cut or another editor.

| Tool | What it does | Needs | Works with |
|---|---|---|---|
| **[davinci-resolve-mcp](https://github.com/samuelgursky/davinci-resolve-mcp)**<br><sub>samuelgursky · ⭐ 4.8k</sub> | Lets an agent control DaVinci Resolve Studio through its scripting API to edit timelines, organize the media pool, set up renders, grade color, work in Fusion and Fairlight, and analyze media without changing source files, with agent skills for Claude Code and Codex. 👋 | 🐍 🟩 🧩 | Claude Code, Codex, MCP |
| **[VectCutAPI](https://github.com/sun-guannan/VectCutAPI)**<br><sub>sun-guannan · ⭐ 2.4k</sub> | Lets an agent build CapCut or Jianying drafts through an HTTP API, an MCP server and a skill, adding clips, subtitles, effects, keyframes and audio. | 🐍 🎬 🧩 | Claude Code, MCP |
| **[capcut-cli](https://github.com/renezander030/capcut-cli)**<br><sub>renezander030 · ⭐ 1.4k</sub> | Lets an agent create and edit CapCut or Jianying draft projects from the terminal, adding captions, silence-aware cuts, timing, speed and volume changes, and long-to-short cuts you then open in the editor. | 🟩 🧩 | Claude Code, Codex, Cursor, Any agent |
| **[beutl](https://github.com/b-editor/beutl)**<br><sub>b-editor · ⭐ 1.3k</sub> | Exposes a desktop video compositing editor to an agent over MCP so it can build and change layers, keyframes, effects and shaders on the open project's timeline while you watch. | 🧩 | MCP |
| **[Adobe_Premiere_Pro_MCP](https://github.com/hetpatel-11/Adobe_Premiere_Pro_MCP)**<br><sub>hetpatel-11 · ⭐ 1.1k</sub> | Lets an agent edit your open Adobe Premiere Pro project through MCP: import media, build sequences, razor and trim clips, add transitions, effects, keyframes, captions and color, and export. | 🟩 🧩 | MCP, Claude Code, Codex |
| **[cartcut](https://github.com/cartesiancs/cartcut)**<br><sub>cartesiancs · ⭐ 845</sub> | Exposes the live timeline of the CartCut desktop editor over MCP so an agent can cut from a transcript, add subtitles, trim, move clips and apply motion, transitions and effects, with every change in the app's undo history. 👋 | 🧩 | Claude Code, MCP, Cursor, Codex |
| **[premiere-pro-mcp](https://github.com/leancoderkavy/premiere-pro-mcp)**<br><sub>leancoderkavy · ⭐ 656</sub> | Connects an agent to Adobe Premiere Pro through a local MCP server so it can inspect projects, edit the timeline, organize bins and check exports, with read-only checks before any change. | 🟩 🧩 | MCP, Claude Code, Codex, Cursor |
| **[velorn](https://github.com/VelornLabs/velorn)**<br><sub>VelornLabs · ⭐ 564</sub> | Provides a desktop video editor with a local MCP server of more than 100 tools that let an agent inspect the timeline, preview and apply edits, add captions and start exports. | 🧩 | Claude Code, Codex, Cursor, MCP |
| **[video-editor-skills](https://github.com/appariciojunior/video-editor-skills)**<br><sub>appariciojunior · ⭐ 533</sub> | Teaches Claude Code to make a first-pass edit of a YouTube vlog in DaVinci Resolve Studio: cutting retakes and dead air, placing B-roll, adding music and captions, and exporting. | 🎬 🐍 🧩 | Claude Code |
| **[resolve-claude-mcp](https://github.com/barckley75/resolve-claude-mcp)**<br><sub>barckley75 · ⭐ 411</sub> | Lets an agent control DaVinci Resolve Studio to edit timelines, grade color, run Resolve's scene cut detection, reframing, subtitles and voice isolation, and queue renders, with local Whisper transcription on Apple Silicon. | 🐍 🧩 | MCP |

**[See all 164 with setup notes →](lists/editor.md)** · [↑ Back to top](#browse-by-job)

<a id="engine"></a>
### 🧰 Agent editors & toolkits

Full agent-driven editors, timelines and FFmpeg toolkits that cover several jobs at once.

| Tool | What it does | Needs | Works with |
|---|---|---|---|
| **[hyperframes](https://github.com/heygen-com/hyperframes)**<br><sub>heygen-com · ⭐ 105k</sub> | Lets your agent build a video as HTML and render it to MP4, including captions, overlays, color looks and music placed over your own footage, or rebuild an existing video as an editable project. 👋 | 🟩 🎬 | Claude Code, Codex, Cursor, Any agent |
| **[video-use](https://github.com/browser-use/video-use)**<br><sub>browser-use · ⭐ 32k</sub> | Chat with your agent about a folder of raw takes and get a finished edit back: it cuts filler words and dead space, color grades, adds audio fades and burns in subtitles. 👋 | 🎬 🐍 💳 | Claude Code, Codex, Any agent |
| **[Concat](https://github.com/jub0t/Concat)**<br><sub>jub0t · ⭐ 28k</sub> | Offers a free desktop video editor with a built-in MCP server so an agent can import footage, cut, add captions, titles, keyframes and effects, preview frames and export. 👋 | 🧩 | Claude Code, MCP |
| **[ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill)**<br><sub>kajisho5 · ⭐ 17k</sub> | Gives your agent 41 local FFmpeg tools to cut, remove silence, caption, reframe, level loudness, grade and export footage, and checks each result against the target platform before reporting back. 👋 | 🎬 🐍 🟩 | Claude Code, Cursor, Codex, MCP |
| **[FireRed-OpenStoryline](https://github.com/FireRedTeam/FireRed-OpenStoryline)**<br><sub>FireRedTeam · ⭐ 3.8k</sub> | Assembles your clips into a narrated, music-backed edit through chat, lets you cut, swap or reorder clips and restyle text by asking, and can rough-cut speech videos by removing filler words and repeats. | 🐍 💳 | Claude Code, Codex, Any agent |
| **[OpenChatCut](https://github.com/0xsline/OpenChatCut)**<br><sub>0xsline · ⭐ 3.6k</sub> | Runs a local multitrack video editor that Claude Code, Codex or its built-in agent edits over MCP: text-based cuts, pause removal, captions, effects, audio mixing and reframing, all kept as editable timeline changes you approve. 👋 | 🟩 🧩 | Claude Code, Codex, MCP |
| **[herk-edit-kit](https://github.com/nateherkai/herk-edit-kit)**<br><sub>nateherkai · ⭐ 3.6k</sub> | Edits your own recording with Codex or Claude Code: cuts dead air and spoken mistakes after you approve them, plans the story, and adds captions, B-roll, music and HyperFrames motion graphics, including 9:16 reels. | 🟩 🎬 | Claude Code, Codex |
| **[agent-video-toolkit](https://github.com/digitalsamba/agent-video-toolkit)**<br><sub>digitalsamba · ⭐ 3k</sub> | Makes explainer, demo and release-note videos from templates, and also cuts an existing video into 9:16 or 1:1 clips with face tracking, burned subtitles, transcript highlights and redubbing. | 🟩 🐍 🎬 🔑 | Claude Code, Codex, MCP |
| **[baocut](https://github.com/JimLiu/baocut)**<br><sub>JimLiu · ⭐ 2k</sub> | Gives your agent a desktop timeline editor it drives by command to transcribe, subtitle, translate and dub, cut filler and pauses from talking-head footage, stabilize or grade clips and make shorts, which you then review and adjust. 👋 | 🎬 🧩 | Claude Code, Codex, Cursor, MCP |
| **[ghost-editor](https://github.com/kurbaitaev/ghost-editor)**<br><sub>kurbaitaev · ⭐ 1.4k</sub> | Turns a raw talking-head phone take into a finished vertical reel: it picks the best take of each line, trims pauses, adds word-timed captions, motion scenes, sound effects and B-roll in one of 21 named styles. 👋 | 🎬 🐍 🟩 🍎 | Claude Code, Codex |

**[See all 212 with setup notes →](lists/engine.md)** · [↑ Back to top](#browse-by-job)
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

[Suggest a tool](https://github.com/aifiredotco/awesome-claude-video-editing/issues/new?template=suggest-a-tool.yml) with the repo link and one line on what it edits, or [fix an entry](https://github.com/aifiredotco/awesome-claude-video-editing/issues/new?template=fix-an-entry.yml) that is wrong or out of date. See [CONTRIBUTING.md](CONTRIBUTING.md). We review every suggestion.

## Related lists

- [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills): all kinds of agent video skills, including generation.
- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code): Claude Code resources in general.
- [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills): agent skills across every topic.

---

Made by [AI Fire](https://www.aifire.co/?utm_source=github&utm_medium=readme&utm_campaign=awesome-claude-video-editing). Part of [1 Product a Day](https://github.com/aifiredotco/1-product-a-day). The list is [CC0](LICENSE): copy it freely.
