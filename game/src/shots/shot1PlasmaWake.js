import { ICE_STATE } from '../world/sectors/sectorState.js';
import { createLogEntry } from '../sim/fieldLog.js';
import { updateCamera } from '../art/camera.js';

export function setupShot1PlasmaWake(state) {
  state.screen = 'playing';
  state.shotMode = 1;
  state.sectorId = 5;
  state.prevSectorId = 1;
  state.fuel = 112;
  state.clockHours = 0.7;
  state.prowHeat = 94;
  state.buoysLeft = 6;
  state.buoysAnchored = 0;
  state.cores = 1;
  state.metersMelted = 460;
  state.firstMoveDone = false; // Show clear first-move guidance alongside live wake

  // Carve glowing plasma wake behind the hero tug
  for (const id of [1, 2, 5]) {
    const s = state.world.sectors[id - 1];
    s.state = ICE_STATE.MELTED;
    s.meltedAt = id === 5 ? 0.7 : 0.2;
    s.refreezeAt = s.meltedAt + 3.0;
    s.visited = true;
  }
  state.world.sectors[8].state = ICE_STATE.FISSURE;
  state.world.sectors[5].state = ICE_STATE.THICK;

  state.fieldLog = [
    createLogEntry(0.7, 'PLOWING SEC 05 — WAKE ACTIVE 3.0H', 'info'),
    createLogEntry(0.5, 'AURELIA ARRAY-02 FROZEN AT SEC 06', 'wreck'),
    createLogEntry(0.3, 'VAULT-09 TARGET LOCKED — SEC 18', 'wreck'),
    createLogEntry(0.1, 'HESPERIA PROBE SHELF — SEC 22', 'wreck'),
    createLogEntry(0.0, 'SABLE RELAY-4 BEACON AT SEC 03', 'info'),
  ];

  const sec = state.world.sectors[4];
  state.tugVisual.x = sec.wx + sec.w * 0.5;
  state.tugVisual.y = sec.wy + sec.h * 0.5;
  updateCamera(state, 1, true);
}
