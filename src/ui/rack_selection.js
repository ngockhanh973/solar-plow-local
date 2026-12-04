export function cycleModule(state) {
  if (!state.unlocked.length) return;
  const index = state.unlocked.indexOf(state.selectedModule);
  state.selectedModule = state.unlocked[(index + 1) % state.unlocked.length];
}
