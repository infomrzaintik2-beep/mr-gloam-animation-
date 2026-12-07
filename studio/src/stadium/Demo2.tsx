import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Hero, basePose, Pose, LOOKS, KitDefs, SetDefs, camT, kf, rnd, shake } from '../engine';
import { StadiumSet, Tufts, INK } from './Stadium';
import { Bruno } from './Lifter';

const pip = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });
type S = React.FC<{ t: number }>;
const jolt = (t: number, from: number, len: number, amp: number) => { const s = shake(t, from, len, amp); return `translate(${s.x} ${s.y})`; };

const Speed: React.FC<{ t: number; n?: number }> = ({ t, n = 60 }) => (
  <g stroke="#fff" strokeLinecap="round">{Array.from({ length: n }).map((_, i) => {
    const x = ((rnd(7, i) * 2600 - t * (70 + rnd(8, i) * 60)) % 2600 + 2600) % 2600 - 300;
    const y = rnd(9, i) * 1080;
    return <path key={i} d={`M${x} ${y} l${120 + rnd(10, i) * 320} ${-30}`} strokeWidth={2 + rnd(11, i) * 7} opacity={0.35 + rnd(12, i) * 0.5} />;
  })}</g>
);

// 1: barbell plates rush the camera
const Swing: S = ({ t }) => (
  <g transform={jolt(t, 0, 30, 9)}>
    <g filter="url(#blur16)" transform={camT(1100 + t * 22, 560, 1.8)}><StadiumSet t={t} /></g>
    <g transform={`translate(${kf(t, [[0, 1500], [30, 1100]])} 480) rotate(-12) scale(${kf(t, [[0, 0.8], [30, 1.25]])})`} stroke={INK} strokeWidth={8}>
      <rect x={-1500} y={-28} width={1500} height={56} fill="#C9CFDB" />
      {[150, 100, 50, 0].map((d) => <ellipse key={d} cx={d} cy={0} rx={150} ry={340} fill={d ? '#383D49' : '#565C6A'} />)}
      <ellipse cx={0} cy={0} rx={95} ry={220} fill="none" stroke="#7A8192" /><ellipse cx={0} cy={0} rx={30} ry={62} fill="#C9CFDB" />
    </g>
    <Speed t={t} />
  </g>
);

// 2: face-off
const FaceOff: S = ({ t }) => (
  <g transform={camT(960, 600, kf(t, [[0, 1.12], [36, 1.24]]))}>
    <StadiumSet t={t} />
    <Bruno x={640} y={900} s={0.9} swing={kf(t, [[0, -14], [20, -20], [30, 4]])} />
    <Hero look={LOOKS.pip} pose={pip({ x: 1280, y: 790, yaw: -0.45, expr: 'smug' })} rimId="rimL" shadow={1} />
  </g>
);

// 3: graphic impact frame
const Impact: S = ({ t }) => (
  <g transform={jolt(t, 0, 15, 22)}>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#EFE3C4" />
    {Array.from({ length: 44 }).map((_, i) => {
      const a = (i / 44) * Math.PI * 2, r = 130 + rnd(5, i) * 120;
      return <path key={i} d={`M${1150 + Math.cos(a) * r} ${540 + Math.sin(a) * r} L${1150 + Math.cos(a - 0.012) * 1800} ${540 + Math.sin(a - 0.012) * 1800} L${1150 + Math.cos(a + 0.012) * 1800} ${540 + Math.sin(a + 0.012) * 1800}Z`} fill={INK} />;
    })}
    <Bruno x={600} y={1160} s={1.4} flat={INK} />
    <circle cx={1330} cy={430} r={150} fill="#fff" /><path d="M1250 600 h160 l40 480 h-240Z" fill="#fff" />
  </g>
);

// 4: ankle weights
const Weights: S = ({ t }) => {
  const drop = kf(t, [[0, -70], [9, 0]]);
  return (
    <g transform={jolt(t, 9, 10, 18)}>
      <g filter="url(#blur16)" transform={camT(700, 800, 2.4)}><StadiumSet t={t} /></g>
      {[640, 1210].map((x) => (
        <g key={x} transform={`translate(${x} ${drop})`} stroke={INK} strokeWidth={7}>
          <rect x={-95} y={-100} width={190} height={720} fill="#23305E" />
          <rect x={-85} y={820} width={190} height={90} rx={40} fill="#F1EEF8" />
          <rect x={-150} y={560} width={300} height={280} rx={40} fill="#4A4F5B" />
          <rect x={-150} y={560} width={300} height={46} rx={23} fill="#767D8E" />
          <text x={0} y={745} textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight={800} fontSize={72} fill="#E3E7F0" stroke="none">1000 LB</text>
        </g>
      ))}
      <Tufts y={1060} />
    </g>
  );
};

// 5: white line-art hologram
const Holo: S = ({ t }) => {
  const draw = kf(t, [[0, 0], [28, 1]]);
  const sq = Math.sin(Math.max(0, t - 18) / 7) * 40;
  return (
    <g>
      <g transform={camT(1200, 520, 1.3)}><StadiumSet t={t} /></g>
      <rect width={1920} height={1080} fill="#0B1633" opacity={0.55} />
      <g transform={`translate(960 ${sq > 0 ? sq : 0})`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeDasharray={2400} strokeDashoffset={2400 * (1 - draw)}>
        <circle cx={0} cy={250} r={70} />
        <path d="M-60 330 C-190 360 -150 480 -80 600 L80 600 C150 480 190 360 60 330Z M-80 600 L-170 760 L-130 920 M80 600 L170 760 L130 920 M-140 390 L-270 500 L-260 600 M140 390 L270 500 L260 600 M-520 610 L520 610 M-440 500 v220 M-480 530 v160 M440 500 v220 M480 530 v160" />
      </g>
      <g fill="#fff" fontFamily="Fragment Mono, monospace" fontSize={40} opacity={draw}><text x={120} y={160}>LOAD: 1000 LB x 2</text><text x={120} y={220}>= 907 kg</text></g>
    </g>
  );
};

// 6: hero close-up
const Close: S = ({ t }) => (
  <g transform={camT(1010, 560, kf(t, [[0, 2.6], [36, 3.1]]))}>
    <g filter="url(#blur6)"><StadiumSet t={t} /></g>
    <Hero look={LOOKS.pip} pose={pip({ x: 1010, y: 760, yaw: 0.05, expr: t < 14 ? 'neutral' : 'smug', blink: t >= 13 && t <= 15 ? 1 : 0 })} rimId="rimR" shadow={0} />
  </g>
);

const SHOTS: [S, number, number][] = [[Swing, 30, 18], [FaceOff, 36, 24], [Impact, 15, 8], [Weights, 36, 18], [Holo, 48, 34], [Close, 36, 24]];
export const DEMO2_LEN = SHOTS.reduce((a, s) => a + s[1], 0);

const Frame: React.FC<{ C: S; t: number; flash?: boolean }> = ({ C, t, flash }) => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <KitDefs /><SetDefs /><C t={t} />
      {flash ? <rect width={1920} height={1080} fill="#fff" opacity={0.7} /> : null}
    </svg>
  </AbsoluteFill>
);

export const Demo2: React.FC = () => {
  let f = useCurrentFrame();
  for (const [C, len] of SHOTS) {
    if (f < len) return <Frame C={C} t={f} flash={f === 0} />;
    f -= len;
  }
  return null;
};
export const Demo2Board: React.FC = () => { const [C, , key] = SHOTS[useCurrentFrame()]; return <Frame C={C} t={key} />; };
