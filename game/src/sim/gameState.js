import {
  ECLIPSE_HOURS,
  START_BUOYS,
  START_FUEL,
  START_HEAT,
} from '../config/constants.js';
import { createEventBus } from '../core/events.js';
import { buildRingWorld } from '../world/worldBuilder.js';
import { createModuleRack } from '../modules/moduleRack.js';
import { applyFissureShifts } from '../world/sectors/fissureCycle.js';
import { createLogEntry } from './fieldLog.js';

export function createGameState(seed = 41) {
  const world = buildRingWorld(seed);
  applyFissureShifts(world.sectors, 0, 0);

  const state = {
    seed,
    screen: 'menu', // 'menu' | 'playing' | 'routes' | 'debrief'
    shotMode: null,
    fuel: START_FUEL,
    maxFuel: START_FUEL,
    clockHours: 0.0,
    eclipseHours: ECLIPSE_HOURS,
    prowHeat: START_HEAT,
    buoysLeft: START_BUOYS,
    buoysAnchored: 0,
    cores: 0,
    metersMelted: 0,
    movesCount: 0,
    sectorId: 1,
    prevSectorId: 1,
    heading: 0,
    overdrive: false,
    overdriveCharges: 0,
    routeCursor: 0,
    routeOptionCursor: [0, 0],
    routesCommitted: [],
    rack: createModuleRack(['m01', 'm02']),
    world,
    wakeHistory: [{ sectorId: 1, meltedAt: 0, refreezeAt: 3.0, prevSectorId: 1 }],
    freezeEvents: [],
    activeWarnings: [],
    dockToast: null,
    dockToastTimer: 0,
    firstMoveDone: false,
    eclipseReached: false,
    endReason: null,
    particles: [],
    fieldLog: [
      createLogEntry(0.0, 'LAUNCH READY — VAULT-09 AT SEC 18', 'info'),
      createLogEntry(0.0, 'AURELIA ARRAY-02 DETECTED IN SEC 06', 'wreck'),
      createLogEntry(0.0, 'HESPERIA PROBE SHELF SIGNAL AT SEC 22', 'wreck'),
    ],
    camera: { x: 0, y: 0, zoom: 1 },
    tugVisual: { x: 0, y: 0, angle: 0, pulse: 0 },
    events: createEventBus(),
  };
  return state;
}
