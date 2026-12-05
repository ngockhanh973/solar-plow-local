import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../game/src/config/constants.js';
import { RING_BANDS, bandForSector } from '../game/src/world/bands/bandIndex.js';
import { WRECK_LIST } from '../game/src/wrecks/wreckRegistry.js';
import { MODULE_CATALOG } from '../game/src/modules/moduleRegistry.js';
import { createModuleRack } from '../game/src/modules/moduleRack.js';
import { ROUTE_DILEMMAS } from '../game/src/world/routes/routeCatalog.js';
import { buildRingWorld } from '../game/src/world/worldBuilder.js';

test('stage dimensions and core numeric spec constants match exact spec', () => {
  assert.equal(C.STAGE_W, 1280);
  assert.equal(C.STAGE_H, 480);
  assert.equal(C.TOTAL_SECTORS, 36);
  assert.equal(C.BAND_COUNT, 3);
  assert.equal(C.SECTORS_PER_BAND, 12);
  assert.equal(C.TOTAL_WRECKS, 18);
  assert.equal(C.TOTAL_MODULES, 12);
  assert.equal(C.RACK_SLOTS, 6);
  assert.equal(C.START_BUOYS, 6);
  assert.equal(C.START_FUEL, 120);
  assert.equal(C.ECLIPSE_HOURS, 14.0);
  assert.equal(C.THICK_FUEL, 6);
  assert.equal(C.THICK_HOURS, 0.5);
  assert.equal(C.FISSURE_FUEL, 2);
  assert.equal(C.FISSURE_HOURS, 0.2);
  assert.equal(C.WARM_WAKE_FUEL, 1);
  assert.equal(C.WARM_WAKE_HOURS, 0.1);
  assert.equal(C.REFREEZE_HOURS, 3.0);
  assert.equal(C.FISSURE_SHIFT_HOURS, 2.0);
  assert.equal(C.FORECAST_LEAD_HOURS, 2.0);
  assert.equal(C.OVERDRIVE_PCT, 200);
});

test('36 Ring Sectors partition cleanly into 3 named bands of 12', () => {
  assert.deepEqual(
    RING_BANDS.map((b) => b.name),
    ['Inner Amber Dust', 'Mid Cobalt Ice', 'Outer Diamond Frost'],
  );
  const world = buildRingWorld(41);
  assert.equal(world.sectors.length, 36);
  for (let id = 1; id <= 36; id++) {
    const expected = id <= 12 ? 'amber' : id <= 24 ? 'cobalt' : 'diamond';
    assert.equal(bandForSector(id).id, expected);
    assert.equal(world.sectors[id - 1].bandId, expected);
  }
});

test('18 Derelict Wrecks & Cryo-Vaults include key named landmarks', () => {
  assert.equal(WRECK_LIST.length, 18);
  const byName = new Map(WRECK_LIST.map((w) => [w.name, w]));
  assert.equal(byName.get('Aurelia Array-02')?.sectorId, 6);
  assert.equal(byName.get('Aurelia Array-02')?.kind, 'solar-satellite');
  assert.equal(byName.get('Vault-09')?.sectorId, 18);
  assert.equal(byName.get('Hesperia Probe Shelf')?.sectorId, 22);
});

test('12 Hull/Thermal Modules and 6-Slot Module Rack', () => {
  assert.equal(MODULE_CATALOG.length, 12);
  const rack = createModuleRack();
  assert.equal(rack.slots.length, 6);
});

test('Direct route comparisons match exact fuel, hour, and prow-heat spec', () => {
  assert.equal(ROUTE_DILEMMAS.length, 2);
  const [vault, hesperia] = ROUTE_DILEMMAS;

  assert.equal(vault.targetName, 'VAULT-09');
  assert.equal(vault.options[0].label, 'NORTH FISSURE');
  assert.equal(vault.options[0].fuelCost, 19);
  assert.equal(vault.options[0].hoursCost, 2.5);
  assert.equal(vault.options[1].label, 'CORE CUT');
  assert.equal(vault.options[1].fuelCost, 38);
  assert.equal(vault.options[1].hoursCost, 1.0);

  assert.equal(hesperia.targetName, 'HESPERIA PROBE SHELF');
  assert.equal(hesperia.options[0].fuelCost, 24);
  assert.equal(hesperia.options[0].hoursCost, 3.5);
  assert.equal(hesperia.options[1].label, 'RIDGE');
  assert.equal(hesperia.options[1].fuelCost, 42);
  assert.equal(hesperia.options[1].hoursCost, 1.5);
  assert.equal(hesperia.options[1].prowHeatDelta, -18);
});
