import { SHIFT_MINUTES } from './fissure_shift.js';
export const nextShift = minutes => SHIFT_MINUTES - (minutes % SHIFT_MINUTES);
