import React from 'react';
import { kf, rnd, FONT } from '../../../engine';
import { SceneDef } from './auto';
import * as L from './lib';
const { INK, GREEN } = L;

// Scenes for P06-P10 (S039-S077). Each is a world + caption; variants come from auto.tsx.
const W = (World: React.FC<{ t: number }>, cap?: string, sub?: string): SceneDef => ({ World, cap, sub });
const Spot: React.FC<{ x: number }> = ({ x }) => (<g><path d={`M${x - 60} 0 L${x + 60} 0 L${x + 330} 1000 L${x - 330} 1000Z`} fill="#FFF3CF" opacity={0.35} /><ellipse cx={x} cy={1000} rx={330} ry={50} fill="#FFF3CF" opacity={0.4} /></g>);

export const SCENES_A: Record<string, SceneDef> = {
  S039: W(({ t }) => (<g><L.Bg k="dark" /><g transform={`translate(960 470) scale(${Math.cos(t / 14)} 1)`}><L.Chip x={0} y={0} s={2} t={t} holo /></g></g>), 'What does Nvidia sell?'),
  S041: W(({ t }) => (<g><L.Bg k="office" />{[0, 1, 2, 3, 4, 5].map((i) => <L.Rack key={i} x={260 + i * 280} y={560} s={1.3} lit={t > i * 6 ? 1 : 0} />)}</g>)),
  S043: W(({ t }) => (<g><L.Bg k="sky" /><L.Podium x={960} y={620} s={2} />
    <L.Chip x={960} y={kf(t, [[0, 100], [14, 280]])} s={0.7} t={t} /><L.Chip x={630} y={560} s={0.5} hl="#8896B3" /><L.Chip x={1290} y={600} s={0.5} hl="#8896B3" /></g>)),
  S044: W(({ t }) => (<g><L.Bg k="green" /><path d="M-100 700 Q500 560 960 700 T2000 640 V1100 H-100Z" fill="#8FBF5A" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <L.Crate key={i} x={300 + i * 320} y={760 + (i % 2) * 40} s={0.9} />)}<L.Flag x={1700} y={680} c="#C8271F" /><L.Flag x={200} y={640} c="#2F6FD0" />
    {[0, 1, 2].map((i) => <g key={i} stroke="#fff" strokeWidth={8} opacity={0.7}><line x1={500 + i * 500} y1={300} x2={560 + i * 500} y2={340 + Math.sin(t / 4 + i) * 12} /></g>)}</g>)),
  S046: W(({ t }) => (<g><L.Bg k="gold" /><g stroke={INK} strokeWidth={7}><rect x={560} y={780} width={800} height={160} fill="#9A6A44" /><path d="M520 340 H1400 L1340 470 H580Z" fill="#E8453C" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={540 + i * 120} y={340} width={60} height={130} fill={i % 2 ? '#fff' : '#E8453C'} stroke="none" opacity={0.0} />)}</g>
    <L.Person x={960} y={760} s={1.1} p={{ expr: 'smug', armR: { a: 120 + Math.sin(t / 5) * 8, b: 20 } }} /><L.Crate x={760} y={840} s={0.8} label="CHIPS" /><L.Crate x={1160} y={840} s={0.8} label="CHIPS" /></g>)),
  S047: W(({ t }) => (<g><L.Bg k="sky" /><L.MapBlob x={380} y={520} s={1.5} c="#2F6FD0" label="USA" /><L.MapBlob x={1540} y={520} s={1.5} c="#C8271F" label="CHINA" />
    <g fill="none" stroke={INK} strokeWidth={10}><rect x={560} y={400} width={800} height={240} rx={120} fill="#F2B632" /><rect x={640} y={460} width={640} height={120} rx={60} fill="#8FBF5A" /></g>
    <circle cx={960 + Math.cos(t / 8) * 360} cy={520 + Math.sin(t / 8) * 100} r={22} fill="#2F6FD0" stroke={INK} strokeWidth={5} /><circle cx={960 + Math.cos(t / 8 + 1) * 360} cy={520 + Math.sin(t / 8 + 1) * 100} r={22} fill="#C8271F" stroke={INK} strokeWidth={5} /></g>), 'AI race'),
  S048: W(() => (<g><L.Bg k="sky" /><g stroke={INK} strokeWidth={7}><rect x={620} y={600} width={680} height={400} fill="#7A4B32" /><rect x={600} y={580} width={720} height={36} fill="#9A6A44" /></g><L.Person who="suit" x={960} y={760} s={1.2} p={{ expr: 'neutral', armR: { a: 70, b: 40 } }} /></g>), 'Whoever wins AI wins', 'President Trump, as he has put it'),
  S051: W(({ t }) => (<g><L.Bg k="green" /><g stroke={INK} strokeWidth={8}><rect x={120} y={640} width={1680} height={260} rx={130} fill="#C9A06A" /></g>
    <L.Person who="suit" x={kf(t, [[0, 500], [40, 760]])} y={800} s={0.8} /><L.Person who="guestE" x={kf(t, [[0, 500], [40, 1300]])} y={800} s={0.8} p={{ expr: 'happy' }} />
    <g opacity={kf(t, [[24, 0], [34, 1]])}><L.Crate x={1500} y={300} s={0.9} /><L.Phone x={1700} y={360} s={0.7} /></g><L.Txt x={960} y={220} text="CHINA pulls ahead?" size={70} /></g>)),
  S055: W(() => (<g><L.Bg k="office" /><L.Building x={1180} y={800} s={1.5} label="Commerce Department" />
    <g transform="translate(400 380)" stroke={INK} strokeWidth={8}><rect x={-200} y={-200} width={400} height={400} rx={24} fill="#F4EFE2" /><rect x={-200} y={-200} width={400} height={110} rx={24} fill="#E8453C" /><text y={-120} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#fff" stroke="none">OCT</text><text y={80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill={INK} stroke="none">2022</text></g></g>)),
  S058: W(({ t }) => (<g><L.Bg k="red" /><L.Crate x={960} y={600} s={2.2} /><g opacity={kf(t, [[0, 0], [6, 1]])}><L.Stamp x={960} y={kf(t, [[0, 200], [6, 580]])} s={kf(t, [[0, 2], [6, 1]])} text="EXPORT CONTROLS" r={-10} /></g>
    <g stroke={INK} strokeWidth={7}><rect x={1620} y={0} width={60} height={1080} fill="#E8453C" /></g></g>)),
  S061: W(() => (<g><L.Bg k="sky" /><L.Tower x={400} y={880} c="#4C8DF6" label="Google" h={460} /><L.Tower x={800} y={880} c="#F29B38" label="Amazon" h={620} /><L.Tower x={1200} y={880} c="#5BB16B" label="Microsoft" h={540} /><L.Tower x={1600} y={880} c="#3B6FD6" label="Meta" h={700} /></g>)),
  S064: W(({ t }) => (<g><L.Bg k="green" />{Array.from({ length: 28 }).map((_, i) => <L.Bill key={i} x={200 + rnd(1, i) * 1500} y={((t * (9 + rnd(2, i) * 6) + rnd(3, i) * 1000) % 1000) - 50} s={0.8} r={(rnd(4, i) - 0.5) * 70} />)}
    <g stroke={INK} strokeWidth={8}><path d="M600 640 H1320 L1080 880 V1040 H840 V880Z" fill="#9FAFC8" /></g></g>)),
  S066: W(({ t }) => (<g><L.Bg k="green" /><L.Building x={960} y={900} s={1.7} label="Nvidia" c="#DDEFC8" /><g stroke={INK} strokeWidth={8}><path d="M760 100 H1160 L1040 300 V380 H880 V300Z" fill="#9FAFC8" /></g>
    {Array.from({ length: 10 }).map((_, i) => <L.Bill key={i} x={960 + (rnd(5, i) - 0.5) * 60} y={((t * 8 + i * 70) % 700) + 380} s={0.6} />)}</g>)),
  S067: W(({ t }) => (<g><L.Bg k="office" /><L.Crate x={960} y={560} s={2} /><L.Glass x={960} y={540} s={1.3} /><L.Txt x={960} y={900} text="No export" size={72} fill="#C8271F" /><L.Hand x={kf(t, [[0, 400], [30, 700]])} y={600} s={1.4} /><L.Question x={380} y={360} s={1} /></g>)),
  S068: W(({ t }) => (<g><L.Bg k="red" /><L.MapBlob x={960} y={540} s={2.2} label="CHINA" />
    {[-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * 90} 470)`} stroke={INK} strokeWidth={6}><ellipse rx={60} ry={50} fill="#fff" /><circle cx={0} cy={4 + Math.sin(t / 5) * 3} r={20} fill={INK} /></g>)}
    <L.Crate x={1560} y={760} s={1} /></g>)),
  S069: W(({ t }) => (<g><L.Bg k="red" /><L.Crate x={960} y={600} s={2.3} /><L.Lock x={960} y={kf(t, [[0, 200], [10, 600]])} s={1.8} /></g>)),
  S072: W(({ t }) => (<g><L.Bg k="red" /><L.Crate x={1500} y={600} s={1.3} /><L.Lock x={960} y={600} s={1.2} />
    <path d="M300 800 C 600 900 700 900 960 880 S 1300 820 1450 720" fill="none" stroke="#2D8A4E" strokeWidth={14} strokeDasharray="30 22" strokeDashoffset={-t * 2} strokeLinecap="round" />
    <g transform={`translate(${kf(t, [[0, 400], [22, 1000]])} 330)`} stroke={INK} strokeWidth={10}><circle r={70} fill="#CFE6F7" fillOpacity={0.6} /><line x1={50} y1={50} x2={120} y2={120} strokeWidth={18} /></g></g>)),
  S073: W(({ t }) => (<g><L.Bg k="dark" /><Spot x={960} /><g stroke={INK} strokeWidth={7}><rect x={880} y={560} width={160} height={30} fill="#9A6A44" /><rect x={900} y={450} width={120} height={120} fill="#B98152" /><rect x={900} y={590} width={20} height={200} fill="#7A4B32" /><rect x={1000} y={590} width={20} height={200} fill="#7A4B32" /></g>
    <g opacity={kf(t, [[14, 0], [24, 1]])}><L.Card x={960} y={880} title="Alice Huang" w={640} /></g></g>)),
  S074: W(({ t }) => (<g><L.Bg k="paper" /><rect x={955} y={0} width={10} height={1080} fill={INK} /><L.Person x={480} y={700} s={1.3} p={{ expr: 'neutral' }} /><L.Person who="guestB" x={1440} y={700} s={1.3} />
    <L.Card x={480} y={200} title="Jensen Huang" w={600} /><L.Card x={1440} y={200} title="Alice Huang" w={600} /><L.Txt x={960} y={540} text="≠" size={200} fill="#C8271F" /></g>), 'No relation'),
  S076: W(({ t }) => (<g><L.Bg k="gold" />{[-1, 1].map((d) => <g key={d} transform={`translate(${960 + d * 330} 480)`} stroke={INK} strokeWidth={8}><rect x={-230} y={-90} width={460} height={180} rx={20} fill="#fff" /><rect x={-230} y={-90} width={460} height={50} rx={20} fill="#E8453C" /><text y={55} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={86} fill={INK} stroke="none">HUANG</text></g>)}
    <g transform={`translate(960 ${760 - Math.abs(Math.sin(t / 6)) * 20})`} stroke={INK} strokeWidth={7}><circle r={70} fill="#EFCFAE" /><path d="M-160 120 Q-110 20 -70 90 M160 120 Q110 20 70 90" fill="none" strokeWidth={14} /><path d="M-30 20 h60" /></g></g>)),
};
