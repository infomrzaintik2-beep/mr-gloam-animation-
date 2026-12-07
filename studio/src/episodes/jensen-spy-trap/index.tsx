import { defineEpisode, Timeline, ShotMap } from '../../engine';
import timeline from './timeline.json';
import { placeholder } from './Placeholder';
import { DRAWN } from './shots';

// Every shot id in the timeline gets a placeholder card; DRAWN (./shots/index.ts) overrides the finished ones.
const shots: ShotMap = {};
for (const s of timeline.shots) shots[s.id] = DRAWN[s.id] ?? placeholder(s.id);

export const jensenSpyTrap = defineEpisode('JensenSpyTrap', { timeline: timeline as Timeline, shots, grain: false, vignette: false, bg: '#E9F1FA' });
