import { SPOKES } from './bands.js';

export function neighbor(id, direction) {
  const band = Math.floor((id - 1) / SPOKES);
  const spoke = (id - 1) % SPOKES;
  switch (direction) {
    case 'left': return band * SPOKES + (spoke + SPOKES - 1) % SPOKES + 1;
    case 'right': return band * SPOKES + (spoke + 1) % SPOKES + 1;
    case 'up': return band < 2 ? id + SPOKES : null;
    case 'down': return band > 0 ? id - SPOKES : null;
    default: return null;
  }
}
