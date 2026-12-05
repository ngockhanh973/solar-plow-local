import test from 'node:test';
import assert from 'node:assert/strict';
import { createGameState } from '../game/src/sim/gameState.js';
import { computeMoveCost, executeSteerMove } from '../game/src/sim/moveAction.js';
import { anchorThermalBuoy } from '../game/src/sim/buoyAction.js';
import { toggleOverdrive } from '../game/src/sim/overdriveAction.js';
import { waitExpeditionStep } from '../game/src/sim/waitAction.js';
import { executeDockSalvage } from '../game/src/sim/dockAction.js';
import { commitSelectedRoute } from '../game/src/sim/routeAction.js';
import { buildPostmortemDiagnostic } from '../game/src/sim/diagnosticEngine.js';
import { buildExpeditionLedger } from '../game/src/sim/ledgerEngine.js';
import { handleMenuKey } from '../game/src/input/menuInput.js';
import { handlePlayKey } from '../game/src/input/playInput.js';
import { handleRouteKey } from '../game/src/input/routeInput.js';
import { ICE_STATE } from '../game/src/world/sectors/sectorState.js';
import { hoursUntilFissureShift } from '../game/src/world/sectors/fissureCycle.js';

const DIAGNOSTIC_RE = /^WAKE FROZE AT SECTOR \d+ — BUOY NOT ANCHORED BY HOUR \d+, FORECAST WARNED 2H AHEAD — LAST SAFE CHANCE: ANCHOR BUOY AT SECTOR \d+$/;

test('movement cost honors thick ice, fissure, warm wake, and Overdrive +200%', () => {
  const s = createGameState(41);
  s.rack.slots = ['m01', null, null, null, null, null]; // pure base plow, no modifiers
  const sec = s.world.sectors[4];

  sec.state = ICE_STATE.THICK;
  assert.deepEqual(computeMoveCost(s, sec), { fuel: 6, hours: 0.5, meters: 320, kind: 'thick' });

  s.overdrive = true;
  const odCost = computeMoveCost(s, sec);
  assert.equal(odCost.hours, 0.25);
  assert.equal(odCost.meters, 480);
  s.overdrive = false;

  sec.state = ICE_STATE.FISSURE;
  assert.deepEqual(computeMoveCost(s, sec), { fuel: 2, hours: 0.2, meters: 140, kind: 'fissure' });

  sec.state = ICE_STATE.BUOYED;
  assert.deepEqual(computeMoveCost(s, sec), { fuel: 1, hours: 0.1, meters: 60, kind: 'warm' });
});

test('buoy keeps wake permanently thawed while unbuoyed wake refreezes after 3.0h', () => {
  const s = createGameState(41);
  s.screen = 'playing';

  // Move to Sector 5 and anchor buoy
  assert.equal(executeSteerMove(s, 1, 0), true);
  assert.equal(s.sectorId, 5);
  assert.equal(anchorThermalBuoy(s), true);
  assert.equal(s.buoysLeft, 5);
  assert.equal(s.world.sectors[4].buoyed, true);

  // Move to Sector 6 without anchoring buoy
  assert.equal(executeSteerMove(s, 0, 1), true);
  assert.equal(s.sectorId, 6);
  // Move to Sector 10 so Sector 6 is behind the tug and eligible to refreeze
  assert.equal(executeSteerMove(s, 1, 0), true);

  // Advance > 3.0h via Wait (7 steps = 3.5h)
  for (let i = 0; i < 7; i++) waitExpeditionStep(s);

  assert.equal(s.world.sectors[4].state, ICE_STATE.BUOYED);
  assert.equal(s.world.sectors[5].state, ICE_STATE.REFROZEN);
  assert.ok(s.freezeEvents.some((e) => e.sectorId === 6));
  assert.match(buildPostmortemDiagnostic(s), DIAGNOSTIC_RE);
});

test('full expedition loop via keyboard handlers reaches Eclipse Debrief cleanly', () => {
  const s = createGameState(41);
  assert.equal(s.screen, 'menu');

  assert.equal(handleMenuKey(s, 'Enter'), true);
  assert.equal(s.screen, 'playing');

  // Steer right then down to Sec 06 (Aurelia Array-02), dock, anchor buoy
  assert.equal(handlePlayKey(s, 'ArrowRight'), true);
  assert.equal(handlePlayKey(s, 'ArrowDown'), true);
  assert.equal(handlePlayKey(s, 'e'), true);
  assert.ok(s.cores >= 1);
  assert.equal(handlePlayKey(s, 'b'), true);
  assert.equal(s.buoysAnchored, 1);

  // Open routes ('t'), toggle choice, commit ('Enter')
  assert.equal(handlePlayKey(s, 't'), true);
  assert.equal(s.screen, 'routes');
  assert.equal(handleRouteKey(s, '1'), true);
  assert.equal(commitSelectedRoute(s), true);
  assert.equal(s.screen, 'playing');
  assert.equal(s.sectorId, 18);

  // Dock Vault-09 & engage Overdrive
  assert.equal(executeDockSalvage(s), true);
  assert.equal(toggleOverdrive(s), true);
  assert.equal(s.overdrive, true);

  // Wait until Eclipse T+14.0h triggers Debrief
  for (let i = 0; i < 30 && s.screen !== 'debrief'; i++) {
    handlePlayKey(s, 'h');
  }
  assert.equal(s.screen, 'debrief');
  assert.equal(s.clockHours, 14.0);

  const ledger = buildExpeditionLedger(s);
  assert.ok(ledger.wrecksSalvaged >= 2);
  assert.ok(ledger.metersMelted > 0);
  assert.ok(['S', 'A', 'B', 'C', 'D'].includes(ledger.rank));
  assert.match(ledger.diagnostic, DIAGNOSTIC_RE);
});

test('fissure shift countdown and wake refreezeAt stay free of float drift and keep wakeHistory synced', () => {
  assert.equal(hoursUntilFissureShift(0.0), 2.0);
  assert.equal(hoursUntilFissureShift(0.7), 1.3);
  assert.equal(hoursUntilFissureShift(1.8), 0.2);
  assert.equal(hoursUntilFissureShift(2.0), 2.0);

  const s = createGameState(41);
  s.screen = 'playing';
  s.clockHours = 0.7;
  assert.equal(executeSteerMove(s, 1, 0), true);
  const sec = s.world.sectors[4];
  assert.equal(sec.refreezeAt, Math.round(sec.refreezeAt * 10) / 10);
  assert.equal(s.wakeHistory[s.wakeHistory.length - 1].sectorId, 5);
});
