export function linear(ctx, x, y, x2, y2, stops) {
  const gradient = ctx.createLinearGradient(x, y, x2, y2);
  stops.forEach(([at, color]) => gradient.addColorStop(at, color));
  return gradient;
}

export function radial(ctx, x, y, radius, stops) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  stops.forEach(([at, color]) => gradient.addColorStop(at, color));
  return gradient;
}
