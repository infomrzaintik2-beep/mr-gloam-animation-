# Status (7 Dec 2026)

## Done
- Studio set up offline; `render.sh` works.
- Demo v2: `studio/src/stadium/` (Stadium, Lifter "Bruno", Demo2), compositions `Demo2` and `Demo2Board`.
  Shots: barbell swing, face-off, impact frame, 1000 LB insert, hologram, close-up. About 6.7 s, silent.
  Outputs: `renders/demo_v2.mp4`, `renders/board_v2.jpg`. Board checked by eye; the video's motion not yet reviewed.

## Next
1. Get the user's notes on demo v2.
2. Ask: topic for the first episode, and voice (ElevenLabs key / own recording / silent). Then script for approval.
3. Ideas: hand close-ups with the ankle weight, shattering plates, wide crowd high angle, better hologram figure, sound.

## Episode 1: `jensen-spy-trap` (7 Dec 2026)
- Topic + voiceover script saved word for word: `studio/src/episodes/jensen-spy-trap/script.md` (done, pushed).
- Main character locked: Jensen Huang (see STYLE.md, `reference/jensen_character_ref.jpg`). `pip` not used.
- Fact-check done: `studio/src/episodes/jensen-spy-trap/sources.md` (3 wording flags waiting for user's decision).
- Repo is now PRIVATE (checked 7 Dec). Voiceover pushed: `studio/public/jensen-spy-trap/voice.mp3` (10 min 21 s, mono 128 kbps).
- User decided to IGNORE the 3 wording flags in sources.md: script stays exactly as is.
- Shot list not started.

## Note
The user's rar also held earlier work (a "no-sleep" script, voiceover mp3 and words.json, two studio folders).
Not pushed because the repo is public. Ask for the rar if that episode is needed.

## Word timings (7 Dec 2026)
- `studio/src/episodes/jensen-spy-trap/words.json` done (1643 words). Made offline by `tools/align_words.py <slug>`
  (no Whisper available: HF blocked). Sentence starts/ends are tight (~0.1-0.2 s); words inside a sentence are estimates
  by syllable weight. Cuts should land on sentence/pause starts where possible. Voice is NOT tightened (voice.mp3 used as is, 621.24 s).

## Shot list (7 Dec 2026)
- `studio/src/episodes/jensen-spy-trap/shots.md` written: see file for count, one line per shot with status (todo/drawn/animated).
  Made by `tools/make_shots.py` (visual plan inside; re-run keeps statuses). Edit visuals there or directly in shots.md.

## Cast (7 Dec 2026)
- `LOOKS.jensen` + `guestA-E` exist in `studio/src/engine/rig.tsx`; cast sheet `renders/jensen_cast_v1.png` (composition `JensenCast`).

## Episode composition (8 Dec 2026)
- `tools/make_timeline.py` builds `studio/src/episodes/jensen-spy-trap/timeline.json` from shots.md (398 shots, 18637 frames, voice.mp3).
- Composition `JensenSpyTrap` (+ `JensenSpyTrapBoard`) is registered; every `todo` shot shows a placeholder card (id, narration, visual note).
- Finished shots go in `studio/src/episodes/jensen-spy-trap/shots/S###.tsx` and are registered in `shots/index.ts` (DRAWN map).
- Push uses a token only via `git -c http.extraheader=...`; the token is never stored in the repo or remote URL.

## Shots drawn (8 Dec 2026)
- BAR set: `studio/src/jensen/BarSet.tsx` (BarBack window/neon/clock, BarTable, BarGuests). S001 drawn (`renders/S001_v1.png`), waiting for user's look.
- Still check: `cd studio && npx remotion still src/index.ts JensenSpyTrap out/x.png --frame=<global frame>` (+ browser flags as in render.sh).

- S002-S009 drawn (`studio/src/episodes/jensen-spy-trap/shots/P01.tsx`, same BAR set, new cameras; `renders/board_P01_v1.jpg`). Paragraph P01 (S001-S009) done. Alice = guestB, neutral face.
- Board render: `npx remotion render src/index.ts JensenSpyTrapBoard out/b --sequence --image-format=jpeg --frames=0-8 ...`

- S010-S018 drawn (`shots/P02.tsx`; `renders/board_P02_v1.jpg`). P02 + P03 done. Known polish later: S018 glass not attached to hand.

- S019-S038 drawn (`shots/P04.tsx`; `renders/board_P04_v1.jpg`). P04 + P05 done. Polish later: Capitol shots (Jensen overlaps columns).

- S039-S077 drawn with the NEW data-driven system (P06-P10): `shots/lib.tsx` (icons/stage), `shots/auto.tsx` (scene -> shot, auto camera variants for "same scene, new angle"), `shots/scenes_a.tsx` (scene defs), registered in `shots/scenes_index.ts`. Boards: `renders/board_P06_v1_*.jpg`.
- HOW TO ADD SHOTS: add a scene `S###: W(World, caption, sub)` for each NON-variant shot in a new `scenes_b.tsx`, spread it into `SCENES` in `scenes_index.ts`, update `HAND` set size in `shots/index.ts` only for hand-drawn ones (S001-S038). Variants ("same scene, new angle") are automatic.
- Polish later: S051 race figures small; S066 label overlap.

- S078-S270 drawn (`shots/scenes_b.tsx` = S078-S173, `shots/scenes_c.tsx` = S176-S270). Contact sheets of unique scenes: `renders/board_scenes_1..5.jpg`. Captions keep claims attributed ("reportedly", outlet names). Polish later: caption bar covers some labels (S187, S170), stairs shots plain.

- S271-S398 drawn (`shots/scenes_d.tsx`, registered in `scenes_index.ts`; variants automatic). All 398 shots now drawn. Type-check OK; stills S273/S347/S398 rendered without errors. Captions stay attributed ("reportedly", "unproven", "one possibility, not a finding"). Contact sheet of 12 sample scenes: `renders/board_scenes_6.jpg` (overlaps in S316/S364/S378/S391/S398 already fixed). Polish later: S364 flag touches the "hawks" label, S296 blindfold is plain, caption bar may cover small labels.

## Next action
Render the full film in background (`./render.sh JensenSpyTrap out/jensen.mp4`, long: use nohup + poll, 1 CPU core), then review motion and fix the polish items above. Then mix voice.mp3 (-14 LUFS) for the final mp4. Do not ask the user for permission (HANDOFF rule).
