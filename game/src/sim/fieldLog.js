import { formatHours } from '../core/format.js';

export function createLogEntry(hour, text, kind = 'info') {
  return {
    hour,
    stamp: `T+${formatHours(hour)}`,
    text,
    kind,
  };
}

export function pushFieldLog(state, text, kind = 'info') {
  state.fieldLog.unshift(createLogEntry(state.clockHours, text, kind));
  if (state.fieldLog.length > 7) state.fieldLog.length = 7;
}
