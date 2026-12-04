export function formatHours(hours) {
  return `${Math.max(0, hours).toFixed(1)}h`;
}

export function formatClockLeft(hoursLeft) {
  const clamped = Math.max(0, hoursLeft);
  const whole = Math.floor(clamped + 1e-6);
  const mins = Math.round((clamped - whole) * 60);
  const adjH = mins === 60 ? whole + 1 : whole;
  const adjM = mins === 60 ? 0 : mins;
  return `${String(adjH).padStart(2, '0')}:${String(adjM).padStart(2, '0')}`;
}

export function formatMeters(meters) {
  return `${Math.round(meters).toLocaleString('en-US')} M`;
}

export function formatSectorId(id) {
  return `SEC ${String(id).padStart(2, '0')}`;
}

export function formatScore(score) {
  return Math.round(score).toLocaleString('en-US');
}
