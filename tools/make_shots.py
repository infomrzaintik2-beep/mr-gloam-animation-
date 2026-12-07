#!/usr/bin/env python3
"""Builds studio/src/episodes/jensen-spy-trap/shots.md from words.json + the visual plan below.
Re-running OVERWRITES shots.md (status marks are kept: it reads the old file and copies each shot's status by id)."""
import re, json, os
EP = 'studio/src/episodes/jensen-spy-trap'
words = json.load(open(f'{EP}/words.json'))
script = open(f'{EP}/script.md', encoding='utf-8').read().split('\n---\n', 1)[1]
paras = [p for p in script.strip().split('\n\n') if p.strip()]
CAM = ['wide', 'medium', 'close-up', 'insert/detail', 'low angle', 'over-shoulder', 'push-in', 'reaction']

# (set, [(trigger words from the narration ('' = paragraph start), visual direction; TEXT: = on-screen text)])
V = [
 ('BAR', [('', 'Night, Taipei skyline through the window, neon sign. Small bar, group of suits round a table drinking whiskey (AI-industry crowd, faces neutral). TEXT: "Taipei, June 2024" + clock past midnight'),
          ('a group of big names', 'Table wide: five generic men and women, glasses of whiskey, one woman (Alice, neutral face, only a silhouette-level design) in the middle'),
          ('then a woman', 'Close-up of her hand raising a finger, bet gesture; others turn heads'),
          ('walk through that door', 'Bar door, still closed, warm light at the edge. Push-in. Jensen is NOT shown yet')]),
 ('BAR', [('', 'Reaction shots: the group shaking heads, smirks, one laughs'),
          ('Jensen is the founder', 'Jensen portrait card (flat-vector, leather jacket) with Nvidia logo-like green eye mark (original, not the real logo). TEXT: "Jensen Huang, founder & CEO, Nvidia"'),
          ('one of the richest', 'Pile of gold coins/skyline of towers icon behind him, quick count-up bar'),
          ('He is not showing up', 'Clock at midnight, empty bar door, tiny dare speech bubble crossed out')]),
 ('BAR', [('', 'Door opens, light spills in, Jensen steps in (full character reveal, friendly wave)'),
          ('sits down', 'Medium: he pulls a chair and sits among the group'),
          ('takes a shot', 'Close-up: shot glass raised, clink, he drinks. Group cheers')]),
 ('BAR', [('', 'Group laughing, glasses clinking, warm bar light'),
          ('They had no idea', 'Slow push-in on the laughing group, light starts to dim'),
          ('opening scene', 'Film-clapper icon "Scene 1" flashes over the table'),
          ('strangest scandals', 'Headline wall flicker: blank newspaper front pages with "SCANDAL" stamp (no real outlet names)')]),
 ('BAR', [('', 'Back to Alice silhouette at the table, then dark red tint. TEXT: "U.S. officials say"'),
          ('may have been working', 'Chinese-intelligence icon (generic red star + eye, no real emblem). TEXT: "reportedly"'),
          ('Jensen would admit', 'Quick-fire icon sequence: heart cracked, resignation letter, door out, door back in'),
          ('sit in front of Congress', 'Capitol dome flat-vector, Jensen at witness table'),
          ('smuggled into China', 'Chip boxes on a conveyor crossing a border line toward a red map'),
          ('the entire story', 'Title card: "THE ENTIRE STORY OF JENSEN HUANG\'S SPY TRAP" on bright flat background')]),
 ('CHIPS', [('', 'Hologram-style white line-art Nvidia-like chip rotating (reuse hologram kit). TEXT: "What does Nvidia sell?"'),
            ('Every major AI system', 'Grid of AI server racks lighting up one by one'),
            ('the best ones come from Nvidia', 'Podium: three chips, Nvidia-green one on top'),
            ('If AI is a war', 'Battlefield map flat-vector, chips as crates'),
            ('arms dealer', 'Jensen as a stall seller with a crate of chips, flat comic beat')]),
 ('MAP', [('', 'Flat map USA vs China, race track drawn between them. TEXT: "AI race"'),
          ('President Trump has put it bluntly', 'Podium with generic flat-vector president figure (no face detail). TEXT: "Trump: whoever wins AI wins" (attributed)'),
          ('If China pulls ahead', 'Race track: China runner jumps ahead, military + camera icons pop'),
          ('October 2022', 'Calendar page "Oct 2022", Commerce Department building flat-vector'),
          ('export controls', 'Stamp "EXPORT CONTROLS" slams onto a chip crate; red barrier across the map')]),
 ('MONEY', [('', 'Four big tech tower silhouettes (Google, Amazon, Microsoft, Meta as generic coloured blocks with names as text)'),
            ('hundreds of billions', 'Money rain falling into a funnel'),
            ('lands at Nvidia', 'Funnel pours onto the Nvidia building; counter ticks up')]),
 ('MAP', [('', 'Hand with a "?" reaching for chips behind glass labelled "No export"'),
          ('China wants the chips', 'China silhouette with hungry-eyes icon'),
          ("can't legally buy", 'Red lock on the chip crate'),
          ('another way', 'Dotted path sneaking around the lock, magnifier icon')]),
 ('OFFICE', [('', 'Spotlight on an empty chair, name card appears: "Alice Huang"'),
             ('No relation to Jensen', 'Split screen: Jensen card and Alice card with "=/=" sign. TEXT: "No relation"'),
             ('total coincidence', 'Two identical name tags "HUANG" with a shrug icon')]),
 ('OFFICE', [('', 'Résumé page flat-vector with Alice avatar (neutral). TEXT: "Her career, per Washington Post"'),
             ('journalist at Chinese state broadcasters', 'Microphone + TV icon, step 1 on a staircase'),
             ('HSBC and CITIC', 'Bank building icons, step 2'),
             ('deputy general manager', 'Shanghai skyline + step 3 "private equity firm"'),
             ('almost none of it', 'Stamp "UNCONFIRMED" over the résumé'),
             ('Dennis Wilder', 'Lower-third card: "Dennis Wilder, former CIA China analyst (reportedly)"'),
             ('legend', 'Dictionary-style card: "legend = spy slang for a manufactured cover story"')]),
 ('OFFICE', [('', 'Question mark over two silhouettes. TEXT: "How did they meet?"'),
             ('Wall Street Journal', 'Newspaper card "According to the Wall Street Journal"'),
             ('her husband', 'Kang Wei new flat-vector investor character beside Alice (rings icon), TEXT: "Kang Wei, investor"'),
             ('eight to ten years', 'Calendar flipping pages, "8-10 years" badge between Kang and Jensen'),
             ('at least two years', 'Kang looking at a phone, calendar "2 yrs". Neutral expression'),
             ('personal assistant', 'Name tag swap: "wife" -> "personal assistant" with "reportedly"')]),
 ('TRAVEL', [('', 'World map pins hopping: Singapore, Taipei, Shanghai'),
             ('Nvidia offices', 'Nvidia-like office exterior, two small figures walking'),
             ('golf resorts', 'Golf course flat-vector, California palm trees, two golf carts'),
             ('May 2025', 'Calendar "May 2025", Taipei restaurant exterior at night'),
             ('posed for a photo', 'Camera flash, polaroid of the two figures'),
             ('kissed Jensen on the cheek', 'Polaroid close-up, tiny heart pops; kept neutral and brief'),
             ('Then they left together', 'Door closing behind two silhouettes')]),
 ('CHIPS', [('', 'Footprints trail made of chips on a dark-blue map. TEXT: "Follow the chips"')]),
 ('SINGAPORE', [('', 'Calendar "March 2023", Singapore skyline (Marina-Bay-like towers, generic)'),
                ('took over a Singapore company', 'Hand swaps a sign on a building door: "Megaspeed"'),
                ('neocloud', 'Hologram cloud made of server racks. TEXT: "neocloud = rents computing power"'),
                ('Reuters reviewed filings', 'Paper filings stamped "Reuters review"'),
                ('33 million', 'Bar chart: tiny bar "$33M (2023)"'),
                ('3 billion', 'Bar shoots up "$3B (2024)"'),
                ('ninety times', 'Giant "90x" slam text, shake')]),
 ('SINGAPORE', [('', 'Director list board: Alice name card slides off'),
                ('ownership moved', 'Arrow from Megaspeed to another entity box. TEXT: "CBS News reports she controlled it"'),
                ('says she left in August 2025', 'Calendar "Aug 2025", TEXT: "Megaspeed says"'),
                ('denies any wrongdoing', 'Stamp "DENIES WRONGDOING" (Megaspeed statement)'),
                ('official Nvidia cloud partner', 'Partner badge on a data centre')]),
 ('MONEY', [('', 'Alarm light flashing over Washington dome. TEXT: "The numbers that panicked Washington"'),
            ('The Information reported', 'Card "The Information reported (reportedly)"'),
            ('7.5 billion', 'Money bag stack, "$7.5B" counter, chips flow to Chinese companies'),
            ('Bloomberg reported', 'Card "Bloomberg reported"'),
            ('fifty thousand chips', 'Chip crates pile "50,000 (reportedly)", arrow bypasses the data centre'),
            ('rejects the allegations', 'Stamp "MEGASPEED REJECTS" + scales icon')]),
 ('MALAYSIA', [('', 'Malaysian data centre exterior, palm trees, car arriving. TEXT: "Late 2024, Malaysia"'),
               ('Commerce Department official', 'Official figure with clipboard (new simple character)'),
               ('still sitting in their shipping boxes', 'Reveal: rows of racks with chips still in shipping boxes'),
               ('boxes should be open', 'Open box vs sealed box side by side'),
               ('So where were they going', 'Big "?" over the sealed crates')]),
 ('MALAYSIA', [('', 'Singapore police-like investigator figure with magnifier (generic)'),
               ('U.S. agencies started watching', 'Surveillance dashboard on a screen, Alice photo frame (neutral)'),
               ('American citizen', 'Jensen frame appears beside hers, string connecting. TEXT: "reportedly"'),
               ("world's most valuable chip company", 'Nvidia tower rising above others'),
               ('talks regularly with the president', 'Phone call icon between Jensen and generic president silhouette')]),
 ('OFFICE', [('', 'Two-column board: "Moving chips" then "Passing information"'),
             ('came to believe', 'Officials around a table (generic), TEXT: "U.S. officials believe (reportedly)"'),
             ("Ministry of State Security", 'Generic red-star building. TEXT: "China\'s MSS (per officials)"'),
             ('Two jobs', 'Number "2" slam'),
             ('nudge Nvidia', 'Arrow pushes chips toward China'),
             ('collect intelligence', 'Magnifier over a chip blueprint; TEXT: "per officials, unproven"')]),
 ('NEWS', [('', 'Government corridor, closed door with "CONFIDENTIAL" stamp'),
           ('October 29, 2026', 'Calendar "Oct 29, 2026", front page of a newspaper slides in'),
           ('The New York Times broke the story', 'Card "The New York Times reported"'),
           ('Chinese intelligence asset', 'Headline text: "U.S. intelligence believes Alice Huang was a Chinese intelligence asset" attributed to NYT'),
           ('intimate relationship', 'Subtle heart-crack icon, Jensen reaction close-up')]),
 ('OFFICE', [('', 'Nvidia HQ exterior, press crowd outside'),
             ('Within days', 'Calendar flips'),
             ('wrote to employees', 'Jensen at desk typing a letter, envelopes fly out'),
             ('cheated on his wife', 'Letter close-up: "I have no excuse" (paraphrase, attributed)'),
             ('never named Alice', 'Letter with name blank, magnifier finds no names'),
             ('independent investigation', 'Board table, magnifying glass over documents')]),
 ('NEWS', [('', 'News tickers: "more reports" (generic), Nvidia employees silhouettes'),
           ('The stock slid', 'Stock chart red slide'),
           ('mid-November', 'Calendar "mid-Nov"'),
           ('resigning', 'Jensen hands over badge and jacket sleeve gesture; TEXT: "CEO, President, Board member"'),
           ('Colette Kress', 'New character "CFO Colette Kress" sits down at CEO desk. TEXT: "Interim CEO"')]),
 ('OFFICE', [('', 'Petition scroll growing longer'),
             ('Elon Musk', 'Generic tech-founder silhouette giving thumbs up. TEXT: "supporters incl. Elon Musk"'),
             ('November 17', 'Calendar "Nov 17"'),
             ('did not intend to reinstate', 'Board chair figure shaking head, "NO" stamp')]),
 ('WHITEHOUSE', [('', 'Calendar "Monday, Nov 23", board room, decision vote'),
                 ('reversed itself', 'Big U-turn arrow slams over the "NO" stamp -> "YES"'),
                 ('Trump and Vice President Vance', 'Two generic silhouettes at a phone over the weekend (calendar Sat/Sun)'),
                 ('legal assurances', 'Document with seal handed across'),
                 ('exonerated', 'Quote card: Trump later called Jensen "exonerated"'),
                 ('no national security risk', 'Board statement card "No national-security risk"'),
                 ('thirty percent', 'Stock chart rockets up, "about 30%" badge (not exact)')]),
 ('WHITEHOUSE', [('', 'Jensen back at the CEO desk, friendly wave'),
                 ('better CEO', 'Pledge hand-on-heart gesture'),
                 ('did not extend to Alice Huang', 'White House door with a rope; Alice card stays outside the rope')]),
 ('CAPITOL', [('', 'Capitol dome, big "CONGRESS" stamp'),
              ('And Jensen\'s comeback', 'Jensen small in front of the dome, long shadow')]),
 ('HEARING', [('', 'Calendar "Dec 1", closed door with two House committee plaques'),
              ('twelve hours', 'Clock spinning 12 hours, Jensen sweating small'),
              ('to the best of his knowledge', 'Speech bubble card: "Megaspeed did not divert chips" (his prepared line)')]),
 ('HEARING', [('', 'Transcript pages flying'),
              ('I do not recall', 'Counter slam "I do not recall x138"'),
              ("I don't know", 'Counter slam "I don\'t know x122"'),
              ("couldn't say how many chips", 'Empty chip crate icon with "?"'),
              ('due diligence', 'Checklist with blank boxes'),
              ('deleted messages', 'Phone with messages dissolving'),
              ('promised to preserve', 'Phone with lock icon')]),
 ('HEARING', [('', 'Calendar mid-2026, phone call hanging up'),
              ('Tim Teter', 'Card "Tim Teter, Nvidia general counsel"'),
              ('contradicted Jensen', 'Two speech bubbles clash (reportedly)'),
              ('Brian Mast', 'Card "Rep. Brian Mast, Chairman"; quote "I don\'t know / I don\'t recall"'),
              ('willful blindness', 'Blindfold icon on a figure'),
              ('John Moolenaar', 'Card "Rep. John Moolenaar, China Committee Chairman"; "very naive" quote attributed')]),
 ('SENATE', [('', 'Calendar "Dec 3", Senate Banking hearing room, wide shot'),
             ('first public testimony', 'Jensen alone at the witness table, camera flashes'),
             ('both parties', 'Two sides of senators leaning in'),
             ('Tim Scott', 'Card "Sen. Tim Scott, Chairman"; TEXT: "national security jeopardized" (his words)')]),
 ('SENATE', [('', 'Hush: gavel pauses, room silent'),
             ('first time, publicly', 'Jensen close-up, deep breath'),
             ('smuggled into China', 'Computer boxes with chips inside crossing the border'),
             ('long denied', 'Old denial speech bubble crossed out'),
             ("wasn't responsible", 'Megaspeed sign with "not responsible" card'),
             ('further down the supply chain', 'Supply chain diagram, arrow leaks at a lower node')]),
 ('MONEY', [('', 'Market-value bubble deflating'),
            ('1.5 trillion', 'Giant "$1.5 trillion" counter. TEXT: "CBS News reports"')]),
 ('CAPITOL', [('', 'Calendar "Thu, Dec 10", classified House Intelligence hearing door'),
              ('Senate Banking Committee', 'Subpoena paper flying'),
              ('Howard Lutnick', 'Card "Howard Lutnick, Commerce Secretary"; TEXT: "Dec 17 (reportedly public hearing)"'),
              ('independent investigation', 'Board table again, progress bar'),
              ('Justice Department', 'DOJ-style building icon, "criminal investigation into Megaspeed"'),
              ('trade blacklist', 'Blacklist stamp on Megaspeed sign')]),
 ('OFFICE', [('', 'Big question: "Is Alice Huang actually a spy?"'),
             ('nobody has proven it', 'Huge "UNPROVEN" stamp'),
             ('news reports citing officials', 'Newspapers + official silhouette'),
             ('Todd Blanche', 'Card "AG Todd Blanche: no conclusion yet"'),
             ('denies wrongdoing', 'Megaspeed denial stamp'),
             ('never hidden', 'Photo wall visible online, public view'),
             ('leave that trail', 'Question: spy footprints leading to a glowing sign')]),
 ('WHITEHOUSE', [('', 'Washington split screen: hawks vs deal-makers'),
                 ('openly lobbied', 'Jensen shaking hands, chip crate rolling to China'),
                 ('cut of the revenue', 'Pie chart slice to Washington'),
                 ('China hawks', 'Hawk silhouettes'),
                 ('Marco Rubio', 'Card "Marco Rubio (reportedly sounding the alarm)"'),
                 ('Scott Bessent', 'Card "Scott Bessent"; TEXT: "other agencies backed blacklisting for months"'),
                 ('Commerce stalled', 'Commerce building with clock stuck')]),
 ('OFFICE', [('', '"Two stories" title with two panels'),
             ('A CEO who admitted', 'Panel 1: Jensen at desk, letter'),
             ('his own employees', 'Panel 1 second beat: employee silhouettes'),
             ('a company tied to his relationship', 'Panel 2: Megaspeed with chip crates pouring in'),
             ('conflict of interest', 'Scale tipped, "conflict of interest" stamp'),
             ('depend on trusting one company', 'One tiny company holding up the whole map')]),
 ('BAR', [('', 'Back in the bar at midnight: Alice silhouette lit pink. Maybe a honey trap'),
          ('messy affair', 'Split: affair card vs smuggling crates sitting side by side'),
          ('the public doesn\'t know', 'Question mark fades the room to dark'),
          ('still unfolding', 'Investigation boards, spinning case files'),
          ('Subscribe', 'End card: Subscribe button + next-video silhouette. TEXT: "Subscribe"')]),
]
assert len(V) == len(paras), (len(V), len(paras))

# map words -> paragraphs
pw, i = [], 0
for p in paras:
    n = len(p.split()); pw.append(words[i:i+n]); i += n
assert i == len(words), (i, len(words))

old = {}
if os.path.exists(f'{EP}/shots.md'):
    for l in open(f'{EP}/shots.md', encoding='utf-8'):
        m = re.match(r'- (S\d+) \| [\d.]+-[\d.]+ \| (\w+) \|', l)
        if m: old[m.group(1)] = m.group(2)

def norm(w): return re.sub(r"[^a-z0-9' ]", '', w.lower().replace('’', "'"))
out, n, cam = [], 0, 0
for pi, (par, (sset, ideas)) in enumerate(zip(pw, V)):
    nw = [norm(w['w']) for w in par]
    starts, c = [], 0
    for w in nw: starts.append(c); c += len(w) + 1
    joined = ' '.join(nw)
    trig, pos = {}, 0
    for t, vis in ideas:
        if t == '': trig[0] = vis; continue
        k = joined.find(norm(t), pos)
        if k < 0: print('trigger NOT FOUND in paragraph', pi, ':', t); continue
        wi = max(j for j, s in enumerate(starts) if s <= k)
        trig[wi] = vis; pos = k
    # chunk
    chunks, cur = [], []
    for j, w in enumerate(par):
        d = (w['e'] - cur[0]['s']) if cur else 0
        gap = (w['s'] - par[j-1]['e']) if j else 0
        brk = j in trig and cur or (cur and ((d >= 1.1 and (par[j-1]['p'] or gap > 0.2)) or d >= 1.9))
        if brk: chunks.append((cur, trig.get(cur_start)) ) if False else None
        if brk:
            chunks.append(cur); cur = []
        if j in trig: pass
        cur.append(w)
    if cur: chunks.append(cur)
    merged, a0 = [], 0
    for ch in chunks:  # fold tiny chunks (< 0.6 s) into the previous one unless they start a new visual
        if merged and (ch[-1]['e'] - ch[0]['s']) < 0.6 and a0 not in trig:
            merged[-1] = merged[-1] + ch
        else: merged.append(ch)
        a0 += len(ch)
    chunks = merged
    # assign visuals
    idx, wi = 0, 0
    lines = []
    last_vis = trig[0]; first_of_idea = True
    for ch in chunks:
        a = wi; wi += len(ch)
        newvis = [trig[k] for k in sorted(trig) if a <= k < wi and k != 0 or (k == 0 and a == 0)]
        if newvis:
            last_vis = newvis[-1]; fresh = True
        else: fresh = False
        n += 1
        sid = f'S{n:03d}'
        text = ' '.join(w['w'] + w['p'] for w in ch)
        s, e = ch[0]['s'], ch[-1]['e']
        if fresh: vis = last_vis
        else:
            cam += 1; vis = f'same scene, new angle: {CAM[cam % len(CAM)]} of the same beat'
        lines.append(f'- {sid} | {s:.2f}-{e:.2f} | {old.get(sid, "todo")} | "{text}" | {vis}')
    out.append(f'\n## P{pi+1:02d} ({sset}) {par[0]["s"]:.1f}s-{par[-1]["e"]:.1f}s\n' + '\n'.join(lines))
head = """# Shots: jensen-spy-trap (about 1 shot per 1-2 s, times from words.json)
Status per shot: todo / drawn / animated. Update the word in the 3rd column, then commit + push after EACH shot.
Format: `- ID | start-end s | status | narration | visual`. A line saying "same scene, new angle" re-uses the previous set with a different camera.
Rules (see STYLE.md): flat vector, navy outline, cut every 1-2 s, white flash on cuts, Jensen = main character.
Legal: every claim on screen is attributed ("reportedly", outlet name). No text that states Alice Huang IS a spy. Real officials = generic simple flat-vector figures with a name card, never a likeness.
Sets: BAR, CHIPS, MAP, MONEY, OFFICE, TRAVEL, SINGAPORE, MALAYSIA, NEWS, WHITEHOUSE, CAPITOL, HEARING, SENATE.
Regenerate (keeps statuses): `python3 tools/make_shots.py`.
"""
open(f'{EP}/shots.md', 'w', encoding='utf-8').write(head + '\n'.join(out) + '\n')
print(n, 'shots; avg', round(words[-1]['e'] / n, 2), 's')
