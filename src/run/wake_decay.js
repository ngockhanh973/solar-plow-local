export const WAKE_MINUTES = 180;
export const wakeLife = () => WAKE_MINUTES;
export const isOpen = (state, id) => state.anchors.has(id) || (state.wake.get(id) ?? 0) > state.minutes;

export function expireWake(state) {
  for (const [sector, expires] of state.wake) {
    if (expires <= state.minutes) state.wake.delete(sector);
  }
}
