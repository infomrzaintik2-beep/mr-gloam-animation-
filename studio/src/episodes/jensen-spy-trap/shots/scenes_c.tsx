import React from 'react';
import { kf, rnd, FONT } from '../../../engine';
import { SceneDef } from './auto';
import * as L from './lib';
import { Cal, Screen, Dome } from './scenes_b';
const { INK } = L;

// Scenes for P21-P40 (S176-S270): the allegations, the Times story, the resignation and the reversal. Attributed, neutral.
const W = (World: React.FC<{ t: number }>, cap?: string, sub?: string): SceneDef => ({ World, cap, sub });
const sw = { stroke: INK, strokeWidth: 7 } as const;
const Frame: React.FC<{ x: number; y: number; who: 'jensen' | 'guestB' | 'suit' | 'guestE' }> = ({ x, y, who }) => (
  <g><g transform={`translate(${x} ${y})`} {...sw}><rect x={-170} y={-230} width={340} height={440} rx={14} fill="#F4EBD8" /><rect x={-140} y={-200} width={280} height={380} fill="#CFE0F2" /></g><L.Person who={who} x={x} y={y + 160} s={0.6} /></g>
);
const Desk: React.FC<{ y?: number }> = ({ y = 800 }) => (<g {...sw}><rect x={520} y={y} width={880} height={50} fill="#9A6A44" /><rect x={560} y={y + 50} width={780} height={200} fill="#7A4B32" /></g>);
const Chart: React.FC<{ t: number; dir: 1 | -1; label?: string }> = ({ t, dir, label }) => {
  const pts = Array.from({ length: 12 }).map((_, i) => [260 + i * 120, 540 - dir * (i * 26 - 130) * Math.min(1, t / 18 + 0.2) + Math.sin(i * 2) * 20]);
  return (<g><L.Bg k="paper" /><g {...sw}><rect x={180} y={160} width={1560} height={640} rx={20} fill="#fff" /></g><polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={dir > 0 ? '#2D8A4E' : '#C8271F'} strokeWidth={16} strokeLinejoin="round" />{label ? <L.Txt x={960} y={260} text={label} size={80} fill={dir > 0 ? '#2D8A4E' : '#C8271F'} /> : null}</g>);
};
const Slam: React.FC<{ t: number; text: string; c?: string; size?: number }> = ({ t, text, c = '#C8271F', size = 300 }) => (
  <g transform={`translate(${Math.sin(t * 2.9) * Math.max(0, 12 - t)} 0)`}><L.Bg k="paper" /><text x={960} y={kf(t, [[0, 360], [5, 640]])} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={kf(t, [[0, size * 1.6], [5, size]])} fill={c} stroke={INK} strokeWidth={10}>{text}</text></g>
);
const News: React.FC<{ t?: number }> = ({ t = 99 }) => (<g transform={`translate(${kf(t, [[0, 1400], [10, 0]])} 0)`}><L.Paper x={960} y={470} s={1.6} lines={8} /></g>);
const Table: React.FC<{ n?: number }> = ({ n = 5 }) => (<g><L.Bg k="office" /><ellipse cx={960} cy={720} rx={620} ry={120} fill="#9A6A44" {...sw} />{Array.from({ length: n }).map((_, i) => <L.Person2 key={i} x={520 + i * (880 / (n - 1))} y={690} s={0.8} c={['#555A6E', '#2D4F8B', '#7A2E48', '#3E7A5E', '#B8493A'][i % 5]} />)}</g>);

export const SCENES_C: Record<string, SceneDef> = {
  S176: W(() => (<g><L.Bg k="office" /><Frame x={600} y={500} who="guestB" /><Frame x={1320} y={500} who="jensen" /><path d="M770 440 Q960 300 1150 440" fill="none" stroke="#E8453C" strokeWidth={10} strokeDasharray="6 12" strokeLinecap="round" /></g>), 'reportedly'),
  S178: W(({ t }) => (<g><L.Bg k="sky" /><L.Tower x={300} y={900} c="#9FAFC8" h={300} /><L.Tower x={600} y={900} c="#9FAFC8" h={420} /><L.Tower x={1500} y={900} c="#9FAFC8" h={360} /><L.Tower x={1200} y={900} c="#76B900" w={220} h={kf(t, [[0, 400], [30, 800]])} label="Nvidia" /></g>), "the world's most valuable chip company"),
  S180: W(({ t }) => (<g><L.Bg k="office" /><L.Person x={480} s={1.2} /><L.Person2 x={1440} s={1.5} c="#2B2F3A" /><path d="M700 380 Q960 200 1220 380" fill="none" stroke={INK} strokeWidth={8} strokeDasharray="14 14" strokeDashoffset={-t} /><L.Phone x={960} y={300} s={0.6} /></g>), 'talks regularly with the president'),
  S181: W(() => (<g><L.Bg k="paper" /><rect x={955} y={120} width={10} height={700} fill={INK} /><L.Crate x={480} y={400} s={1.6} /><L.Txt x={480} y={640} text="Moving chips" size={60} /><L.Paper x={1440} y={420} s={0.9} /><L.Txt x={1440} y={700} text="Passing information" size={60} /></g>), 'what officials first thought, then feared'),
  S184: W(() => (<g><Table /></g>), 'U.S. officials believe', 'reportedly'),
  S187: W(() => (<g><L.Bg k="red" /><L.Building x={960} y={800} s={1.5} c="#E7C3B4" label="China's MSS" /><g transform="translate(960 250)" {...sw}><path d="M0 -90 L26 -28 L92 -28 L40 12 L60 76 L0 38 L-60 76 L-40 12 L-92 -28 L-26 -28Z" fill="#F7D046" /></g></g>), "China's Ministry of State Security", 'per officials'),
  S188: W(({ t }) => <Slam t={t} text="2" size={500} />, 'two jobs, according to those officials'),
  S189: W(({ t }) => (<g><L.Bg k="green" /><L.MapBlob x={1520} y={540} s={1.4} label="CHINA" />{Array.from({ length: 4 }).map((_, i) => <L.Crate key={i} x={260 + ((i * 260 + t * 6) % 900)} y={600} s={0.7} />)}<L.Arrow x1={300} y1={820} x2={1100} y2={820} /></g>), 'nudge Nvidia toward China'),
  S191: W(({ t }) => (<g><L.Bg k="dark" /><L.Chip x={960} y={500} s={2} holo t={t} /><g transform={`translate(${kf(t, [[0, 700], [40, 1200]])} 480)`} {...sw}><circle r={130} fill="#CFE6F7" fillOpacity={0.25} stroke="#fff" /><line x1={92} y1={92} x2={190} y2={190} strokeWidth={22} stroke="#fff" /></g></g>), 'collect intelligence', 'per officials, unproven'),
  S193: W(() => (<g><L.Bg k="office" /><g {...sw}><path d="M0 1080 L700 700 H1220 L1920 1080Z" fill="#B9C6D8" /><rect x={820} y={300} width={280} height={400} fill="#5A3A33" /></g><L.Stamp x={960} y={520} text="CONFIDENTIAL" s={0.9} /></g>), 'For a while, this stayed inside government'),
  S195: W(({ t }) => (<g><L.Bg k="gold" /><Cal x={520} y={460} top="OCT" big="29" s={1.2} /><News t={t} /><L.Txt x={1000} y={900} text="2026" size={60} /></g>), 'October 29, 2026'),
  S197: W(() => (<g><L.Bg k="paper" /><L.Paper x={960} y={470} s={1.6} lines={8} /></g>), 'The New York Times reported'),
  S200: W(() => (<g><L.Bg k="paper" /><L.Paper x={960} y={430} s={1.9} lines={5} /></g>), 'The New York Times reported', 'U.S. officials believe she was a Chinese intelligence asset'),
  S202: W(({ t }) => (<g><L.Bg k="dark" /><g transform={`translate(960 480) scale(${1 + 0.03 * Math.sin(t / 3)})`} {...sw}><path d="M0 170 C-260 -20 -150 -170 0 -60 C150 -170 260 -20 0 170Z" fill="#E8453C" /><path d="M10 -60 L-40 30 L30 70 L-20 160" fill="none" strokeWidth={12} /></g></g>), 'an intimate relationship with Jensen', 'as reported'),
  S203: W(() => (<g><L.Bg k="sky" /><rect x={-100} y={800} width={2200} height={400} fill="#B9C6D8" /><L.Building x={960} y={800} s={1.6} label="Nvidia HQ" c="#DDEFC8" />{Array.from({ length: 12 }).map((_, i) => <L.Person2 key={i} x={160 + i * 150} y={980} s={0.5} c="#555A6E" />)}</g>)),
  S205: W(({ t }) => (<g><L.Bg k="gold" /><Cal x={960} y={440} top="DAYS LATER" big={String(1 + Math.floor(t / 6))} s={1.3} /></g>), 'Within days'),
  S207: W(({ t }) => (<g><L.Bg k="office" /><Desk /><L.Person x={960} y={760} s={1.2} p={{ expr: 'worried', armR: { a: 60, b: 80 } }} />{Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${960 + ((t * (6 + i)) % 900) * (i % 2 ? 1 : -1)} ${560 - ((t * 5 + i * 90) % 400)})`} {...sw}><rect x={-40} y={-26} width={80} height={52} fill="#F4EFE2" /><path d="M-40 -26 L0 4 L40 -26" fill="none" /></g>)}</g>), 'a letter to employees'),
  S208: W(() => (<g><L.Bg k="paper" /><L.Paper x={960} y={470} s={1.9} lines={6} /></g>), 'admitting he had cheated on his wife', 'as reported'),
  S210: W(({ t }) => (<g><L.Bg k="paper" /><L.Paper x={780} y={470} s={1.6} lines={6} /><g {...sw}><rect x={700} y={400} width={160} height={46} fill="#fff" stroke="#9FAFC8" strokeDasharray="12 10" /></g><g transform={`translate(${kf(t, [[0, 1100], [30, 760]])} 430)`} {...sw}><circle r={90} fill="#CFE6F7" fillOpacity={0.5} /><line x1={64} y1={64} x2={140} y2={140} strokeWidth={20} /></g></g>), 'never named Alice'),
  S213: W(({ t }) => (<g><Table n={4} /><g transform={`translate(${kf(t, [[0, 600], [40, 1300]])} 640)`} {...sw}><circle r={80} fill="#CFE6F7" fillOpacity={0.5} /><line x1={56} y1={56} x2={130} y2={130} strokeWidth={20} /></g></g>), 'an independent investigation'),
  S214: W(({ t }) => (<g><L.Bg k="dark" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${((t * (8 + i * 3) + i * 500) % 2400) - 400} ${200 + i * 150})`}><rect width={900} height={80} rx={14} fill="#F4EBD8" {...sw} /><text x={40} y={56} fontFamily={FONT.title} fontWeight={800} fontSize={46} fill={INK}>MORE REPORTS</text></g>)}{Array.from({ length: 6 }).map((_, i) => <L.Person2 key={i} x={260 + i * 280} y={1000} s={0.7} c="#0F1118" />)}</g>), 'more reports alleged'),
  S217: W(({ t }) => <Chart t={t} dir={-1} label="stock slides" />),
  S218: W(() => (<g><L.Bg k="gold" /><Cal x={960} y={440} top="NOVEMBER" big="mid" s={1.3} /></g>), 'mid-November'),
  S220: W(({ t }) => (<g><L.Bg k="office" /><L.Person x={700} s={1.4} p={{ expr: 'worried', armR: { a: kf(t, [[0, 60], [20, 100]]), b: 20 } }} /><g transform={`translate(${kf(t, [[0, 900], [24, 1320]])} 500)`} {...sw}><rect x={-90} y={-60} width={180} height={120} rx={14} fill="#F4EBD8" /><circle cx={-40} cy={0} r={26} fill="#EFCFAE" /><line x1={0} y1={-10} x2={60} y2={-10} /></g><L.Txt x={1000} y={200} text="CEO, president, board member" size={56} /></g>), 'resigning as CEO'),
  S223: W(() => (<g><L.Bg k="office" /><Desk /><L.Person who="guestE" x={960} y={760} s={1.2} p={{ expr: 'neutral' }} /><L.Card x={960} y={200} title="Colette Kress" sub="Interim CEO" w={700} /></g>), 'Colette Kress stepped in'),
  S225: W(({ t }) => (<g><L.Bg k="paper" /><g {...sw}><rect x={760} y={80} width={400} height={kf(t, [[0, 200], [40, 900]])} fill="#F4EFE2" />{Array.from({ length: 9 }).map((_, i) => <line key={i} x1={800} y1={150 + i * 90} x2={1120} y2={150 + i * 90} stroke="#B9B3A2" strokeWidth={8} />)}</g></g>), 'the story did not end there'),
  S228: W(() => (<g><L.Bg k="sky" /><L.Person2 x={960} s={1.7} c="#0F1118" /><g transform="translate(1200 560)" {...sw}><path d="M-40 60 V-20 a16 16 0 0 1 32 0 V-80 a16 16 0 0 1 32 0 V60 q0 60 -40 70Z" fill="#EFCFAE" transform="rotate(-20)" /></g></g>), 'Supporters reportedly included Elon Musk'),
  S229: W(() => (<g><L.Bg k="gold" /><Cal x={960} y={440} top="NOV" big="17" s={1.3} /></g>), 'November 17'),
  S231: W(({ t }) => (<g><L.Bg k="office" /><L.Person who="suit" x={780} s={1.4} p={{ expr: 'neutral', headTilt: Math.sin(t / 2) * 8 }} /><L.Stamp x={1340} y={480} text="NO" s={1.6} /></g>), 'did not intend to reinstate him'),
  S232: W(({ t }) => (<g><Table n={5} /><L.Txt x={960} y={160} text="Monday, Nov 23" size={80} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={520 + i * 220} cy={540} r={20} fill={t > 10 + i * 4 ? '#2D8A4E' : '#B9C6D8'} {...sw} />)}</g>), 'Six days later'),
  S236: W(({ t }) => (<g><L.Bg k="paper" /><L.Stamp x={960} y={500} text={t < 10 ? 'NO' : 'YES'} s={2.2} c={t < 10 ? '#D8332A' : '#2D8A4E'} /><g transform={`translate(960 780) rotate(${kf(t, [[0, 0], [14, 180]])})`} stroke="#2D8A4E" strokeWidth={22} fill="none" strokeLinecap="round"><path d="M-120 0 a120 120 0 0 1 240 0" /><path d="M80 -40 L120 0 L160 -40" /></g></g>), 'the board reversed itself'),
  S238: W(() => (<g><L.Bg k="dark" /><L.Person2 x={600} s={1.4} c="#2B2F3A" /><L.Person2 x={1320} s={1.4} c="#555A6E" /><L.Phone x={960} y={420} s={0.8} /><Cal x={960} y={850} top="SAT / SUN" big="" s={0.5} /></g>), 'over the weekend'),
  S241: W(() => (<g><L.Bg k="office" /><L.Paper x={960} y={470} s={1.4} /><g transform="translate(960 620)" {...sw}><circle r={70} fill="#E8453C" /><circle r={46} fill="#F7D046" /></g><L.Hand x={620} y={520} s={1.2} /></g>), 'legal assurances'),
  S244: W(() => (<g><L.Bg k="gold" /><L.Card x={960} y={440} title="exonerated" sub="how Trump later described Jensen" w={1000} s={1.2} /></g>)),
  S246: W(() => (<g><L.Bg k="office" /><L.Paper x={960} y={470} s={1.5} lines={4} /><L.Card x={960} y={470} title="No national-security risk" w={900} /></g>), 'the board statement'),
  S248: W(({ t }) => <Chart t={t} dir={1} label="up about 30% in a day" />),
  S249: W(() => (<g><L.Bg k="office" /><Desk /><L.Person x={960} y={760} s={1.2} p={{ expr: 'happy', armR: { a: 150, b: 20 } }} /></g>), 'back as CEO'),
  S250: W(() => (<g><L.Bg k="office" /><L.Person x={960} y={760} s={1.5} p={{ expr: 'neutral', armR: { a: 40, b: 120 } }} /></g>), 'a better CEO the second time'),
  S254: W(() => (<g><L.Bg k="sky" /><Dome x={960} y={720} s={1.2} /><g {...sw}><line x1={1100} y1={760} x2={1700} y2={760} /><circle cx={1100} cy={760} r={18} fill="#E8453C" /></g><L.Card x={480} y={780} title="Alice Huang" w={560} s={0.8} /></g>), 'did not extend to Alice Huang'),
  S255: W(() => (<g><L.Bg k="sky" /><Dome x={1100} y={760} s={1.6} /><path d="M300 900 L1500 940 L1500 980 L300 980Z" fill="#0A0D1E" opacity={0.25} /><L.Person x={500} y={800} s={0.6} p={{ expr: 'worried' }} /></g>), 'the comeback came with a catch'),
  S257: W(() => (<g><L.Bg k="office" /><Cal x={460} y={440} top="DEC" big="1" s={1.2} /><g {...sw}><rect x={880} y={220} width={400} height={640} fill="#5A3A33" /><rect x={960} y={300} width={240} height={90} fill="#C9A455" /><rect x={960} y={430} width={240} height={90} fill="#C9A455" /></g><L.Txt x={1080} y={950} text="House committees" size={54} /></g>), 'December 1'),
  S259: W(({ t }) => (<g><L.Bg k="office" /><L.Clock x={620} y={480} s={2.2} h={(t / 3) % 12} m={(t * 4) % 60} /><L.Person x={1300} y={760} s={1.2} p={{ expr: 'worried' }} /><g transform="translate(1340 330)" {...sw}><path d="M0 0 C-20 30 -20 40 0 40 S20 30 0 0Z" fill="#6CC4F2" /></g><L.Txt x={620} y={880} text="12 hours" size={60} /></g>), 'twelve hours of closed-door questions'),
  S262: W(() => (<g><L.Bg k="office" /><L.Person x={640} y={760} s={1.3} /><L.Card x={1300} y={400} title="Megaspeed did not divert chips" sub="his prepared line" w={800} /></g>), 'to the best of his knowledge'),
  S264: W(({ t }) => (<g><L.Bg k="paper" />{Array.from({ length: 7 }).map((_, i) => <L.Paper key={i} x={((t * (7 + i) + i * 300) % 2200) - 150} y={200 + ((i * 140 + t * 2) % 600)} s={0.6} r={i * 20 - 60 + t} />)}</g>), 'The transcript'),
  S267: W(({ t }) => <Slam t={t} text="x138" c="#C8271F" size={360} />, '"I do not recall"'),
  S269: W(({ t }) => <Slam t={t} text="x122" c="#2D5FA8" size={360} />, '"I don\'t know"'),
  S270: W(() => (<g><L.Bg k="paper" /><g transform="translate(960 560)" {...sw}><path d="M-200 -60 L-140 -170 H140 L200 -60Z" fill="#C79A5C" /><rect x={-200} y={-60} width={400} height={240} fill="#B9893F" fillOpacity={0.5} /></g><L.Question x={960} y={260} s={2} /></g>), "couldn't say how many chips"),
};
void Screen; void rnd;
