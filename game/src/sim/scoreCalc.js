export function computeExpeditionScore(wrecksCount, metersMelted, cores, buoysAnchored, fuelLeft) {
  return Math.round(
    wrecksCount * 450
    + cores * 320
    + metersMelted * 0.5
    + buoysAnchored * 220
    + fuelLeft * 8,
  );
}

export function computeExpeditionRank(score, vault09Salvaged) {
  if (score >= 4200 && vault09Salvaged) return 'S';
  if (score >= 3000) return 'A';
  if (score >= 1800) return 'B';
  if (score >= 900) return 'C';
  return 'D';
}
