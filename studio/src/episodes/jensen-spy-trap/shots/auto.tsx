import React from 'react';
import { ShotProps, ShotMap, kf, rnd } from '../../../engine';
import timeline from '../timeline.json';
import { Cap, INK } from './lib';

// Data-driven shots. A SCENE = a world (1920x1080, no caption) + an optional caption. A shot whose note says
// "same scene, new angle: <cam>" re-uses the previous scene with another camera; every other shot looks up its own
// scene by id. Already hand-drawn shots (P01-P04 files) are not touched. Add scenes in scenes_*.tsx.
export type SceneDef = { World: React.FC<{ t: number }>; cap?: string; sub?: string; capY?: number };
export type Cam = 'wide' | 'medium' | 'close-up' | 'insert/detail' | 'low angle' | 'over-shoulder' | 'push-in' | 'reaction';

const camFor = (cam: Cam, t: number, len: number): string => {
  const c = (cx: number, cy: number, s: number, rot = 0) => `translate(960 540) rotate(${rot}) scale(${s}) translate(${-cx} ${-cy})`;
  const k = (a: number, b: number) => kf(t, [[0, a], [Math.max(len, 2), b]]);
  switch (cam) {
    case 'wide': return c(960, 540, k(1.0, 1.05));
    case 'medium': return c(960, 520, k(1.25, 1.32));
    case 'close-up': return c(960, 470, k(1.8, 1.95));
    case 'insert/detail': return c(1180, 600, k(2.3, 2.45));
    case 'low angle': return c(960, 680, k(1.3, 1.38), -3);
    case 'over-shoulder': return c(1050, 540, k(1.45, 1.55));
    case 'push-in': return c(960, 540, k(1.0, 1.6));
    case 'reaction': return c(960, 500, k(1.6, 1.62)) + ` translate(${Math.sin(t * 2.3) * 3} 0)`;
  }
};

export const buildAuto = (scenes: Record<string, SceneDef>, skip: Set<string>): ShotMap => {
  const out: ShotMap = {};
  let last: SceneDef | undefined;
  for (const s of timeline.shots) {
    const same = /^same scene, new angle: (.+?) of the same beat/.exec(s.note);
    let def: SceneDef | undefined, cam: Cam | undefined;
    if (same) { def = last; cam = same[1] as Cam; } else { def = scenes[s.id]; if (def) last = def; }
    if (!def || skip.has(s.id)) continue;
    const D = def, C = cam, len = s.len;
    out[s.id] = ({ t }: ShotProps) => (
      <g>
        <g transform={C ? camFor(C, t, len) : undefined}><D.World t={t} /></g>
        {C === 'over-shoulder' ? <g opacity={0.9} fill="#0F1118"><circle cx={160} cy={620} r={150} /><path d="M-80 1100 L-40 760 Q160 700 360 770 L420 1100Z" /></g> : null}
        {D.cap ? <Cap text={D.cap} sub={D.sub} y={D.capY} /> : null}
      </g>
    );
  }
  return out;
};
export { INK, rnd };
