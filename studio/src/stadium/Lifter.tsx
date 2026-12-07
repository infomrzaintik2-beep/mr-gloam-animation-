import React from 'react';
import { INK } from './Stadium';

/** Original rival: "Bruno", shaved head, black handlebar moustache, green singlet. Origin at feet; about 600 tall. */
export const Bruno: React.FC<{ x: number; y: number; s?: number; swing?: number; flat?: string }> = ({ x, y, s = 1, swing = 0, flat }) => {
  const skin = flat ?? '#B9784C', shade = flat ?? '#955A36', suit = flat ?? '#1F8A5B', dark = flat ?? '#222A38';
  const limb = (d: string, w: number, c: string) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={flat ?? INK} strokeWidth={w + 10} /><path d={d} stroke={c} strokeWidth={w} /></g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={flat ?? INK} strokeWidth={5} strokeLinejoin="round">
      {limb('M-50 -230 L-85 -120 L-90 -20', 62, skin)}
      {limb('M50 -230 L85 -120 L100 -20', 62, skin)}
      <path d="M-130 -8 h80 v-32 h-55Z M70 -40 h45 l40 32 h-85Z" fill={dark} />
      <path d="M-90 -250 L-70 -300 L70 -300 L95 -250 L100 -170 L25 -185 L0 -215 L-25 -185 L-100 -170Z" fill={suit} />
      <path d="M-70 -295 C-150 -380 -140 -450 -70 -465 L70 -465 C140 -450 150 -380 70 -295Z" fill={skin} />
      <path d="M-62 -460 C-55 -410 -25 -390 0 -395 C25 -390 55 -410 62 -460 L72 -300 L-72 -300Z" fill={suit} />
      <path d="M-45 -355 Q0 -340 45 -355 M0 -390 L0 -320" stroke={shade} fill="none" />
      <rect x={-78} y={-312} width={156} height={30} rx={8} fill={dark} />
      <circle cx={0} cy={-530} r={66} fill={skin} />
      <path d="M-40 -550 L-8 -536 M40 -550 L8 -536" strokeWidth={11} fill="none" />
      <circle cx={-22} cy={-524} r={6} fill={dark} /><circle cx={22} cy={-524} r={6} fill={dark} />
      <path d="M0 -504 C-30 -515 -48 -490 -62 -496 C-52 -466 -18 -478 0 -488 C18 -478 52 -466 62 -496 C48 -490 30 -515 0 -504Z" fill={dark} />
      <g transform={`rotate(${swing} 0 -420)`}>
        {limb('M-105 -425 Q-170 -330 -40 -360', 70, skin)}
        {limb('M105 -425 Q190 -350 130 -370', 70, skin)}
        <path d="M-260 -366 L360 -366" stroke={flat ?? '#C9CFDB'} strokeWidth={18} />
        {[-250, -222, 322, 350].map((px, i) => <rect key={i} x={px - 14} y={-366 - (i === 1 || i === 2 ? 95 : 72)} width={30} height={(i === 1 || i === 2 ? 95 : 72) * 2} rx={12} fill={flat ?? '#4A4F5B'} />)}
        <circle cx={-40} cy={-362} r={32} fill={shade} /><circle cx={130} cy={-368} r={32} fill={shade} />
      </g>
    </g>
  );
};
