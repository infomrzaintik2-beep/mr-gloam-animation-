import { SceneDef } from './auto';
import { SCENES_A } from './scenes_a';
import { SCENES_B } from './scenes_b';
import { SCENES_C } from './scenes_c';
import { SCENES_D } from './scenes_d';

export const SCENES: Record<string, SceneDef> = { ...SCENES_A, ...SCENES_B, ...SCENES_C, ...SCENES_D };
