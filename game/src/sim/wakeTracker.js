import { REFREEZE_HOURS } from '../config/constants.js';
import { round1 } from '../core/math.js';
import { computeRackModifiers } from '../modules/moduleStats.js';
import { evaluateRefreezes } from '../world/sectors/refreezeEngine.js';
import { pushFieldLog } from './fieldLog.js';

export function recordWakeMelt(state, sector, meters) {
  const mods = computeRackModifiers(state.rack);
  const refreezeWindow = REFREEZE_HOURS + mods.refreezeBonus;
  sector.meltedAt = state.clockHours;
  sector.refreezeAt = sector.buoyed ? null : round1(state.clockHours + refreezeWindow);
  state.metersMelted += meters;
  state.wakeHistory.push({
    sectorId: sector.id,
    meltedAt: state.clockHours,
    refreezeAt: sector.refreezeAt,
    prevSectorId: state.prevSectorId,
  });
}

export function stepWakeTimers(state) {
  const { newlyFrozen, warnings } = evaluateRefreezes(
    state.world.sectors,
    state.clockHours,
    state.sectorId,
  );
  state.activeWarnings = warnings;
  for (const ev of newlyFrozen) {
    const rec = state.wakeHistory.findLast((w) => w.sectorId === ev.sectorId);
    const safeSector = rec && rec.prevSectorId !== ev.sectorId
      ? rec.prevSectorId
      : Math.max(1, ev.sectorId - 1);
    const freezeRec = {
      sectorId: ev.sectorId,
      freezeHour: Math.max(1, Math.round(ev.frozeAt)),
      warnLead: 2,
      lastSafeSector: safeSector,
    };
    state.freezeEvents.push(freezeRec);
    pushFieldLog(state, `WAKE FROZE AT SEC ${String(ev.sectorId).padStart(2, '0')} (NO BUOY)`, 'warn');
  }
}
