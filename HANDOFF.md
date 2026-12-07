# Handoff: Mr Gloam animation channel (read this first)

Owner (and his brother) write Roman Urdu: reply in Roman Urdu.

## Rules
- **USER ORDER (8 Dec 2026, TOP PRIORITY, overrides everything below): NEVER STOP WORKING.** Do not pause to report progress,
  do not wait for a reply, do not end your turn after a step. Keep going shot after shot, paragraph after paragraph, until the
  whole task in STATUS.md "Next action" is finished (or a real limit hits). Do NOT make or show storyboards / contact sheets /
  stills to the user and do not ask for review. Just work, commit and push to `main` on GitHub after EVERY step, then start the
  next step immediately. The user must never have to repeat this. If a step is impossible in this environment (e.g. a render longer
  than the command limit), switch to the next possible step, never stop to explain. Only the final short message at the very end.
- **USER ORDER (8 Dec 2026, highest priority): NEVER ask the user for permission or "is this OK?".** He already gave all
  details. Just work, make the call yourself, commit and push to `main` after every step. Do NOT send stills/boards;
  do NOT wait for approval before continuing. Ask only if something is truly missing (e.g. a file).
- Commit and push to this repo after EVERY step (session limits hit without warning).
- This repo is PUBLIC: never commit tokens, API keys, the sample video, or private voiceovers.
- Original characters only. Every number in a script must be sourced.
- Do NOT send stills or storyboards to the user. Only the final deliverable goes to /mnt/user-data/outputs.

## Goal
Videos in the style of the user's sample `pro_final_navidia.mp4` (25 s, see `reference/sample_contact_sheet.jpg`):
daylight stadium, weightlifter vs small white-head hero, 1000 LB inserts, speed lines, impact frame,
white line-art hologram, crowd, a cut every 1-2 s.
Limit (user accepted): code-drawn flat vector cannot match the sample's painted detail. For that, write
per-shot prompts for an AI video generator.

## Layout
- `studio/` Remotion project (what-if-animation skill's studio + our `src/stadium/`)
- `skill/` the skill's SKILL.md, references, scripts (MIT, see skill/LICENSE)
- `render.sh` renders a composition (installs deps, uses Playwright Chrome; 1 CPU core)
- `renders/` finished clips and boards

## Workflow (user approved)
topic + script -> voice (ElevenLabs key `ELEVENLABS_API_KEY`, own recording, or silent) -> shot list
-> storyboard (user reviews) -> animate -> sound, -14 LUFS -> final mp4.

## Status
See STATUS.md.

## Style
Read STYLE.md. It is locked.

## Team relay (several Claude sessions finish one video, one at a time)
1. Start: `git pull`, read HANDOFF.md, STYLE.md, STATUS.md.
2. Each episode lives in `studio/src/episodes/<slug>/`. Save the user's topic and voiceover script there
   word for word (`script.md`) and push before any other work. Do not rewrite the script unless asked.
3. Keep the shot list in `studio/src/episodes/<slug>/shots.md` with a status per shot (todo / drawn / animated).
4. One shot = one file where possible. After EACH shot: type-check, update shots.md and STATUS.md, commit, push.
   Never leave work uncommitted; the limit can hit at any moment.
5. STATUS.md always ends with the single next action.
6. Do not redo finished shots unless the user asks.

## Where the user's data lives
All topic/script/notes from the user go into the repo (episode folder) so the user only sends the start prompt to each Claude.
Audio only after the repo is Private. Never commit tokens.
