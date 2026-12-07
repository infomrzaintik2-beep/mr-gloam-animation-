import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Hero, basePose, Pose, LOOKS, CastName, KitDefs, SetDefs, FONT } from '../engine';

// Cast sheet for episode jensen-spy-trap: Jensen (front, three-quarter, wave) and the generic bar guests.
//   npx remotion still src/index.ts JensenCast out/jensen_cast.png
const P = (o: Partial<Pose>): Pose => ({ ...basePose, ...o });
const Label: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT.ui} fontSize={26} fill="#1B2547" letterSpacing={2}>{text}</text>
);

export const JensenCast: React.FC = () => {
  const guests: CastName[] = ['guestA', 'guestB', 'guestC', 'guestD', 'guestE'];
  const poses: { name: string; p: Partial<Pose> }[] = [
    { name: 'front', p: { expr: 'neutral' } },
    { name: 'three-quarter', p: { yaw: 0.4, look: 0.6, expr: 'happy' } },
    { name: 'wave', p: { armR: { a: 150, b: 20 }, expr: 'happy' } },
    { name: 'sit-down lean', p: { tilt: -6, headTilt: 6, expr: 'smug', yaw: -0.3 } },
    { name: 'shot glass', p: { armR: { a: 100, b: 60 }, handR: 'open', expr: 'happy', yaw: 0.2 } },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: '#E9F1FA' }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <KitDefs /><SetDefs />
        {poses.map((q, i) => (
          <g key={q.name}>
            <Hero look={LOOKS.jensen} pose={P({ x: 210 + i * 375, y: 330, scale: 0.9, ...q.p })} shadow={0.4} />
            <Label x={210 + i * 375} y={590} text={`JENSEN: ${q.name.toUpperCase()}`} />
          </g>
        ))}
        {guests.map((g, i) => (
          <g key={g}>
            <Hero look={LOOKS[g]} pose={P({ x: 210 + i * 375, y: 800, scale: 0.78, yaw: i % 2 ? -0.35 : 0.3, expr: 'neutral' })} shadow={0.4} />
            <Label x={210 + i * 375} y={1030} text={g.replace('guest', 'GUEST ')} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
