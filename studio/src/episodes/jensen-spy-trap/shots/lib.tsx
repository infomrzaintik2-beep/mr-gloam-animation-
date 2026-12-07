import React from 'react';
import { Hero, basePose, Pose, LOOKS, CastName, FONT, rnd } from '../../../engine';

// Icon + stage library for the data-driven shots (auto.tsx). Flat vector, navy outline, bright treatment (STYLE.md).
export const INK = '#1B2547';
export const GREEN = '#76B900';
const sw = { stroke: INK, strokeWidth: 7 } as const;
export const P = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });

export const BG: Record<string, [string, string]> = {
  sky: ['#8EC5F0', '#DDEFFA'], paper: ['#EDEFFA', '#CBD1EE'], gold: ['#FFF3CF', '#F6D98A'], night: ['#2A2F52', '#14172E'],
  red: ['#F3E3D8', '#E7C3B4'], green: ['#E3F2CE', '#BFE08A'], office: ['#EAF0F6', '#C9D6E4'], dark: ['#1C2140', '#0C0F22'], white: ['#FFFFFF', '#EEF2F8'],
};
export const Bg: React.FC<{ k?: string }> = ({ k = 'paper' }) => {
  const [a, b] = BG[k] ?? BG.paper;
  return (<g><defs><linearGradient id={`lb-${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></linearGradient></defs><rect x={-400} y={-300} width={2720} height={1700} fill={`url(#lb-${k})`} /></g>);
};
export const Cap: React.FC<{ text: string; y?: number; sub?: string }> = ({ text, y = 880, sub }) => (
  <g><rect x={160} y={y} width={1600} height={sub ? 170 : 120} rx={22} fill="#F4EBD8" stroke={INK} strokeWidth={6} />
    <text x={960} y={y + 80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={text.length > 40 ? 46 : 60} fill={INK}>{text}</text>
    {sub ? <text x={960} y={y + 132} textAnchor="middle" fontFamily={FONT.title} fontWeight={500} fontSize={34} fill={INK}>{sub}</text> : null}</g>
);
export const Txt: React.FC<{ x: number; y: number; text: string; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end' }> = ({ x, y, text, size = 56, fill = INK, anchor = 'middle' }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT.title} fontWeight={800} fontSize={size} fill={fill}>{text}</text>
);
export const Person: React.FC<{ who?: CastName; x: number; y?: number; s?: number; p?: Partial<Pose> }> = ({ who = 'jensen', x, y = 700, s = 1, p }) => (
  <Hero look={LOOKS[who]} shadow={0.3} pose={P({ x, y, scale: s, ...p })} />
);
type I = { x?: number; y?: number; s?: number; t?: number };
const G: React.FC<I & { children: React.ReactNode }> = ({ x = 960, y = 540, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...sw}>{children}</g>;

export const Chip: React.FC<I & { holo?: boolean; hl?: string }> = ({ x, y, s, t = 0, holo, hl = GREEN }) => (
  <G x={x} y={y} s={s}>
    {Array.from({ length: 8 }).map((_, i) => <g key={i}><rect x={-120 + i * 30} y={-190} width={14} height={50} fill={holo ? '#fff' : '#C9CFDB'} /><rect x={-120 + i * 30} y={140} width={14} height={50} fill={holo ? '#fff' : '#C9CFDB'} /><rect x={-190} y={-120 + i * 30} width={50} height={14} fill={holo ? '#fff' : '#C9CFDB'} /><rect x={140} y={-120 + i * 30} width={50} height={14} fill={holo ? '#fff' : '#C9CFDB'} /></g>)}
    <rect x={-150} y={-150} width={300} height={300} rx={26} fill={holo ? 'none' : '#2E3340'} stroke={holo ? '#fff' : INK} />
    <rect x={-80} y={-80} width={160} height={160} rx={14} fill={holo ? 'none' : hl} stroke={holo ? '#fff' : INK} opacity={0.9 + 0.1 * Math.sin(t / 4)} />
  </G>
);
export const Rack: React.FC<I & { lit?: number }> = ({ x, y, s, lit = 1 }) => (
  <G x={x} y={y} s={s}><rect x={-80} y={-170} width={160} height={340} rx={10} fill="#3A4152" />
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={-64} y={-150 + i * 52} width={128} height={38} rx={6} fill="#566078" strokeWidth={4} /><circle cx={44} cy={-131 + i * 52} r={7} fill={lit ? GREEN : '#2A2F40'} strokeWidth={0} /></g>)}</G>
);
export const Tower: React.FC<I & { c?: string; w?: number; h?: number; label?: string }> = ({ x, y, s, c = '#6C9BD2', w = 150, h = 420, label }) => (
  <G x={x} y={y} s={s}><rect x={-w / 2} y={-h} width={w} height={h} fill={c} />
    {Array.from({ length: Math.floor(h / 70) }).map((_, r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={-w / 2 + 24 + k * (w / 2 - 14)} y={-h + 26 + r * 70} width={26} height={34} fill="#F4EBD8" strokeWidth={3} />))}
    {label ? <text y={50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={34} fill={INK} stroke="none">{label}</text> : null}</G>
);
export const Coins: React.FC<I & { n?: number }> = ({ x, y, s, n = 12 }) => (
  <G x={x} y={y} s={s}>{Array.from({ length: n }).map((_, i) => { const cx = ((i % 5) - 2) * 70 + (Math.floor(i / 5) % 2) * 30, cy = -Math.floor(i / 5) * 34; return <g key={i}><ellipse cx={cx} cy={cy} rx={44} ry={17} fill="#F2B632" strokeWidth={4} /><ellipse cx={cx} cy={cy - 6} rx={34} ry={11} fill="#FFD866" strokeWidth={3} /></g>; })}</G>
);
export const Bill: React.FC<I & { r?: number }> = ({ x, y, s, r = 0 }) => (
  <G x={x} y={y} s={s}><g transform={`rotate(${r})`}><rect x={-60} y={-32} width={120} height={64} rx={6} fill="#8ED08A" strokeWidth={5} /><circle r={18} fill="#BDE8B8" strokeWidth={4} /></g></G>
);
export const Lock: React.FC<I> = ({ x, y, s }) => (<G x={x} y={y} s={s}><path d="M-60 -20 V-80 a60 60 0 0 1 120 0 V-20" fill="none" strokeWidth={16} /><rect x={-90} y={-20} width={180} height={150} rx={20} fill="#E8453C" /><circle cy={50} r={16} fill={INK} /></G>);
export const Crate: React.FC<I & { label?: string }> = ({ x, y, s, label }) => (
  <G x={x} y={y} s={s}><rect x={-100} y={-70} width={200} height={140} fill="#C79A5C" /><rect x={-70} y={-36} width={140} height={72} fill="#2E3340" /><rect x={-48} y={-18} width={96} height={36} fill={GREEN} />
    {label ? <text y={104} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill={INK} stroke="none">{label}</text> : null}</G>
);
export const Question: React.FC<I> = ({ x, y, s }) => (<G x={x} y={y} s={s}><circle r={70} fill="#F4EBD8" /><text y={36} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill={INK} stroke="none">?</text></G>);
export const Hand: React.FC<I> = ({ x, y, s }) => (<G x={x} y={y} s={s}><path d="M-40 120 V0 a14 14 0 0 1 28 0 V-60 a14 14 0 0 1 28 0 V-70 a14 14 0 0 1 28 0 V-50 a14 14 0 0 1 28 0 V60 q0 90 -70 100Z" fill="#EFCFAE" /></G>);
export const Glass: React.FC<I> = ({ x, y, s }) => (<G x={x} y={y} s={s}><rect x={-300} y={-220} width={600} height={440} rx={30} fill="#BFE3F5" fillOpacity={0.45} strokeWidth={10} /><line x1={-240} y1={-160} x2={-120} y2={-40} stroke="#fff" strokeWidth={10} /></G>);
export const Podium: React.FC<I & { top?: React.ReactNode }> = ({ x, y, s, top }) => (
  <G x={x} y={y} s={s}><rect x={-330} y={0} width={220} height={120} fill="#7C8AA8" /><rect x={-110} y={-90} width={220} height={210} fill="#F2B632" /><rect x={110} y={-30} width={220} height={150} fill="#9FAFC8" />
    <text x={0} y={-10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={70} fill={INK} stroke="none">1</text>{top}</G>
);
export const Flag: React.FC<I & { c?: string; label?: string }> = ({ x, y, s, c = '#C8271F', label }) => (
  <G x={x} y={y} s={s}><line x1={0} y1={0} x2={0} y2={-260} strokeWidth={10} /><path d="M0 -260 h180 l-30 50 l30 50 h-180Z" fill={c} />{label ? <text x={60} y={60} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={34} fill={INK} stroke="none">{label}</text> : null}</G>
);
export const Building: React.FC<I & { c?: string; label?: string; dome?: boolean }> = ({ x, y, s, c = '#E7E1D0', label, dome }) => (
  <G x={x} y={y} s={s}><rect x={-260} y={-200} width={520} height={200} fill={c} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-230 + i * 72} y={-170} width={30} height={160} fill="#D2CCBA" strokeWidth={4} />)}
    <rect x={-300} y={-230} width={600} height={38} fill="#F4F0E4" />{dome ? <path d="M-130 -230 Q0 -420 130 -230Z" fill="#F7F4EA" /> : <path d="M-300 -230 L0 -330 L300 -230Z" fill="#F7F4EA" />}
    {label ? <text y={60} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={38} fill={INK} stroke="none">{label}</text> : null}</G>
);
export const Paper: React.FC<I & { lines?: number; r?: number }> = ({ x, y, s, lines = 6, r = 0 }) => (
  <G x={x} y={y} s={s}><g transform={`rotate(${r})`}><rect x={-170} y={-230} width={340} height={460} fill="#F4EFE2" />{Array.from({ length: lines }).map((_, i) => <line key={i} x1={-130} y1={-170 + i * 56} x2={i % 3 ? 130 : 30} y2={-170 + i * 56} stroke="#B9B3A2" strokeWidth={9} />)}</g></G>
);
export const Stamp: React.FC<I & { text: string; c?: string; r?: number }> = ({ x, y, s, text, c = '#D8332A', r = -12 }) => (
  <g transform={`translate(${x ?? 960} ${y ?? 540}) scale(${s ?? 1}) rotate(${r})`}><rect x={-250} y={-60} width={500} height={120} fill="none" stroke={c} strokeWidth={12} rx={10} /><text y={26} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill={c}>{text}</text></g>
);
export const Card: React.FC<I & { title: string; sub?: string; w?: number }> = ({ x = 960, y = 540, s = 1, title, sub, w = 760 }) => (
  <G x={x} y={y} s={s}><rect x={-w / 2} y={-80} width={w} height={sub ? 170 : 130} rx={24} fill="#F4EBD8" /><text y={sub ? -4 : 22} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={title.length > 22 ? 50 : 66} fill={INK} stroke="none">{title}</text>
    {sub ? <text y={52} textAnchor="middle" fontFamily={FONT.title} fontWeight={500} fontSize={34} fill={INK} stroke="none">{sub}</text> : null}</G>
);
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; c?: string }> = ({ x1, y1, x2, y2, c = '#2D8A4E' }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return <g stroke={c} strokeWidth={16} strokeLinecap="round" fill="none"><line x1={x1} y1={y1} x2={x2} y2={y2} /><path d={`M${x2 - Math.cos(a - 0.5) * 50} ${y2 - Math.sin(a - 0.5) * 50} L${x2} ${y2} L${x2 - Math.cos(a + 0.5) * 50} ${y2 - Math.sin(a + 0.5) * 50}`} /></g>;
};
export const MapBlob: React.FC<I & { c?: string; label?: string }> = ({ x, y, s, c = '#C8271F', label }) => (
  <G x={x} y={y} s={s}><path d="M-200 -80 L-80 -170 L90 -140 L210 -40 L170 120 L10 190 L-150 120Z" fill={c} />{label ? <text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#fff" stroke="none">{label}</text> : null}</G>
);
export const Clock: React.FC<I & { h?: number; m?: number }> = ({ x, y, s, h = 12, m = 0 }) => (
  <G x={x} y={y} s={s}><circle r={110} fill="#F4EBD8" />{Array.from({ length: 12 }).map((_, i) => <line key={i} y1={-92} y2={-76} transform={`rotate(${i * 30})`} strokeWidth={5} />)}
    <line y2={-84} transform={`rotate(${m * 6})`} strokeWidth={6} /><line y2={-58} transform={`rotate(${h * 30 + m / 2})`} strokeWidth={9} /></G>
);
export const Phone: React.FC<I & { text?: string }> = ({ x, y, s, text }) => (<G x={x} y={y} s={s}><rect x={-100} y={-190} width={200} height={380} rx={34} fill="#2E3340" /><rect x={-82} y={-160} width={164} height={310} rx={12} fill="#CFE6F7" />{text ? <text y={0} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={28} fill={INK} stroke="none">{text}</text> : null}</G>);
export const Plane: React.FC<I> = ({ x, y, s }) => (<G x={x} y={y} s={s}><path d="M-200 0 Q-100 -40 120 -20 L240 -60 L260 -30 L150 10 L240 70 L200 90 L90 40 Q-100 60 -200 0Z" fill="#F4F8FF" /></G>);
export const Scale: React.FC<I> = ({ x, y, s }) => (<G x={x} y={y} s={s}><line y1={-200} y2={120} strokeWidth={12} /><line x1={-220} y1={-180} x2={220} y2={-180} strokeWidth={12} /><path d="M-300 -60 h160 a80 80 0 0 1 -160 0Z M140 -60 h160 a80 80 0 0 1 -160 0Z" fill="#F2B632" /><rect x={-100} y={110} width={200} height={30} fill="#7C8AA8" /></G>);
export const Person2: React.FC<{ x: number; y?: number; s?: number; c?: string }> = ({ x, y = 700, s = 1, c = '#7C8AA8' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...sw}><circle cy={-190} r={50} fill="#D9C6AE" /><path d="M-60 -120 h120 l24 200 h-168Z" fill={c} /><rect x={-50} y={80} width={36} height={110} fill="#2E3340" /><rect x={14} y={80} width={36} height={110} fill="#2E3340" /></g>
);
