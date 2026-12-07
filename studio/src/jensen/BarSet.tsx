import React from 'react';
import { Hero, basePose, Pose, LOOKS, CastName, Skyline, rnd, FONT } from '../engine';

// BAR set for episode jensen-spy-trap (small Taipei bar after midnight). Same flat-vector look as the stadium:
// navy outline #1B2547, flat colour, warm interior light, cool night outside. World 1920x1080, table top y ~ 800.
export const INK = '#1B2547';

export const BarDefs: React.FC = () => (
  <defs>
      <linearGradient id="barWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6B3F52" /><stop offset="100%" stopColor="#8E5A5A" /></linearGradient>
      <linearGradient id="barNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#14214E" /><stop offset="100%" stopColor="#4A5CA8" /></linearGradient>
      <linearGradient id="barFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A3A33" /><stop offset="100%" stopColor="#32201F" /></linearGradient>
      <radialGradient id="barGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FFD08A" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFD08A" stopOpacity={0} /></radialGradient>
    </defs>
);

export const BarBack: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <BarDefs />
    <rect x={-400} y={-300} width={2720} height={1000} fill="url(#barWall)" />
    <rect x={-400} y={700} width={2720} height={700} fill="url(#barFloor)" />
    <rect x={-400} y={690} width={2720} height={22} fill="#2A1A1A" stroke={INK} strokeWidth={4} />
    {/* window onto Taipei at night */}
    <g stroke={INK} strokeWidth={8}>
      <rect x={300} y={110} width={1000} height={520} fill="url(#barNight)" />
      <g clipPath="url(#barWinClip)">
        <Skyline y={620} seed={4} color="#1A2150" h={170} />
        {/* a segmented tower: generic, not a real building */}
        <g fill="#232C66" stroke="none">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${1000 - 34 + i * 2} ${600 - i * 58} h${68 - i * 4} l-6 -54 h${-56 + i * 4}Z`} />)}
          <rect x={996} y={100} width={8} height={70} />
        </g>
        {Array.from({ length: 26 }).map((_, k) => <rect key={k} x={320 + rnd(5, k) * 960} y={400 + rnd(6, k) * 200} width={9} height={11} fill="#FFC27A" opacity={0.3 + rnd(7, k) * 0.6} />)}
        {Array.from({ length: 22 }).map((_, k) => <circle key={k} cx={320 + rnd(8, k) * 960} cy={125 + rnd(9, k) * 180} r={2.4} fill="#fff" opacity={0.4 + 0.4 * Math.abs(Math.sin(t / 15 + k))} />)}
      </g>
      <line x1={800} y1={110} x2={800} y2={630} /><line x1={300} y1={370} x2={1300} y2={370} />
    </g>
    <defs><clipPath id="barWinClip"><rect x={300} y={110} width={1000} height={520} /></clipPath></defs>
    {/* neon sign (original wording, no brand) */}
    <g transform="translate(1560 250)">
      <circle r={170} fill="url(#barGlow)" />
      <rect x={-130} y={-60} width={260} height={120} rx={26} fill="#2A1A2E" stroke={INK} strokeWidth={6} />
      <text textAnchor="middle" y={22} fontFamily={FONT.ui} fontSize={78} letterSpacing={6} fill="#FF6FA8" stroke="#FFD0E4" strokeWidth={2} opacity={0.82 + 0.18 * Math.sin(t / 3)}>BAR</text>
    </g>
    {/* shelf with bottles */}
    <g stroke={INK} strokeWidth={5}>
      <rect x={1380} y={470} width={440} height={16} fill="#4A2E2A" />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${1410 + i * 68} 470)`}><rect x={-14} y={-96 + (i % 3) * 14} width={28} height={96 - (i % 3) * 14} rx={8} fill={['#C98A2E', '#3E8C6A', '#B84A3A', '#E8B04A', '#4A6FB0', '#C98A2E'][i]} /><rect x={-7} y={-122 + (i % 3) * 14} width={14} height={30} fill="#D9CFC0" /></g>)}
    </g>
    {/* wall clock, past midnight (12:14) */}
    <g transform="translate(1560 560)" stroke={INK} strokeWidth={6}>
      <circle r={64} fill="#F4EBD8" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-52} x2={0} y2={-44} transform={`rotate(${i * 30})`} strokeWidth={4} />)}
      <line x1={0} y1={0} x2={0} y2={-48} strokeWidth={5} transform="rotate(84)" /><line x1={0} y1={0} x2={0} y2={-34} strokeWidth={7} transform="rotate(7)" />
    </g>
    <ellipse cx={960} cy={760} rx={900} ry={260} fill="url(#barGlow)" opacity={0.5} />
  </g>
);

const GLASS = (x: number, y: number, k = 1) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INK} strokeWidth={4}>
    <path d="M-20 -44 h40 l-5 44 h-30Z" fill="#F6E6C4" fillOpacity={0.55} />
    <path d="M-17.5 -22 h35 l-2.5 22 h-30Z" fill="#D98E2E" /><rect x={-14} y={0} width={28} height={6} rx={3} fill="#F6E6C4" />
  </g>
);

/** The round table in front of the seated group, drawn over their legs. */
export const BarTable: React.FC<{ y?: number }> = ({ y = 800 }) => (
  <g>
    <g stroke={INK} strokeWidth={6}>
      <ellipse cx={960} cy={y + 170} rx={470} ry={60} fill="#1D1218" opacity={0.5} stroke="none" />
      <path d={`M400 ${y} L420 ${y + 215} Q960 ${y + 260} 1500 ${y + 215} L1520 ${y} Z`} fill="#5A3A33" />
      <ellipse cx={960} cy={y} rx={560} ry={78} fill="#9A6A44" />
      <ellipse cx={960} cy={y - 8} rx={540} ry={66} fill="#B98152" />
    </g>
    {[540, 700, 880, 1040, 1200, 1380].map((x, i) => <g key={x}>{GLASS(x, y - 10 + (i % 2) * 8)}</g>)}
    <g stroke={INK} strokeWidth={4}><path d="M940 780 h48 l-6 -80 h-36Z" fill="#C98A2E" /><rect x={954} y={668} width={20} height={32} fill="#D9CFC0" /></g>
  </g>
);

const P = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });
/** The group, five guests seated round the table (hips hidden behind it). */
export const BarGuests: React.FC<{ t: number; names?: CastName[]; over?: (i: number) => Partial<Pose> }> = ({ t, names = ['guestA', 'guestB', 'guestC', 'guestD', 'guestE'], over }) => (
  <g>
    {names.map((n, i) => (
      <Hero key={n} look={LOOKS[n]} shadow={0} pose={P({ x: 520 + i * 220, y: 780 + (i % 2) * 10, scale: 0.9, yaw: i < 2 ? 0.3 : i > 2 ? -0.3 : 0, tilt: Math.sin(t / 22 + i) * 1.2, expr: 'neutral', blink: (t + i * 17) % 90 > 87 ? 1 : 0, armR: { a: 60 + (i % 2) * 20, b: 40 }, ...(over ? over(i) : {}) })} />
    ))}
  </g>
);
