import { ICE_STATE } from '../world/sectors/sectorState.js';

export function setupShot4ExpeditionLedger(state) {
  state.screen = 'debrief';
  state.shotMode = 4;
  state.sectorId = 18;
  state.fuel = 14;
  state.clockHours = 14.0;
  state.buoysLeft = 3;
  state.buoysAnchored = 3;
  state.cores = 6;
  state.metersMelted = 1920;
  state.eclipseReached = true;
  state.endReason = 'ECLIPSE TOTAL FREEZE AT T+14.0H';

  for (const idx of [0, 3, 4, 8, 9]) {
    state.world.wrecks[idx].salvaged = true;
  }
  state.world.sectors[11].state = ICE_STATE.REFROZEN;
  state.freezeEvents = [
    { sectorId: 12, freezeHour: 9, warnLead: 2, lastSafeSector: 11 },
  ];
}
