import React from 'react';
import { ShotProps, camT, kf, FONT } from '../../../engine';
import { BarBack, BarTable, BarGuests, INK } from '../../../jensen/BarSet';

// S001 (0.00-0.78 s) "It's June": night Taipei through the window, neon sign, group round a table, clock past midnight.
// TEXT: "Taipei, June 2024". Slow push-in on the whole bar.
export const S001: React.FC<ShotProps> = ({ t }) => {
  const a = kf(t, [[0, 0], [10, 1]]);
  return (
    <g>
      <g transform={camT(960, 520, kf(t, [[0, 1.0], [23, 1.08]]))}>
        <BarBack t={t} /><BarGuests t={t} /><BarTable />
      </g>
      <g opacity={a} transform={`translate(0 ${(1 - a) * 20})`}>
        <rect x={110} y={840} width={800} height={120} rx={20} fill="#F4EBD8" stroke={INK} strokeWidth={6} />
        <text x={150} y={920} fontFamily={FONT.title} fontWeight={800} fontSize={68} fill={INK}>Taipei, June 2024</text>
      </g>
    </g>
  );
};
