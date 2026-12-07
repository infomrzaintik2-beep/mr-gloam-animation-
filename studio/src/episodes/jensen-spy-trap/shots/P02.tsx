import React from 'react';
import { Hero, basePose, Pose, LOOKS, ShotProps, camT, kf, FONT, rnd } from '../../../engine';
import { BarBack, BarDefs, BarTable, BarGuests, INK } from '../../../jensen/BarSet';
import { Scene, Card } from './P01';

// P02 (S010-S015) and P03 (S016-S018): reactions, Jensen card, wealth beat, the door, Jensen walks in and drinks.
const P = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });
const shakeHeads = (t: number) => (i: number) => ({ headTilt: Math.sin(t / 2.2 + i) * 8, expr: i % 2 ? ('smug' as const) : ('happy' as const), yaw: Math.sin(t / 4 + i) * 0.3 });

export const S010: React.FC<ShotProps> = ({ t }) => <Scene t={t} cam={camT(960, 640, 1.35)} over={shakeHeads(t)} />;

// Jensen portrait card with an original green "eye" mark (not the real logo)
const Plain: React.FC<{ c1?: string; c2?: string }> = ({ c1 = '#E9F1FA', c2 = '#CFE0F2' }) => (
  <g><defs><linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c1} /><stop offset="100%" stopColor={c2} /></linearGradient></defs><rect width={1920} height={1080} fill="url(#pl)" /></g>
);
const Eye: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6}>
    <path d="M-80 0 Q0 -70 80 0 Q0 70 -80 0Z" fill="#76B900" /><circle r={26} fill="#F4F8EC" /><circle r={12} fill={INK} />
  </g>
);
export const S011: React.FC<ShotProps> = ({ t }) => {
  const a = kf(t, [[0, 0], [8, 1]]);
  return (
    <g>
      <Plain />
      <circle cx={620} cy={560} r={420} fill="#CFE6A6" opacity={0.5} />
      <Eye x={1450} y={300} s={2.4} />
      <Hero look={LOOKS.jensen} shadow={0.3} pose={P({ x: 640, y: 640 + (1 - a) * 30, scale: 1.55, expr: 'happy', yaw: 0.2, armR: { a: 150, b: 20 } })} />
      <g opacity={a}><rect x={1020} y={620} width={760} height={190} rx={24} fill="#F4EBD8" stroke={INK} strokeWidth={6} />
        <text x={1060} y={705} fontFamily={FONT.title} fontWeight={800} fontSize={64} fill={INK}>Jensen Huang</text>
        <text x={1060} y={770} fontFamily={FONT.title} fontWeight={600} fontSize={38} fill={INK}>founder &amp; CEO, Nvidia</text></g>
    </g>
  );
};

export const S012: React.FC<ShotProps> = ({ t }) => {
  const g = kf(t, [[0, 0], [40, 1]]);
  return (
    <g>
      <Plain c1="#FFF3CF" c2="#F6D98A" />
      <g stroke={INK} strokeWidth={6}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={1060 + i * 100} y={780 - (140 + i * 70 * g)} width={80} height={140 + i * 70 * g} fill={['#6C9BD2', '#4C7DB8'][i % 2]} />)}</g>
      <Hero look={LOOKS.jensen} shadow={0.3} pose={P({ x: 540, y: 640, scale: 1.4, expr: 'smug', yaw: 0.25 })} />
      {Array.from({ length: 26 }).map((_, i) => {
        const x = 200 + (i % 9) * 85 + (Math.floor(i / 9) % 2) * 40, y = 810 - Math.floor(i / 9) * 38 - rnd(2, i) * 10;
        return <g key={i} stroke={INK} strokeWidth={4} opacity={i < g * 26 ? 1 : 0}><ellipse cx={x} cy={y} rx={42} ry={16} fill="#F2B632" /><ellipse cx={x} cy={y - 6} rx={34} ry={11} fill="#FFD866" /></g>;
      })}
      <text x={1060} y={180} fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={INK}>one of the richest</text>
    </g>
  );
};

export const S013: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1], [24, 1.25]]))}><S012 t={40} len={40} f={0} /></g>
);

const Door: React.FC<{ open?: number }> = ({ open = 0 }) => (
  <g stroke={INK} strokeWidth={8}>
    <rect x={760} y={170} width={400} height={530} fill="#2A1A1A" />
    <g transform={`translate(760 0) scale(${1 - open * 0.8} 1)`}><rect x={0} y={170} width={400} height={530} fill="#5A3A33" />
      <rect x={40} y={215} width={150} height={190} fill="#4A2E2A" /><rect x={210} y={215} width={150} height={190} fill="#4A2E2A" /><rect x={40} y={440} width={150} height={190} fill="#4A2E2A" /><rect x={210} y={440} width={150} height={190} fill="#4A2E2A" /><circle cx={360} cy={470} r={16} fill="#E9B454" /></g>
  </g>
);
export const S014: React.FC<ShotProps> = ({ t }) => (
  <g>
    <BarDefs /><rect x={-400} y={-300} width={2720} height={1000} fill="url(#barWall)" /><rect x={-400} y={700} width={2720} height={700} fill="url(#barFloor)" />
    <Door />
    <g transform="translate(1500 300)" stroke={INK} strokeWidth={7}><circle r={120} fill="#F4EBD8" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-100} x2={0} y2={-84} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-84} transform={`rotate(${kf(t, [[0, 354], [48, 360]])})`} strokeWidth={6} /><line x1={0} y1={0} x2={0} y2={-60} strokeWidth={9} /></g>
    <g transform="translate(260 260)" stroke={INK} strokeWidth={7}><rect width={360} height={150} rx={40} fill="#F4EBD8" /><text x={180} y={100} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={INK}>dare?</text>
      <line x1={20} y1={20} x2={340} y2={130} stroke="#E8453C" strokeWidth={14} opacity={kf(t, [[18, 0], [28, 1]])} /></g>
  </g>
);
export const S015: React.FC<ShotProps> = ({ t }) => <Scene t={t} cam={camT(960, 620, 1.25)} over={(i) => ({ expr: i % 2 ? 'worried' : 'smug', look: i < 2 ? 1 : -1 })} />;

// P03: Jensen arrives
export const S016: React.FC<ShotProps> = ({ t }) => {
  const open = kf(t, [[0, 0], [14, 1]]);
  const walk = kf(t, [[10, 0], [62, 1]]);
  return (
    <g transform={camT(960, 520, kf(t, [[0, 1.0], [62, 1.15]]))}>
      <BarDefs /><rect x={-400} y={-300} width={2720} height={1000} fill="url(#barWall)" /><rect x={-400} y={700} width={2720} height={700} fill="url(#barFloor)" />
      <Door open={open} />
      <path d="M760 700 L1160 700 L1500 1100 L420 1100Z" fill="#FFD08A" opacity={0.3 * open} />
      <g opacity={open > 0.5 ? 1 : 0}><Hero look={LOOKS.jensen} shadow={0.5} pose={P({ x: 960 + (walk - 0.5) * 80, y: 690 + walk * 160, scale: 0.7 + walk * 0.45, expr: 'happy', armR: { a: 150 + Math.sin(t / 3) * 10, b: 20 }, legL: { a: 14 * Math.sin(t / 3), b: 0 }, legR: { a: -14 * Math.sin(t / 3), b: 0 } })} /></g>
    </g>
  );
};
export const S017: React.FC<ShotProps> = ({ t }) => {
  const sit = kf(t, [[0, 0], [20, 1]]);
  return (
    <g transform={camT(960, 640, 1.3)}>
      <BarBack t={t} /><BarGuests t={t} names={['guestA', 'guestB', 'guestC', 'guestD', 'guestE']} over={() => ({ yaw: 0 })} />
      <g transform={`translate(0 ${(1 - sit) * 20})`}><Hero look={LOOKS.jensen} shadow={0} pose={P({ x: 960, y: 800 - sit * 8, scale: 0.9 * (1 + (1 - sit) * 0.08), expr: 'happy', yaw: 0.15 })} /></g>
      <BarTable />
    </g>
  );
};
export const S018: React.FC<ShotProps> = ({ t }) => {
  const up = kf(t, [[0, 0], [22, 1], [44, 1], [60, 0]]);
  const clink = t > 26 && t < 40 ? 1 : 0;
  return (
    <g>
      <g filter="url(#blur6)"><BarBack t={t} /></g>
      <rect width={1920} height={1080} fill="#2A1A1A" opacity={0.2} />
      <Hero look={LOOKS.jensen} shadow={0} pose={P({ x: 760, y: 1300, scale: 2.2, expr: up > 0.6 ? 'cool' : 'happy', yaw: 0.2, armR: { a: 70 + up * 90, b: 70 }, handR: 'open' })} />
      <g transform={`translate(${1080 - up * 60} ${760 - up * 200}) rotate(${-12 * up})`} stroke={INK} strokeWidth={9}>
        <path d="M-70 -200 h140 l-20 200 h-100Z" fill="#F6E6C4" fillOpacity={0.6} /><path d="M-58 -90 h116 l-10 90 h-96Z" fill="#D98E2E" /></g>
      {clink ? <g stroke="#fff" strokeWidth={7} strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={1180} y1={520} x2={1180 + Math.cos(-0.3 - i * 0.55) * 110} y2={520 + Math.sin(-0.3 - i * 0.55) * 110} />)}</g> : null}
    </g>
  );
};
