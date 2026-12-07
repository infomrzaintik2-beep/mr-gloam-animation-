import React from 'react';
import { Hero, basePose, Pose, LOOKS, ShotProps, camT, kf, FONT, rnd } from '../../../engine';
import { BarBack, BarTable, BarGuests, INK } from '../../../jensen/BarSet';
import { Scene } from './P01';

// P04 (S019-S023) and P05 (S024-S038): the laugh, "opening scene", the headline wall, the claim, the quick-fire icons, Congress, the title.
const P = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });
const Bg: React.FC<{ c1?: string; c2?: string; id?: string }> = ({ c1 = '#E9F1FA', c2 = '#CFE0F2', id = 'bg1' }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c1} /><stop offset="100%" stopColor={c2} /></linearGradient></defs><rect width={1920} height={1080} fill={`url(#${id})`} /></g>
);
const Cap: React.FC<{ text: string; a?: number; y?: number }> = ({ text, a = 1, y = 900 }) => (
  <g opacity={a}><rect x={160} y={y} width={1600} height={120} rx={22} fill="#F4EBD8" stroke={INK} strokeWidth={6} />
    <text x={960} y={y + 80} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={62} fill={INK}>{text}</text></g>
);
const Everyone: React.FC<{ t: number; cam: string; laugh?: boolean; jensen?: boolean }> = ({ t, cam, laugh = true, jensen = true }) => (
  <g transform={cam}>
    <BarBack t={t} />
    <BarGuests t={t} over={(i) => ({ expr: laugh ? 'happy' : 'neutral', headTilt: laugh ? Math.sin(t / 2 + i) * 7 : 0, tilt: laugh ? Math.sin(t / 2.5 + i) * 4 : 0 })} />
    {jensen ? <Hero look={LOOKS.jensen} shadow={0} pose={P({ x: 960, y: 792, scale: 0.9, expr: 'happy', yaw: 0.1, headTilt: Math.sin(t / 2) * 5 })} /> : null}
    <BarTable />
  </g>
);
const Dim: React.FC<{ o: number; c?: string }> = ({ o, c = '#0A0D1E' }) => <rect width={1920} height={1080} fill={c} opacity={o} />;

export const S019: React.FC<ShotProps> = ({ t }) => <Everyone t={t} cam={camT(960, 640, 1.3)} />;
export const S020: React.FC<ShotProps> = ({ t }) => (<g><Everyone t={t} cam={camT(960, 640, kf(t, [[0, 1.2], [58, 1.7]]))} /><Dim o={kf(t, [[0, 0], [58, 0.5]])} /></g>);
export const S021: React.FC<ShotProps> = ({ t }) => {
  const s = kf(t, [[0, 0.4], [8, 1.05], [12, 1]]);
  return (
    <g>
      <Everyone t={t} cam={camT(960, 640, 1.5)} laugh={false} /><Dim o={0.45} />
      <g transform={`translate(960 470) scale(${s})`} stroke={INK} strokeWidth={9}>
        <rect x={-300} y={-120} width={600} height={280} fill="#23284A" /><rect x={-300} y={-120} width={600} height={60} fill="#F4EBD8" />
        {[-240, -120, 0, 120, 240].map((x) => <path key={x} d={`M${x - 40} -120 l40 60 h-30 l-40 -60Z`} fill="#23284A" stroke="none" />)}
        <g transform={`rotate(${kf(t, [[0, -4], [6, -22], [10, 0]])} -300 -120)`}><rect x={-300} y={-190} width={600} height={60} fill="#F4EBD8" /></g>
        <text x={0} y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill="#F4EBD8" stroke="none">Scene 1</text>
      </g>
    </g>
  );
};
const Paper: React.FC<{ x: number; y: number; r: number; hot?: boolean }> = ({ x, y, r, hot }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth={6}>
    <rect x={-150} y={-200} width={300} height={400} fill="#F4EFE2" /><rect x={-120} y={-170} width={240} height={46} fill="#C9C3B2" />
    {[-90, -60, -30, 0, 30, 60, 90, 120].map((yy) => <line key={yy} x1={-120} y1={yy} x2={yy % 60 ? 120 : 20} y2={yy} stroke="#B9B3A2" strokeWidth={8} />)}
    {hot ? <g transform="rotate(-14)"><rect x={-130} y={-30} width={260} height={80} fill="none" stroke="#D8332A" strokeWidth={10} /><text x={0} y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={52} fill="#D8332A" stroke="none">SCANDAL</text></g> : null}
  </g>
);
export const S022: React.FC<ShotProps> = ({ t }) => (
  <g><Bg c1="#2A2F52" c2="#14172E" id="bgn" />
    {Array.from({ length: 12 }).map((_, i) => <Paper key={i} x={160 + (i % 6) * 320} y={300 + Math.floor(i / 6) * 440} r={(rnd(1, i) - 0.5) * 24} hot={(Math.floor(t / 3) + i) % 3 === 0} />)}
  </g>
);
export const S023: React.FC<ShotProps> = ({ t }) => (<g><Everyone t={t} cam={camT(960, 640, 1.05)} laugh={false} /><Dim o={0.55} /></g>);

// P05
const Tint: React.FC<{ o?: number }> = ({ o = 0.35 }) => <rect width={1920} height={1080} fill="#B3201F" opacity={o} />;
const Alice: React.FC<{ t: number; cam: string; sil?: boolean }> = ({ t, cam, sil }) => (
  <g transform={cam}><BarBack t={t} /><BarGuests t={t} over={(i) => (i === 1 ? { expr: 'neutral' } : { expr: 'neutral' })} />
    {sil ? <g opacity={0.8} fill="#0F1118"><circle cx={740} cy={648} r={60} /><path d="M690 700 h100 l30 100 h-160Z" /></g> : null}<BarTable /></g>
);
export const S024: React.FC<ShotProps> = ({ t }) => (<g><Alice t={t} cam={camT(740, 660, kf(t, [[0, 1.4], [21, 1.8]]))} sil /><Tint o={kf(t, [[0, 0], [21, 0.4]])} /><Cap text="U.S. officials say" a={kf(t, [[4, 0], [10, 1]])} /></g>);
export const S025: React.FC<ShotProps> = ({ t }) => (<g><Alice t={t} cam={camT(780, 660, 1.5)} sil /><Tint o={0.4} /><Cap text="U.S. officials say" /></g>);
const SpyIcon: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`translate(960 430) scale(${s})`} stroke={INK} strokeWidth={9}>
    <circle r={250} fill="#C8271F" /><path d="M0 -190 L50 -60 L190 -60 L78 22 L120 156 L0 76 L-120 156 L-78 22 L-190 -60 L-50 -60Z" fill="#F7D046" />
    <path d="M-120 20 Q0 -50 120 20 Q0 90 -120 20Z" fill="#F4F8F0" transform="translate(0 130) scale(0.8)" /><circle cx={0} cy={150} r={22} fill={INK} />
  </g>
);
export const S026: React.FC<ShotProps> = ({ t }) => (<g><Bg c1="#F3E3D8" c2="#E7C3B4" id="bgr" /><SpyIcon s={kf(t, [[0, 0.7], [10, 1]])} /><Cap text="reportedly" /></g>);
export const S027: React.FC<ShotProps> = ({ t }) => (<g><Bg c1="#F3E3D8" c2="#E7C3B4" id="bgr" /><g transform={camT(960, 430, kf(t, [[0, 1.3], [26, 1.6]]))}><SpyIcon /></g><Cap text="reportedly" /></g>);

const Icon: React.FC<{ kind: 'heart' | 'letter' | 'out' | 'in'; t: number }> = ({ kind, t }) => {
  const pop = kf(t, [[0, 0.5], [7, 1.08], [10, 1]]);
  return (
    <g><Bg id={'bi' + kind} c1="#EDEFFA" c2="#CBD1EE" />
      <g transform={`translate(960 470) scale(${pop})`} stroke={INK} strokeWidth={10}>
        {kind === 'heart' ? (<g><path d="M0 170 C-260 -20 -150 -170 0 -60 C150 -170 260 -20 0 170Z" fill="#E8453C" /><path d="M10 -60 L-40 30 L30 70 L-20 160" fill="none" strokeWidth={12} /></g>) : null}
        {kind === 'letter' ? (<g><rect x={-220} y={-150} width={440} height={300} fill="#F4EFE2" /><path d="M-220 -150 L0 20 L220 -150" fill="none" /><line x1={-150} y1={70} x2={60} y2={70} strokeWidth={8} /><line x1={-150} y1={105} x2={-10} y2={105} strokeWidth={8} /></g>) : null}
        {kind === 'out' || kind === 'in' ? (<g><rect x={-130} y={-230} width={260} height={400} fill="#5A3A33" /><rect x={-95} y={-190} width={190} height={150} fill="#4A2E2A" />
          <path d={kind === 'out' ? 'M-30 260 L270 260 M180 200 L270 260 L180 320' : 'M270 260 L-30 260 M60 200 L-30 260 L60 320'} fill="none" stroke="#2D8A4E" strokeWidth={18} strokeLinecap="round" /></g>) : null}
      </g></g>
  );
};
export const S028: React.FC<ShotProps> = ({ t }) => <Icon kind="heart" t={t} />;
export const S029: React.FC<ShotProps> = ({ t }) => <Icon kind="letter" t={t} />;
export const S030: React.FC<ShotProps> = ({ t }) => <Icon kind="out" t={t} />;
export const S031: React.FC<ShotProps> = ({ t }) => <Icon kind="in" t={t} />;

const Capitol: React.FC = () => (
  <g stroke={INK} strokeWidth={7}>
    <rect x={400} y={560} width={1120} height={200} fill="#F1EDE2" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={440 + i * 120} y={580} width={40} height={160} fill="#D9D3C2" />)}
    <rect x={640} y={470} width={640} height={90} fill="#F1EDE2" /><rect x={760} y={330} width={400} height={140} fill="#E7E1D0" /><path d="M780 330 Q960 150 1140 330Z" fill="#F7F4EA" />
    <rect x={950} y={110} width={20} height={80} fill={INK} /><path d="M780 330 Q960 150 1140 330" fill="none" />
  </g>
);
export const S032: React.FC<ShotProps> = ({ t }) => (
  <g><Bg c1="#8EC5F0" c2="#DDEFFA" id="bgc" /><Capitol />
    <g transform="translate(0 40)"><Hero look={LOOKS.jensen} shadow={0.3} pose={P({ x: 960, y: 880, scale: 1.0, expr: 'worried', yaw: 0 })} />
      <g stroke={INK} strokeWidth={7}><rect x={560} y={900} width={800} height={120} fill="#7A4B32" /><rect x={560} y={890} width={800} height={26} fill="#9A6A44" /></g></g>
  </g>
);
const Hear: React.FC<{ t: number; cam: string; tag?: string; exp?: 'worried' | 'oops' | 'neutral' }> = ({ t, cam, exp = 'worried' }) => (
  <g><Bg c1="#8EC5F0" c2="#DDEFFA" id="bgc" /><g transform={cam}><Capitol />
    <Hero look={LOOKS.jensen} shadow={0.3} pose={P({ x: 960, y: 920, scale: 1.0, expr: exp, yaw: 0, armR: { a: 40 + Math.sin(t / 5) * 6, b: 50 } })} />
    <g stroke={INK} strokeWidth={7}><rect x={560} y={920} width={800} height={120} fill="#7A4B32" /><rect x={560} y={910} width={800} height={26} fill="#9A6A44" /></g></g></g>
);
export const S033: React.FC<ShotProps> = ({ t }) => <Hear t={t} cam={camT(960, 760, kf(t, [[0, 1.2], [30, 1.9]]))} />;
export const S034: React.FC<ShotProps> = ({ t }) => <Hear t={t} cam={camT(960, 700, 2.4)} exp="oops" />;
export const S035: React.FC<ShotProps> = ({ t }) => <Hear t={t} cam={camT(960, 540, kf(t, [[0, 1.0], [49, 1.1]]))} />;

export const S036: React.FC<ShotProps> = ({ t }) => (
  <g><Bg c1="#EDEFFA" c2="#CBD1EE" id="bgm" />
    <g stroke={INK} strokeWidth={7}><rect x={1250} y={160} width={700} height={700} fill="#E8A29A" /><path d="M1330 340 L1500 280 L1690 320 L1810 440 L1760 600 L1590 700 L1420 640 L1340 500Z" fill="#C8271F" /></g>
    <line x1={1250} y1={140} x2={1250} y2={880} stroke="#E8453C" strokeWidth={10} strokeDasharray="30 18" />
    <rect x={60} y={720} width={1180} height={50} fill="#4A4F5B" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 6 }).map((_, i) => { const x = ((i * 240 + t * 9) % 1440) - 160; return <g key={i} transform={`translate(${x} 640)`} stroke={INK} strokeWidth={6}><rect width={140} height={100} fill="#C79A5C" /><rect x={30} y={28} width={80} height={44} fill="#2E3340" /><rect x={46} y={40} width={48} height={20} fill="#76B900" /></g>; })}
  </g>
);
const Title: React.FC<{ z: number }> = ({ z }) => (
  <g><Bg c1="#FFF3CF" c2="#F6D98A" id="bgt" /><g transform={camT(960, 540, z)}>
    <text x={960} y={430} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={104} fill={INK}>THE ENTIRE STORY OF</text>
    <text x={960} y={560} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={118} fill="#C8271F">JENSEN HUANG&apos;S</text>
    <text x={960} y={690} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={118} fill={INK}>SPY TRAP</text></g></g>
);
export const S037: React.FC<ShotProps> = ({ t }) => <Title z={kf(t, [[0, 0.9], [20, 1]])} />;
export const S038: React.FC<ShotProps> = ({ t }) => <Title z={kf(t, [[0, 1.0], [38, 1.12]])} />;
