import React from 'react';
import { FONT, ShotProps } from '../../engine';
import timeline from './timeline.json';

// Stand-in for a shot that is still "todo": a plain card with the shot id, the narration line and the visual note,
// so the whole episode plays end to end with the voice. Replaced one by one by real shots in ./shots.
const INK = '#1B2547';
export const placeholder = (id: string): React.FC<ShotProps> => {
  const info = timeline.shots.find((s) => s.id === id)!;
  return () => (
    <g>
      <rect width={1920} height={1080} fill="#E9F1FA" />
      <text x={90} y={150} fontFamily={FONT.ui} fontSize={64} fill={INK} letterSpacing={3}>{id} (todo)</text>
      <text x={90} y={300} fontFamily={FONT.ui} fontSize={54} fill={INK}>{`"${info.line}"`}</text>
      <foreignObject x={90} y={380} width={1740} height={600}>
        <div style={{ fontFamily: 'sans-serif', fontSize: 34, color: INK, lineHeight: 1.35 }}>{info.note}</div>
      </foreignObject>
    </g>
  );
};
