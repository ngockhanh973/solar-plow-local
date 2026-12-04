import { MOD_COPPER_PLOW } from './m01_copper_plow.js';
import { MOD_SLAG_INJECTOR } from './m02_slag_injector.js';
import { MOD_FISSURE_SKIS } from './m03_fissure_skis.js';
import { MOD_CRYO_RADIATOR } from './m04_cryo_radiator.js';
import { MOD_BUOY_RAIL } from './m05_buoy_rail.js';
import { MOD_PLASMA_LANCE } from './m06_plasma_lance.js';
import { MOD_AMBER_BAFFLE } from './m07_amber_baffle.js';
import { MOD_COBALT_CUTTER } from './m08_cobalt_cutter.js';
import { MOD_DIAMOND_SPURS } from './m09_diamond_spurs.js';
import { MOD_CORE_WINCH } from './m10_core_winch.js';
import { MOD_FORECAST_LIDAR } from './m11_forecast_lidar.js';
import { MOD_ECLIPSE_CAPACITOR } from './m12_eclipse_capacitor.js';

export const MODULE_CATALOG = [
  MOD_COPPER_PLOW,
  MOD_SLAG_INJECTOR,
  MOD_FISSURE_SKIS,
  MOD_CRYO_RADIATOR,
  MOD_BUOY_RAIL,
  MOD_PLASMA_LANCE,
  MOD_AMBER_BAFFLE,
  MOD_COBALT_CUTTER,
  MOD_DIAMOND_SPURS,
  MOD_CORE_WINCH,
  MOD_FORECAST_LIDAR,
  MOD_ECLIPSE_CAPACITOR,
];

export function getModuleById(id) {
  return MODULE_CATALOG.find((m) => m.id === id) || null;
}
