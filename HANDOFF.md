# Handoff: Mr Gloam animation channel (read this first)

Owner (and his brother) write Roman Urdu: reply in Roman Urdu.

## Rules
- Commit and push to this repo after EVERY step (session limits hit without warning).
- This repo is PUBLIC: never commit tokens, API keys, the sample video, or private voiceovers.
- Original characters only. Every number in a script must be sourced.
- Show stills to the user before long renders. Deliver files via /mnt/user-data/outputs.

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
