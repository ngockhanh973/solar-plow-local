import { AURELIA_ARRAY } from './w01_aurelia_array.js';
import { SABLE_RELAY } from './w02_sable_relay.js';
import { HELIOS_VAULT } from './w03_helios_vault.js';
import { CERES_TUG } from './w04_ceres_tug.js';
import { ZEPHYR_VAULT } from './w05_zephyr_vault.js';
import { SOLSTICE_HULL } from './w06_solstice_hull.js';
import { BOREALIS_CORE } from './w07_borealis_core.js';
import { ICARUS_SKIFF } from './w08_icarus_skiff.js';
import { VAULT_09 } from './w09_vault_09.js';
import { HESPERIA_SHELF } from './w10_hesperia_shelf.js';
import { OCHRE_SPIRE } from './w11_ochre_spire.js';
import { VESPERA_VAULT } from './w12_vespera_vault.js';
import { ORPHEUS_BEACON } from './w13_orpheus_beacon.js';
import { THALASSA_VAULT } from './w14_thalassa_vault.js';
import { KESTREL_DRIFTER } from './w15_kestrel_drifter.js';
import { NADIR_VAULT } from './w16_nadir_vault.js';
import { CALYPSO_VAULT } from './w17_calypso_vault.js';
import { ALABASTER_ARK } from './w18_alabaster_ark.js';

export const WRECK_LIST = [
  AURELIA_ARRAY,
  SABLE_RELAY,
  HELIOS_VAULT,
  CERES_TUG,
  ZEPHYR_VAULT,
  SOLSTICE_HULL,
  BOREALIS_CORE,
  ICARUS_SKIFF,
  VAULT_09,
  HESPERIA_SHELF,
  OCHRE_SPIRE,
  VESPERA_VAULT,
  ORPHEUS_BEACON,
  THALASSA_VAULT,
  KESTREL_DRIFTER,
  NADIR_VAULT,
  CALYPSO_VAULT,
  ALABASTER_ARK,
];

export function findWreckBySector(wrecks, sectorId) {
  return wrecks.find((w) => w.sectorId === sectorId) || null;
}

export function findWreckById(wrecks, id) {
  return wrecks.find((w) => w.id === id) || null;
}
