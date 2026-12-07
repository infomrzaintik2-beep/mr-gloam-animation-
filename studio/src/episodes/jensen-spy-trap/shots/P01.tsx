import React from 'react';
import { ShotProps, camT, kf, FONT, rnd } from '../../../engine';
import { BarBack, BarDefs, BarTable, BarGuests, INK } from '../../../jensen/BarSet';

// P01 (BAR), S002-S009: all in the same bar set, different cameras. Alice = guestB (index 1), neutral face, no likeness.
export const Scene: React.FC<{ t: number; cam: string; over?: (i: number) => any; blur?: boolean }> = ({ t, cam, over, blur }) => (
  <g transform={cam}>
    <g filter={blur ? 'url(#blur6)' : undefined}><BarBack t={t} /></g>
    <BarGuests t={t} over={over} /><BarTable />
  </g>
);
export const Card: React.FC<{ x: number; y: number; w: number; text: string; a?: number }> = ({ x, y, w, text, a = 1 }) => (
  <g opacity={a}><rect x={x} y={y} width={w} height={110} rx={20} fill="#F4EBD8" stroke={INK} strokeWidth={6} />
    <text x={x + 36} y={y + 74} fontFamily={FONT.title} fontWeight={800} fontSize={60} fill={INK}>{text}</text></g>
);

export const S002: React.FC<ShotProps> = ({ t }) => <Scene t={t} cam={camT(kf(t, [[0, 800], [35, 900]]), 640, 1.5)} />;

export const S003: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(1560, 560, kf(t, [[0, 3.2], [84, 3.6]]))}>
    <BarBack t={t} />
    <g transform="translate(1560 560)"><circle r={74} fill="none" stroke="#FFD08A" strokeWidth={4} opacity={0.5 + 0.3 * Math.sin(t / 4)} /></g>
  </g>
);

export const S004: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Scene t={t} cam={camT(960, 560, kf(t, [[0, 1.0], [52, 1.12]]))} />
    <g transform={camT(960, 560, kf(t, [[0, 1.0], [52, 1.12]]))}><ellipse cx={740} cy={640} rx={150} ry={210} fill="#FFE6A8" opacity={0.18} /></g>
  </g>
);

export const S005: React.FC<ShotProps> = ({ t }) => {
  const clink = kf(t, [[0, 0], [30, 1], [62, 1]]);
  return (
    <g>
      <g filter="url(#blur6)"><BarBack t={t} /></g>
      <rect width={1920} height={1080} fill="#2A1A1A" opacity={0.25} />
      {[[-1, 0], [1, 0]].map(([d], k) => (
        <g key={k} transform={`translate(${960 + d * (330 - clink * 190)} ${700 - Math.sin(clink * Math.PI) * 30}) rotate(${d * (14 - clink * 14)})`} stroke={INK} strokeWidth={9}>
          <path d="M-90 -250 h180 l-24 250 h-132Z" fill="#F6E6C4" fillOpacity={0.6} />
          <path d="M-76 -120 h152 l-14 120 h-124Z" fill="#D98E2E" /><rect x={-66} y={0} width={132} height={30} rx={14} fill="#F6E6C4" />
        </g>
      ))}
      {t > 28 ? <g stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={Math.max(0, 1 - (t - 28) / 14)}>{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={960} y1={430} x2={960 + Math.cos(-0.4 - i * 0.6) * 90} y2={430 + Math.sin(-0.4 - i * 0.6) * 90} />)}</g> : null}
    </g>
  );
};

// S006: Alice's hand raises one finger (the bet); the others turn their heads toward her.
export const S006: React.FC<ShotProps> = ({ t }) => {
  const up = kf(t, [[0, 0], [24, 1]]);
  return (
    <g>
      <g transform={camT(740, 700, 2.0)}>
        <g filter="url(#blur6)"><BarBack t={t} /></g>
        <BarGuests t={t} over={(i) => (i === 1 ? { armR: { a: 60 + up * 120, b: 40 - up * 40 }, handR: 'point', expr: 'smug', yaw: 0.1 } : { yaw: i < 1 ? 0.3 * (1 - up) + 0.1 : -0.3 - up * 0.2, look: i < 1 ? up : -up })} />
        <BarTable />
      </g>
    </g>
  );
};

export const S007: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(740, kf(t, [[0, 800], [52, 700]]), 1.6) + ' rotate(-3 740 700)'}>
    <BarBack t={t} /><BarGuests t={t} over={(i) => (i === 1 ? { expr: 'smug', armR: { a: 150, b: 10 }, handR: 'point', yaw: 0.15 } : { look: i < 1 ? 1 : -1 })} /><BarTable />
  </g>
);

// S008: over the shoulder: a dark guest silhouette in front (blurred), Alice talking, a "?" bubble.
export const S008: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Scene t={t} cam={camT(900, 640, 1.9)} over={(i) => (i === 1 ? { expr: 'smug', headTilt: Math.sin(t / 3) * 3 } : {})} />
    <g filter="url(#blur16)"><path d="M-100 1080 L-100 560 Q120 420 380 600 Q520 760 600 1080Z" fill="#0F1118" opacity={0.92} /><circle cx={220} cy={470} r={150} fill="#0F1118" /></g>
    <g transform={`translate(540 ${130 - Math.sin(t / 6) * 6})`} stroke={INK} strokeWidth={7}>
      <path d="M0 0 h360 a40 40 0 0 1 40 40 v90 a40 40 0 0 1 -40 40 h-220 l-60 60 v-60 h-80 a40 40 0 0 1 -40 -40 v-90 a40 40 0 0 1 40 -40Z" fill="#F4EBD8" />
      <text x={200} y={125} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill={INK}>?</text>
    </g>
  </g>
);

// S009: the bar door, still closed, warm light at its edge. Push-in. Jensen is NOT shown.
export const S009: React.FC<ShotProps> = ({ t }) => (
  <g transform={camT(960, 560, kf(t, [[0, 1.0], [50, 1.7]]))}>
    <BarDefs />
    <rect x={-400} y={-300} width={2720} height={1000} fill="url(#barWall)" />
    <rect x={-400} y={700} width={2720} height={700} fill="url(#barFloor)" />
    <rect x={-400} y={690} width={2720} height={22} fill="#2A1A1A" stroke={INK} strokeWidth={4} />
    <g stroke={INK} strokeWidth={8}>
      <rect x={760} y={170} width={400} height={530} fill="#5A3A33" /><rect x={800} y={215} width={150} height={190} fill="#4A2E2A" /><rect x={970} y={215} width={150} height={190} fill="#4A2E2A" />
      <rect x={800} y={440} width={150} height={190} fill="#4A2E2A" /><rect x={970} y={440} width={150} height={190} fill="#4A2E2A" />
      <circle cx={1120} cy={470} r={16} fill="#E9B454" />
    </g>
    <path d="M1160 700 L1160 170 L1230 150 L1300 700Z" fill="#FFD08A" opacity={0.35 + 0.1 * Math.sin(t / 5)} />
    <rect x={1156} y={170} width={8} height={530} fill="#FFE6A8" opacity={0.9} />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={1180 + rnd(3, i) * 120} cy={300 + ((rnd(4, i) * 400 + t * 2) % 400)} r={3} fill="#FFE6A8" opacity={0.5} />)}
  </g>
);
