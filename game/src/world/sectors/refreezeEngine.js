import { FORECAST_LEAD_HOURS } from '../../config/constants.js';
import { ICE_STATE } from './sectorState.js';

export function evaluateRefreezes(sectors, clockHours, playerSectorId) {
  const newlyFrozen = [];
  const warnings = [];

  for (const s of sectors) {
    if (s.state !== ICE_STATE.MELTED || s.buoyed || s.refreezeAt === null) continue;
    if (s.id === playerSectorId) continue;
    const remain = s.refreezeAt - clockHours;
    if (remain <= 0.001) {
      s.state = ICE_STATE.REFROZEN;
      newlyFrozen.push({ sectorId: s.id, frozeAt: s.refreezeAt });
    } else if (remain <= FORECAST_LEAD_HOURS) {
      warnings.push({ sectorId: s.id, hoursLeft: remain, freezeHour: s.refreezeAt });
    }
  }
  return { newlyFrozen, warnings };
}
