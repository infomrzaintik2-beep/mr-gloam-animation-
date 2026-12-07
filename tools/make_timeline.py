#!/usr/bin/env python3
"""Builds studio/src/episodes/jensen-spy-trap/timeline.json from shots.md (one segment per shot, cuts at shot starts,
gaps between shots are absorbed by the previous shot). Re-run after editing shot times. Run from the repo root."""
import re, json
EP = 'studio/src/episodes/jensen-spy-trap'
FPS, VOICE_S = 30, 621.24
rows = []
for ln in open(f'{EP}/shots.md', encoding='utf-8'):
    m = re.match(r'- (S\d+) \| ([\d.]+)-([\d.]+) \| (\w+) \| "(.*?)" \| (.*)$', ln.rstrip('\n'))
    if m: rows.append(m.groups())
total = round(VOICE_S * FPS)
segs, shots, fx = [], [], []
for i, (sid, a, b, st, line, note) in enumerate(rows):
    fa = 0 if i == 0 else round(float(a) * FPS)
    fb = total if i == len(rows) - 1 else round(float(rows[i + 1][1]) * FPS)
    n = max(1, fb - fa)
    segs.append(dict(shot=sid, a=fa, b=fa + n, t0=0, t1=n, line=line))
    shots.append(dict(id=sid, size='', key=min(n - 1, 12), len=n, first=fa, line=line, note=note))
    if i: fx.append(dict(kind='flash', f=fa, color='#FFFFFF', o=0.55))
json.dump(dict(slug='jensen-spy-trap', title="THE ENTIRE STORY OF JENSEN HUANG'S SPY TRAP", fps=FPS, total=total,
               segments=segs, shots=shots, fx=fx, audio=dict(voice='jensen-spy-trap/voice.mp3', voiceVol=1)),
          open(f'{EP}/timeline.json', 'w'), indent=1)
print(len(rows), 'shots,', total, 'frames')
