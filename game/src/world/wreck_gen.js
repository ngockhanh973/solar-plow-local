import { WRECK_MANIFEST } from './wreck_manifest.js';
export const WRECKS = new Map(WRECK_MANIFEST.map(([id, name, module, salvage]) =>
  [id, { id, name, module, salvage }]));
