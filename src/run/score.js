import { CORE_POINTS } from './core_tow.js';
export const score = state => state.discovered.length * 75 + state.anchors.size * 90 + state.delivered.length * CORE_POINTS;
export function rank(state) {
  const points = score(state);
  if (points >= 1500) return 'S';
  if (points >= 1200) return 'A';
  if (points >= 850) return 'B';
  if (points >= 500) return 'C';
  return 'D';
}
