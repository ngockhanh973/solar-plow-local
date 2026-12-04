export function record(state, type, text, minutes = state.minutes) {
  state.events.push({ type, text, minutes });
}
