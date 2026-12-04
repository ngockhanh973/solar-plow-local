import { ICE_STATE } from '../world/sectors/sectorState.js';
import { createLogEntry } from '../sim/fieldLog.js';
import { updateCamera } from '../art/camera.js';

export function setupShot3LastLight(state) {
  state.screen = 'playing';
  state.shotMode = 3;
  state.sectorId = 18;
  state.prevSectorId = 14;
  state.fuel = 34;
  state.clockHours = 12.6;
  state.prowHeat = 76;
  state.buoysLeft = 3;
  state.buoysAnchored = 3;
  state.cores = 5;
  state.metersMelted = 1840;
  state.overdrive = true;
  state.firstMoveDone = true;

  for (const id of [1, 5, 9, 11, 14, 18]) {
    const s = state.world.sectors[id - 1];
    const buoyed = id === 5 || id === 9 || id === 14;
    s.buoyed = buoyed;
    s.state = buoyed ? ICE_STATE.BUOYED : ICE_STATE.MELTED;
    s.meltedAt = 11.4;
    s.refreezeAt = buoyed ? null : 14.4;
  }
  // Real freeze event at Sector 12 for live diagnostic display
  state.world.sectors[11].state = ICE_STATE.REFROZEN;
  state.freezeEvents = [
    { sectorId: 12, freezeHour: 9, warnLead: 2, lastSafeSector: 11 },
  ];
  state.world.wrecks[0].salvaged = true;
  state.world.wrecks[3].salvaged = true;
  state.world.wrecks[8].salvaged = true;

  state.fieldLog = [
    createLogEntry(12.2, 'OVERDRIVE +200% — VAULT-09 SECURED', 'overdrive'),
    createLogEntry(11.6, 'ECLIPSE SHADOW CROSSING OUTER BAND', 'warn'),
    createLogEntry(9.0, 'WAKE FROZE AT SECTOR 12 (NO BUOY)', 'warn'),
    createLogEntry(7.0, 'FORECAST WARNED 2H AHEAD — SEC 12', 'warn'),
    createLogEntry(6.4, 'ANCHORED BUOY AT SEC 14 SHORTCUT', 'buoy'),
  ];

  const sec = state.world.sectors[17];
  state.tugVisual.x = sec.wx + sec.w * 0.5;
  state.tugVisual.y = sec.wy + sec.h * 0.5;
  updateCamera(state, 1, true);
}
