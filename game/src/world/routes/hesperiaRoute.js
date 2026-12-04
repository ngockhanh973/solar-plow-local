export const HESPERIA_ROUTE = {
  id: 'hesperia-shelf',
  targetName: 'HESPERIA PROBE SHELF',
  targetSector: 22,
  bandLabel: 'MID COBALT ICE',
  options: [
    {
      id: 'shelf-fissure',
      label: 'SHELF FISSURE',
      fuelCost: 24,
      hoursCost: 3.5,
      prowHeatDelta: 0,
      summary: '24 FUEL / 3.5H',
      tag: 'SAFE HEAT',
      pathSectors: [15, 19, 23, 22],
    },
    {
      id: 'ridge-cut',
      label: 'RIDGE',
      fuelCost: 42,
      hoursCost: 1.5,
      prowHeatDelta: -18,
      summary: '42 FUEL / 1.5H, -18% PROW HEAT',
      tag: '-2.0H / -18% HEAT',
      pathSectors: [14, 18, 22],
    },
  ],
  deltaSummary: '+18 FUEL · -2.0H · -18% HEAT',
};
