import React from 'react';
import { kf, rnd, FONT } from '../../../engine';
import { SceneDef } from './auto';
import * as L from './lib';
const { INK, GREEN } = L;

// Scenes for P11-P20 (S078-S173). Claims stay attributed (captions say who reported / says). Faces neutral.
const W = (World: React.FC<{ t: number }>, cap?: string, sub?: string): SceneDef => ({ World, cap, sub });
const sw = { stroke: INK, strokeWidth: 7 } as const;
export const Cal: React.FC<{ x: number; y: number; s?: number; top: string; big: string }> = ({ x, y, s = 1, top, big }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...sw}><rect x={-200} y={-200} width={400} height={400} rx={24} fill="#F4EFE2" /><rect x={-200} y={-200} width={400} height={110} rx={24} fill="#E8453C" />
    <text y={-122} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#fff" stroke="none">{top}</text><text y={80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={big.length > 5 ? 90 : 130} fill={INK} stroke="none">{big}</text></g>
);
export const Pin: React.FC<{ x: number; y: number; label: string; a?: number }> = ({ x, y, label, a = 1 }) => (
  <g opacity={a} transform={`translate(${x} ${y})`} {...sw}><path d="M0 0 C-80 -90 -70 -170 0 -170 S80 -90 0 0Z" fill="#E8453C" /><circle cy={-110} r={26} fill="#fff" /><text y={50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={40} fill={INK} stroke="none">{label}</text></g>
);
export const Resume: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 960, y = 500, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><L.Paper x={0} y={0} s={1.5} lines={7} /><g transform="translate(-170 -250)"><L.Person who="guestB" x={0} y={170} s={0.35} /></g></g>
);
const Stairs: React.FC<{ n: number; label: string; icon: React.ReactNode }> = ({ n, label, icon }) => (
  <g><L.Bg k="office" />{[0, 1, 2].map((i) => <rect key={i} x={380 + i * 380} y={760 - i * 170} width={380} height={170 + i * 170 + 200} fill={i + 1 === n ? '#F2B632' : '#B9C6D8'} {...sw} />)}
    <g transform={`translate(${380 + (n - 1) * 380 + 190} ${760 - (n - 1) * 170 - 330})`}>{icon}</g><L.Txt x={960} y={150} text={label} size={70} /></g>
);
export const Polaroid: React.FC<{ x: number; y: number; s?: number; heart?: boolean }> = ({ x, y, s = 1, heart }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-4)`} {...sw}><rect x={-230} y={-250} width={460} height={540} fill="#fff" /><rect x={-200} y={-220} width={400} height={400} fill="#CFE0F2" />
    <circle cx={-60} cy={-60} r={42} fill="#D9C6AE" /><path d="M-110 20 h100 l10 140 h-120Z" fill="#7A2E48" /><circle cx={70} cy={-50} r={42} fill="#EFCFAE" /><path d="M20 30 h100 l10 130 h-120Z" fill="#1C1F2B" />
    {heart ? <path d="M0 -150 c-30 -40 -80 0 0 50 c80 -50 30 -90 0 -50Z" fill="#E8453C" strokeWidth={4} /> : null}</g>
);
export const Palm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...sw}><path d="M0 0 Q20 -150 0 -300" fill="none" strokeWidth={20} stroke="#8B5A33" />{[-70, -35, 0, 35, 70].map((a) => <path key={a} d={`M0 -300 Q${a * 2.2} ${-380 + Math.abs(a)} ${a * 4} ${-300 + Math.abs(a) * 1.6}`} fill="none" stroke="#3E9A3E" strokeWidth={22} />)}</g>
);
export const Screen: React.FC<{ x?: number; y?: number; s?: number; children: React.ReactNode }> = ({ x = 960, y = 480, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...sw}><rect x={-480} y={-290} width={960} height={580} rx={30} fill="#1C2140" /><rect x={-440} y={-250} width={880} height={500} rx={10} fill="#2E3A66" />{children}<rect x={-80} y={290} width={160} height={70} fill="#7C8AA8" /></g>
);
export const DataCentre: React.FC<{ x?: number; y?: number; s?: number; label?: string }> = ({ x = 960, y = 800, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...sw}><rect x={-420} y={-300} width={840} height={300} fill="#DCE3EE" /><rect x={-420} y={-330} width={840} height={36} fill="#9FAFC8" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-360 + i * 150} y={-240} width={100} height={170} fill="#566078" />)}
    {label ? <text y={70} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={44} fill={INK} stroke="none">{label}</text> : null}</g>
);
export const Dome: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 960, y = 800, s = 1 }) => (<L.Building x={x} y={y} s={s} dome c="#F1EDE2" />);

export const SCENES_B: Record<string, SceneDef> = {
  S078: W(() => (<g><L.Bg k="office" /><Resume /></g>), 'Her career, per the Washington Post'),
  S082: W(() => (<Stairs n={1} label="Step 1: journalist, Chinese state broadcasters" icon={<g {...sw}><rect x={-30} y={-110} width={60} height={110} rx={30} fill="#7C8AA8" /><rect x={-100} y={-70} width={70} height={50} fill="#2E3340" /></g>} />)),
  S084: W(() => (<Stairs n={2} label="Step 2: finance, HSBC and CITIC Securities" icon={<L.Building x={0} y={0} s={0.35} label="" />} />)),
  S086: W(() => (<Stairs n={3} label="Step 3: private equity firm, Shanghai" icon={<g {...sw}>{[0, 1, 2, 3].map((i) => <rect key={i} x={-90 + i * 48} y={-60 - (i % 3) * 40} width={40} height={60 + (i % 3) * 40} fill="#6C9BD2" />)}</g>} />)),
  S088: W(() => (<g><L.Bg k="office" /><Resume /><L.Stamp x={960} y={520} s={1.4} text="UNCONFIRMED" r={-14} /></g>)),
  S090: W(() => (<g><L.Bg k="office" /><L.Person2 x={620} s={1.5} c="#555A6E" /><L.Card x={1180} y={480} title="Dennis Wilder" sub="former CIA China analyst (reportedly)" w={800} /></g>)),
  S094: W(() => (<g><L.Bg k="paper" /><L.Card x={960} y={420} title="legend" sub="spy slang for a manufactured cover story" w={1100} s={1.3} /></g>), 'legend = a made-up cover story'),
  S096: W(() => (<g><L.Bg k="paper" /><L.Person2 x={640} s={1.5} c="#2E3340" /><L.Person2 x={1280} s={1.5} c="#7A2E48" /><L.Question x={960} y={300} s={2} /></g>), 'How did they meet?'),
  S098: W(() => (<g><L.Bg k="paper" /><L.Paper x={960} y={470} s={1.6} lines={8} /><g transform="translate(960 250)" {...sw}><rect x={-230} y={-50} width={460} height={90} fill="#C9C3B2" /></g></g>), 'According to the Wall Street Journal'),
  S099: W(() => (<g><L.Bg k="office" /><L.Person who="guestB" x={760} s={1.2} /><L.Person who="guestD" x={1180} s={1.2} /><g transform="translate(970 300)" {...sw}><circle cx={-24} r={34} fill="none" stroke="#F2B632" strokeWidth={12} /><circle cx={24} r={34} fill="none" stroke="#F2B632" strokeWidth={12} /></g></g>), 'Kang Wei, investor', 'her husband, as reported'),
  S102: W(({ t }) => (<g><L.Bg k="gold" /><L.Person who="guestD" x={420} s={1.2} /><L.Person x={1500} s={1.2} /><Cal x={960} y={450} top="YEARS" big={t % 12 < 6 ? '8' : '10'} s={1.1} /></g>), '8 to 10 years'),
  S105: W(() => (<g><L.Bg k="office" /><L.Person who="guestD" x={700} s={1.3} p={{ expr: 'neutral', armR: { a: 110, b: 60 } }} /><L.Phone x={900} y={460} s={0.8} /><Cal x={1380} y={450} top="DURATION" big="2 yrs" s={0.9} /></g>), 'at least two years'),
  S108: W(({ t }) => (<g><L.Bg k="paper" /><L.Card x={960} y={420} title={t < 16 ? 'wife' : 'personal assistant'} w={900} s={1.2} /><L.Arrow x1={760} y1={600} x2={1160} y2={600} /></g>), 'reportedly'),
  S109: W(({ t }) => (<g><L.Bg k="sky" /><path d="M200 700 Q500 500 900 640 T1700 560 V1000 H200Z" fill="#8FBF5A" {...sw} /><Pin x={620} y={560} label="Singapore" a={kf(t, [[0, 0], [8, 1]])} /><Pin x={980} y={480} label="Taipei" a={kf(t, [[12, 0], [20, 1]])} /><Pin x={1340} y={420} label="Shanghai" a={kf(t, [[24, 0], [32, 1]])} /></g>)),
  S113: W(({ t }) => (<g><L.Bg k="sky" /><rect x={-100} y={780} width={2200} height={400} fill="#B9C6D8" /><L.Building x={960} y={800} s={1.6} c="#DDEFC8" label="Nvidia office" /><L.Person2 x={kf(t, [[0, 300], [60, 700]])} y={950} s={0.6} /><L.Person2 x={kf(t, [[0, 380], [60, 780]])} y={950} s={0.6} c="#7A2E48" /></g>)),
  S115: W(({ t }) => (<g><L.Bg k="sky" /><path d="M-100 640 Q600 560 1200 650 T2100 600 V1100 H-100Z" fill="#8FD05A" {...sw} /><Palm x={300} y={700} /><Palm x={1600} y={680} s={1.2} />{[0, 1].map((i) => <g key={i} transform={`translate(${kf(t, [[0, 500 + i * 500], [60, 800 + i * 500]])} 840)`} {...sw}><rect x={-110} y={-70} width={220} height={90} rx={20} fill="#F4F8FF" /><circle cx={-60} cy={30} r={30} fill="#2E3340" /><circle cx={60} cy={30} r={30} fill="#2E3340" /></g>)}</g>), 'golf resorts in California'),
  S116: W(() => (<g><L.Bg k="dark" /><Cal x={440} y={470} top="MAY" big="2025" s={1.1} /><g {...sw}><rect x={900} y={300} width={760} height={500} fill="#5A2E3A" /><rect x={940} y={360} width={260} height={280} fill="#FFD08A" /><rect x={1260} y={360} width={260} height={280} fill="#FFD08A" /><path d="M870 300 H1690 L1630 220 H930Z" fill="#E8453C" /></g><L.Txt x={1280} y={900} text="Taipei" size={60} fill="#F4EBD8" /></g>)),
  S118: W(({ t }) => (<g><L.Bg k="gold" /><Polaroid x={960} y={520} s={1.6} /><rect width={1920} height={1080} fill="#fff" opacity={kf(t, [[0, 0.9], [6, 0]])} /></g>)),
  S120: W(({ t }) => (<g><L.Bg k="gold" /><Polaroid x={960} y={520} s={1.9} heart={t > 8} /></g>)),
  S121: W(({ t }) => (<g><L.Bg k="dark" /><L.Person2 x={700} s={1.2} c="#0F1118" /><L.Person2 x={860} s={1.2} c="#0F1118" /><g {...sw}><rect x={kf(t, [[0, 1500], [20, 1000]])} y={200} width={420} height={700} fill="#5A3A33" /></g></g>)),
  S122: W(({ t }) => (<g><L.Bg k="dark" /><path d="M-100 800 Q500 700 900 760 T2100 560 V1200 H-100Z" fill="#23305E" /><g>{Array.from({ length: 10 }).map((_, i) => <g key={i} opacity={t > i * 3 ? 1 : 0}><L.Chip x={200 + i * 170} y={760 - i * 24 + Math.sin(i) * 40} s={0.28} /></g>)}</g></g>), 'Follow the chips'),
  S123: W(() => (<g><L.Bg k="sky" /><Cal x={400} y={450} top="MARCH" big="2023" s={1.1} /><L.Tower x={900} y={900} c="#6C9BD2" h={380} /><L.Tower x={1100} y={900} c="#4C8DF6" h={560} /><L.Tower x={1300} y={900} c="#6C9BD2" h={420} /><path d="M950 330 h300 v30 h-300Z" fill="#F4EBD8" {...sw} /><L.Txt x={1100} y={1000} text="Singapore" size={60} /></g>)),
  S125: W(({ t }) => (<g><L.Bg k="office" /><g {...sw}><rect x={600} y={240} width={720} height={640} fill="#DCE3EE" /><rect x={760} y={620} width={400} height={260} fill="#5A3A33" /><rect x={680} y={330} width={560} height={150} rx={12} fill="#F4EBD8" /></g>
    <L.Txt x={960} y={430} text={t < 14 ? 'old name' : 'Megaspeed'} size={80} /><L.Hand x={kf(t, [[0, 400], [10, 720]])} y={420} s={1.2} /></g>)),
  S128: W(({ t }) => (<g><L.Bg k="dark" /><g fill="none" stroke="#fff" strokeWidth={8}><path d="M600 560 a110 110 0 0 1 60 -200 a150 150 0 0 1 280 -60 a130 130 0 0 1 240 80 a110 110 0 0 1 150 180Z" opacity={0.9} /></g>
    {[0, 1, 2, 3].map((i) => <L.Rack key={i} x={800 + i * 110} y={700} s={0.7} lit={t > i * 4 ? 1 : 0} />)}</g>), 'neocloud = rents out computing power'),
  S131: W(() => (<g><L.Bg k="office" /><L.Paper x={780} y={500} s={1.4} r={-6} /><L.Paper x={1000} y={520} s={1.4} r={5} /><L.Paper x={1200} y={500} s={1.4} r={12} /><L.Stamp x={1000} y={480} text="REUTERS REVIEW" s={1.1} c="#E8453C" /></g>), 'Reuters reviewed filings'),
  S133: W(({ t }) => (<g><L.Bg k="gold" /><g {...sw}><rect x={400} y={900} width={1100} height={16} fill="#7C8AA8" /><rect x={760} y={kf(t, [[0, 900], [10, 860]])} width={160} height={kf(t, [[0, 0], [10, 40]])} fill="#6C9BD2" /></g><L.Txt x={840} y={800} text="$33M (2023)" size={64} /></g>)),
  S135: W(({ t }) => (<g><L.Bg k="gold" /><g {...sw}><rect x={400} y={900} width={1100} height={16} fill="#7C8AA8" /><rect x={560} y={860} width={160} height={40} fill="#6C9BD2" /><rect x={1000} y={kf(t, [[0, 860], [14, 160]])} width={160} height={kf(t, [[0, 40], [14, 740]])} fill="#E8453C" /></g><L.Txt x={1080} y={110} text="$3B (2024)" size={64} /></g>)),
  S136: W(({ t }) => (<g transform={`translate(${Math.sin(t * 2.9) * Math.max(0, 14 - t)} 0)`}><L.Bg k="red" /><text x={960} y={kf(t, [[0, 300], [6, 620]])} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={kf(t, [[0, 600], [6, 440]])} fill="#C8271F" stroke={INK} strokeWidth={10}>90x</text></g>), 'in a single year'),
  S137: W(({ t }) => (<g><L.Bg k="office" /><g {...sw}><rect x={380} y={160} width={1160} height={620} rx={20} fill="#2E3A66" /></g>{['Director A', 'Director B'].map((n, i) => <g key={n}><L.Card x={960} y={300 + i * 150} title={n} w={760} s={0.6} /></g>)}
    <g transform={`translate(${kf(t, [[0, 0], [16, 1000]])} 600)`}><L.Card x={960} y={0} title="Alice Huang" w={760} s={0.6} /></g></g>), 'Her name came off the list'),
  S139: W(() => (<g><L.Bg k="paper" /><L.Card x={500} y={460} title="Megaspeed" w={560} /><L.Card x={1420} y={460} title="another entity" w={560} /><L.Arrow x1={790} y1={460} x2={1120} y2={460} /></g>), 'CBS News reports she controlled it'),
  S142: W(() => (<g><L.Bg k="office" /><Cal x={960} y={440} top="AUG" big="2025" s={1.3} /></g>), 'Megaspeed says she left'),
  S144: W(() => (<g><L.Bg k="paper" /><L.Stamp x={960} y={460} s={1.5} text="DENIES WRONGDOING" c="#2D5FA8" r={-6} /></g>), 'Megaspeed denies any wrongdoing'),
  S148: W(() => (<g><L.Bg k="sky" /><DataCentre /><g transform="translate(960 320)" {...sw}><circle r={110} fill="#F2B632" /><text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={34} fill={INK} stroke="none">PARTNER</text></g></g>), 'official Nvidia cloud partner'),
  S149: W(({ t }) => (<g><L.Bg k="sky" /><Dome x={960} y={880} s={1.6} /><g transform="translate(960 220)"><circle r={90} fill="#E8453C" stroke={INK} strokeWidth={8} opacity={0.6 + 0.4 * Math.sin(t / 2)} />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} y1={-110} x2={0} y2={-160} stroke="#E8453C" strokeWidth={10} transform={`rotate(${i * 60 + t * 6})`} />)}</g></g>), 'The numbers that panicked Washington'),
  S151: W(() => (<g><L.Bg k="paper" /><L.Paper x={960} y={470} s={1.5} lines={8} /></g>), 'The Information reported', 'reportedly'),
  S154: W(({ t }) => (<g><L.Bg k="green" /><L.Coins x={560} y={800} s={2} n={20} /><L.Txt x={560} y={330} text="$7.5B" size={110} fill="#2D8A4E" />{Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`translate(${((t * 8 + i * 220) % 1100) + 800} ${700})`}><L.Crate x={0} y={0} s={0.5} /></g>)}<L.Txt x={1450} y={400} text="Chinese companies" size={54} /></g>), 'reportedly'),
  S156: W(() => (<g><L.Bg k="paper" /><L.Paper x={960} y={470} s={1.5} lines={8} /></g>), 'Bloomberg reported', 'reportedly'),
  S157: W(({ t }) => (<g><L.Bg k="red" />{Array.from({ length: 12 }).map((_, i) => <L.Crate key={i} x={300 + (i % 6) * 180} y={820 - Math.floor(i / 6) * 100} s={0.6} />)}<L.Txt x={560} y={400} text="50,000 chips" size={100} /><DataCentre x={1500} y={760} s={0.7} /><path d="M700 640 C 1000 300 1300 300 1500 500" fill="none" stroke="#2D8A4E" strokeWidth={14} strokeDasharray="30 22" strokeDashoffset={-t * 2} strokeLinecap="round" /></g>), 'reportedly'),
  S160: W(() => (<g><L.Bg k="paper" /><L.Stamp x={960} y={360} s={1.3} text="MEGASPEED REJECTS" c="#2D5FA8" r={-4} /><L.Scale x={960} y={700} s={1} /></g>), 'Megaspeed rejects the allegations'),
  S162: W(({ t }) => (<g><L.Bg k="sky" /><DataCentre x={900} y={800} s={1.2} /><Palm x={260} y={860} s={1.2} /><Palm x={1640} y={860} s={1.3} /><g transform={`translate(${kf(t, [[0, 1700], [40, 1300]])} 900)`} {...sw}><rect x={-110} y={-70} width={220} height={80} rx={16} fill="#F2B632" /><circle cx={-60} cy={20} r={28} fill="#2E3340" /><circle cx={60} cy={20} r={28} fill="#2E3340" /></g></g>), 'Late 2024, Malaysia'),
  S165: W(() => (<g><L.Bg k="office" /><L.Person who="suit" x={760} s={1.4} p={{ armR: { a: 80, b: 70 } }} /><g transform="translate(980 560)" {...sw}><rect x={-80} y={-110} width={160} height={220} fill="#C79A5C" /><rect x={-50} y={-130} width={100} height={30} fill="#7C8AA8" /><line x1={-50} y1={-40} x2={50} y2={-40} /><line x1={-50} y1={0} x2={50} y2={0} /></g></g>), 'a Commerce Department official'),
  S168: W(() => (<g><L.Bg k="dark" />{[0, 1, 2, 3].map((i) => <g key={i}><L.Rack x={360 + i * 400} y={560} s={1.4} lit={0} /><L.Crate x={360 + i * 400} y={900} s={0.8} /></g>)}</g>), 'still sitting in their shipping boxes'),
  S170: W(() => (<g><L.Bg k="paper" /><g transform="translate(560 540)" {...sw}><path d="M-180 0 L-120 -120 H120 L180 0Z" fill="#C79A5C" /><rect x={-180} y={0} width={360} height={200} fill="#C79A5C" /><L.Chip x={0} y={-60} s={0.4} /></g><L.Crate x={1360} y={640} s={1.8} /><L.Txt x={560} y={900} text="open" size={60} /><L.Txt x={1360} y={900} text="sealed" size={60} /></g>), 'boxes should be open'),
  S171: W(({ t }) => (<g><L.Bg k="paper" /><L.Crate x={560} y={760} s={1.3} /><L.Crate x={960} y={760} s={1.3} /><L.Crate x={1360} y={760} s={1.3} /><L.Question x={960} y={340 + Math.sin(t / 5) * 10} s={3} /></g>), 'So where were they going?'),
  S172: W(() => (<g><L.Bg k="sky" /><L.Person who="suit" x={900} s={1.3} p={{ armR: { a: 100, b: 50 } }} /><g transform="translate(1180 520)" {...sw}><circle r={90} fill="#CFE6F7" fillOpacity={0.6} /><line x1={64} y1={64} x2={150} y2={150} strokeWidth={22} /></g><L.Txt x={960} y={170} text="Singapore opens its own probe" size={60} /></g>)),
  S173: W(({ t }) => (<g><L.Bg k="dark" /><Screen><g transform="translate(-300 -40)" {...sw}><rect x={-110} y={-170} width={220} height={260} fill="#CFE0F2" /><circle cy={-60} r={50} fill="#EFCFAE" /><path d="M-70 20 h140 l10 70 h-160Z" fill="#7A2E48" /></g>
    {[0, 1, 2, 3].map((i) => <g key={i} stroke="none"><rect x={-100} y={-180 + i * 70} width={400 + Math.sin(t / 5 + i) * 60} height={30} rx={6} fill="#6C9BD2" /></g>)}</Screen></g>), 'U.S. agencies start watching'),
};
