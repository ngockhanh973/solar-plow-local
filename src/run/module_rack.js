export const RACK_SIZE = 6;
export const installed = (state, id) => state.rack.includes(id);

export function unlock(state, id) {
  if (state.unlocked.includes(id)) return;
  state.unlocked.push(id);
  if (state.rack.length < RACK_SIZE) state.rack.push(id);
}

export function toggleModule(state, id) {
  if (!state.unlocked.includes(id)) return;
  if (installed(state, id)) state.rack = state.rack.filter(module => module !== id);
  else if (state.rack.length < RACK_SIZE) state.rack.push(id);
}
