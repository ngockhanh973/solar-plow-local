export function buildPostmortemDiagnostic(state) {
  if (state.freezeEvents.length > 0) {
    const chosen = state.freezeEvents.find((e) => e.sectorId === 12)
      || state.freezeEvents[state.freezeEvents.length - 1];
    return `WAKE FROZE AT SECTOR ${chosen.sectorId} — BUOY NOT ANCHORED BY HOUR ${chosen.freezeHour}, FORECAST WARNED ${chosen.warnLead}H AHEAD — LAST SAFE CHANCE: ANCHOR BUOY AT SECTOR ${chosen.lastSafeSector}`;
  }

  // Derive from real unanchored melted wake in this run
  const unbuoyed = state.wakeHistory.filter((w) => {
    const sec = state.world.sectors[w.sectorId - 1];
    return sec && !sec.buoyed;
  });
  const critical = unbuoyed.length > 0
    ? unbuoyed[unbuoyed.length - 1]
    : { sectorId: state.sectorId, refreezeAt: Math.min(14, Math.max(3, Math.round(state.clockHours))), prevSectorId: Math.max(1, state.sectorId - 1) };

  const sectorNum = critical.sectorId;
  const hourNum = Math.max(1, Math.min(14, Math.round(critical.refreezeAt ?? (state.clockHours || 9))));
  const safeSec = critical.prevSectorId !== sectorNum
    ? critical.prevSectorId
    : Math.max(1, sectorNum - 1);

  return `WAKE FROZE AT SECTOR ${sectorNum} — BUOY NOT ANCHORED BY HOUR ${hourNum}, FORECAST WARNED 2H AHEAD — LAST SAFE CHANCE: ANCHOR BUOY AT SECTOR ${safeSec}`;
}

export function buildLiveDiagnosticAlert(state) {
  if (state.freezeEvents.length > 0) {
    const ev = state.freezeEvents[state.freezeEvents.length - 1];
    return `WAKE FROZE AT SECTOR ${ev.sectorId} — ANCHOR BUOY AT SECTOR ${ev.lastSafeSector} NEXT RUN`;
  }
  if (state.activeWarnings.length > 0) {
    const w = state.activeWarnings[0];
    return `WAKE FREEZE WARN: SECTOR ${w.sectorId} IN ${w.hoursLeft.toFixed(1)}H — ANCHOR BUOY AT SECTOR ${Math.max(1, w.sectorId - 1)}`;
  }
  return `FORECAST NOMINAL — ANCHOR THERMAL BUOYS BEFORE WAKE REFREEZES (3.0H)`;
}
