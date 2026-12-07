import React from 'react';
import { rnd } from '../engine';

export const INK = '#1B2547';

/** Daylight stadium. World 1920x1080, horizon y 600. */
export const StadiumSet: React.FC<{ t: number }> = ({ t }) => {
  const cols = ['#E8453C', '#F2C94C', '#FFFFFF', '#3B82F6', '#F08A4B', '#9B6BD6', '#2D3A66'];
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2F7FD6" /><stop offset="100%" stopColor="#CFEAF7" /></linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8BD44A" /><stop offset="100%" stopColor="#37902A" /></linearGradient>
      </defs>
      <rect x={-400} y={-400} width={2720} height={1000} fill="url(#sky)" />
      {[[260, 190, 1.2], [860, 110, 0.8], [1480, 220, 1]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x + t * 0.3} ${y}) scale(${s})`} fill="#fff">
          <circle cx={-80} cy={10} r={56} /><circle cx={0} cy={-18} r={78} /><circle cx={85} cy={8} r={60} />
          <rect x={-135} y={14} width={270} height={52} rx={26} />
        </g>
      ))}
      <g stroke={INK} strokeWidth={4}>
        <rect x={200} y={420} width={700} height={190} fill="#B5503C" />
        <rect x={490} y={340} width={120} height={270} fill="#BE5740" />
        <path d="M475 342 L550 280 L625 342Z" fill="#F3EAD3" />
        {Array.from({ length: 36 }).map((_, i) => <rect key={i} x={230 + (i % 12) * 55} y={440 + Math.floor(i / 12) * 50} width={22} height={30} fill="#F2E6C9" />)}
        <path d="M1060 600 L1100 350 L2300 350 L2300 600Z" fill="#D8CDBA" />
      </g>
      {Array.from({ length: 420 }).map((_, i) => {
        const row = Math.floor(i / 60);
        const x = 1110 + (i % 60) * 17 + (row % 2) * 8;
        const y = 372 + row * 28 + Math.sin(t / 4 + i * 1.7) * (rnd(2, i) > 0.6 ? 4 : 1);
        return <g key={i}><rect x={x - 6} y={y} width={12} height={16} rx={4} fill={cols[Math.floor(rnd(3, i) * cols.length)]} /><circle cx={x} cy={y - 4} r={6} fill={rnd(4, i) > 0.5 ? '#F1C7A1' : '#A9714B'} /></g>;
      })}
      <rect x={1060} y={565} width={1240} height={45} fill="#2C58A8" stroke={INK} strokeWidth={4} />
      <rect x={-400} y={600} width={2720} height={900} fill="url(#grass)" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-400} y={620 + i * i * 22 + i * 30} width={2720} height={14 + i * 14} fill="#2E7D1E" opacity={0.2} />)}
      <path d="M-400 730 L2300 650" stroke="#fff" strokeWidth={9} />
    </g>
  );
};

export const Tufts: React.FC<{ y: number }> = ({ y }) => (
  <g>{Array.from({ length: 60 }).map((_, i) => {
    const x = -40 + i * 34, h = 60 + rnd(1, i) * 120, l = (rnd(2, i) - 0.5) * 60;
    return <path key={i} d={`M${x - 10} ${y + 90} Q${x} ${y - h / 2} ${x + l} ${y - h} Q${x + 8} ${y - h / 3} ${x + 14} ${y + 90}Z`} fill={i % 2 ? '#5DB83A' : '#2E8A2A'} />;
  })}</g>
);
