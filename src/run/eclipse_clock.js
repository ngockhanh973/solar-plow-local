export const ECLIPSE = 840;
export const remaining = state => Math.max(0, ECLIPSE - state.minutes);
export const clock = time => [Math.floor(Math.ceil(time) / 60), Math.ceil(time) % 60]
  .map(part => String(part).padStart(2, '0')).join(':');
