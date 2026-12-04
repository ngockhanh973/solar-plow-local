import { setupShot1PlasmaWake } from './shot1PlasmaWake.js';
import { setupShot2RouteWindow } from './shot2RouteWindow.js';
import { setupShot3LastLight } from './shot3LastLight.js';
import { setupShot4ExpeditionLedger } from './shot4ExpeditionLedger.js';

export function parseBootQuery() {
  const params = new URLSearchParams(window.location.search);
  const shotRaw = params.get('shot');
  const seedRaw = params.get('seed');
  return {
    shot: shotRaw ? parseInt(shotRaw, 10) : null,
    seed: seedRaw ? parseInt(seedRaw, 10) || 41 : 41,
  };
}

export function applyShotPreset(state, shotNum) {
  if (shotNum === 1) setupShot1PlasmaWake(state);
  else if (shotNum === 2) setupShot2RouteWindow(state);
  else if (shotNum === 3) setupShot3LastLight(state);
  else if (shotNum === 4) setupShot4ExpeditionLedger(state);
}
