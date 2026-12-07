#!/usr/bin/env python3
"""Word timings for an own-recording voiceover without any model (no Whisper offline).
Method: ffmpeg silencedetect -> DP matches script sentences to silence-bounded stretches
(by expected speech length) -> words spread by syllable weight over speech-only time.
Usage: align_words.py <slug>   (run from repo root)   Output: studio/src/episodes/<slug>/words.json
Accuracy: sentence starts/ends are tight (~0.1-0.2 s), words inside a sentence are estimates."""
import re, sys, json, subprocess, bisect
slug = sys.argv[1]
mp3 = f'studio/public/{slug}/voice.mp3'
script = open(f'studio/src/episodes/{slug}/script.md', encoding='utf-8').read().split('\n---\n', 1)[1]
txt = subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',mp3,'-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],
                     capture_output=True, text=True).stderr
dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',mp3]))
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', txt)]
en = [(float(a), float(b)) for a, b in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)', txt)]
sil = []
for i, (e, d) in enumerate(en):
    s = st[i] if i < len(st) else e - d
    sil.append((max(0, e - d), e))
sil = [(s, e) for s, e in sil if e > s]
lead = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
# speech-time function
sil_in = [(s, e) for s, e in sil if s >= lead - 1e-6]
cum = [0.0]; 
for s, e in sil_in: cum.append(cum[-1] + (e - s))
def sp(t):  # speech seconds before real time t
    i = bisect.bisect_right([s for s, _ in sil_in], t)
    c = cum[i-1] if i else 0.0
    if i and t < sil_in[i-1][1]: return t - c - (t - sil_in[i-1][0]) - 0 if False else sil_in[i-1][0] - cum[i-1] - lead*0 - 0 + 0 if False else (sil_in[i-1][0] - cum[i-1])
    return t - cum[i]
def inv(x):  # real time at speech time x
    lo, hi = 0.0, dur
    for _ in range(40):
        m = (lo + hi) / 2
        if sp(m) < x: lo = m
        else: hi = m
    return hi
# tokens
paras = [p for p in script.strip().split('\n\n') if p.strip()]
ABBR = re.compile(r'^(?:[A-Za-z]\.){2,}$|^(?:Mr|Mrs|Ms|Dr|St|Jr|Sr)\.$')
sents = []
for p in paras:
    toks = p.replace('\n', ' ').split()
    cur = []
    for t in toks:
        cur.append(t)
        if re.search(r'[.?!]["”’\')]*$', t) and not ABBR.match(t):
            sents.append(cur); cur = []
    if cur: sents.append(cur)
def wt(w):
    core = re.sub(r"[^\w']", '', w)
    if re.search(r'\d', core): return 0.7 * len(core) + 1
    return max(1, len(re.findall(r'[aeiouyAEIOUY]+', core))) + 0.15 * len(core) * 0 + 0.1
W = [sum(wt(t) for t in s) for s in sents]
S = sp(dur) - sp(lead)
rate = S / sum(W)
# candidate boundaries: silences of >= 0.2 s (plus start/end)
cand = [(lead, lead)] + [(s, e) for s, e in sil_in if e - s >= 0.2 and s > lead + 0.3 and e < dur - 0.1] + [(dur, dur)]
M, N = len(cand), len(sents)
INF = 1e18
best = [[INF]*M for _ in range(N+1)]; prev = [[-1]*M for _ in range(N+1)]
best[0][0] = 0
for i in range(1, N+1):
    exp = W[i-1] * rate
    for j in range(M):
        if best[i-1][j] >= INF: continue
        a = sp(cand[j][1])
        for k in range(j+1, M):
            d = sp(cand[k][0]) - a
            if d > exp * 2.2 + 1.5: break
            c = best[i-1][j] + (d - exp) ** 2 / (exp + 0.5) - (1.2 * min(cand[k][1] - cand[k][0], 0.8) if k < M-1 else 0)
            if c < best[i][k]: best[i][k] = c; prev[i][k] = j
k = M - 1; path = [k]
for i in range(N, 0, -1):
    k = prev[i][k]; path.append(k)
path = path[::-1]
out = []
for i, s in enumerate(sents):
    a, b = sp(cand[path[i]][1]), sp(cand[path[i+1]][0])
    tot = sum(wt(t) for t in s); acc = 0.0
    for t in s:
        w = wt(t)
        m = re.match(r"^[^\w]*([\w'’%$.\-/&,]*?\w[\w'’%$]*|\w)(.*)$", t)
        word = re.sub(r'[“”"\u2018\u2019]', '', t).rstrip('.,?!:;—-…)"”')
        punc = t[len(t.rstrip('.,?!:;—-…)"”')):] if t.rstrip('.,?!:;—-…)"”') else ''
        ws, we = a + (b - a) * acc / tot, a + (b - a) * (acc + w) / tot
        out.append({'w': word, 's': round(inv(ws), 3), 'e': round(inv(we) if we < b else cand[path[i+1]][0], 3), 'p': punc})
        acc += w
for x in out:  # a word never starts inside a pause (start -> pause end) nor ends inside one (end -> pause start)
    for a_, b_ in sil_in:
        if a_ - 1e-3 <= x['s'] < b_ - 1e-3: x['s'] = round(b_, 3)
        if a_ + 1e-3 < x['e'] <= b_ + 1e-3: x['e'] = round(a_, 3)
for x, y in zip(out, out[1:]):
    if y['s'] < x['e']: x['e'] = y['s']
    if x['e'] <= x['s']: x['e'] = round(x['s'] + 0.05, 3)
json.dump(out, open(f'studio/src/episodes/{slug}/words.json', 'w'), indent=1, ensure_ascii=False)
print(len(out), 'words,', N, 'sentences; last word ends', out[-1]['e'], 'of', round(dur, 2))
bad = [(i, sents[i][0], round(sp(cand[path[i+1]][0]) - sp(cand[path[i]][1]), 2), round(W[i]*rate, 2)) for i in range(N)
       if abs((sp(cand[path[i+1]][0]) - sp(cand[path[i]][1])) - W[i]*rate) > 0.45*W[i]*rate + 0.8]
print('suspect sentences (actual vs expected speech s):', bad[:15])
