export function createSectorDecor(rng, bandId) {
  const crackAngles = [];
  const crackCount = bandId === 'diamond' ? 6 : 5;
  for (let i = 0; i < crackCount; i++) {
    crackAngles.push({
      x0: rng.range(0.12, 0.88),
      y0: rng.range(0.14, 0.86),
      angle: rng.range(-Math.PI, Math.PI),
      len: rng.range(0.18, 0.42),
      branch: rng.range(0.35, 0.72),
    });
  }
  const facets = [];
  for (let i = 0; i < 4; i++) {
    facets.push({
      x: rng.range(0.1, 0.75),
      y: rng.range(0.12, 0.72),
      w: rng.range(0.14, 0.28),
      h: rng.range(0.14, 0.26),
      alpha: rng.range(0.16, 0.34),
    });
  }
  return { crackAngles, facets };
}
