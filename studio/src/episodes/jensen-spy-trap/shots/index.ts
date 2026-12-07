import { ShotMap } from '../../../engine';
import { S001 } from './S001';
import { S002, S003, S004, S005, S006, S007, S008, S009 } from './P01';
import { S010, S011, S012, S013, S014, S015, S016, S017, S018 } from './P02';
import * as P4 from './P04';
import { buildAuto } from './auto';
import { SCENES } from './scenes_index';

// Finished shots. S001 has its own file; P01.tsx = S002-S009; P02.tsx = S010-S018; P04.tsx = S019-S038 (all exports named S###).
const more: ShotMap = {};
for (const [k, v] of Object.entries(P4)) if (/^S\d{3}$/.test(k)) more[k] = v as ShotMap[string];
const HAND = new Set(Array.from({ length: 38 }, (_, i) => `S${String(i + 1).padStart(3, '0')}`));
export const DRAWN: ShotMap = { ...buildAuto(SCENES, HAND), S001, S002, S003, S004, S005, S006, S007, S008, S009, S010, S011, S012, S013, S014, S015, S016, S017, S018, ...more };
