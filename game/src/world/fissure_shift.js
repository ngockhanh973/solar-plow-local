export const SHIFT_MINUTES = 120;
export const fissurePhase = minutes => Math.floor(minutes / SHIFT_MINUTES);
export const hasFissure = (id, minutes, seed) => (id * 7 + fissurePhase(minutes) * 3 + seed) % 11 < 3;
