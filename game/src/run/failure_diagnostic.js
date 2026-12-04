export const missedAnchorHour = warning=>Math.ceil(warning.expires/60);
export function wakeDiagnostic(warning) {
  return 'WAKE FROZE AT SECTOR '+warning.sector+' — BUOY NOT ANCHORED BY HOUR '+missedAnchorHour(warning);
}
