export function fontSpec(size, weight = 700, family = '"Segoe UI", system-ui, sans-serif') {
  return `${weight} ${size}px ${family}`;
}

export function drawTextStroke(ctx, text, x, y, fill, stroke, lineWidth = 4) {
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = stroke;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

export function drawFittedText(ctx, text, x, y, maxWidth, fill) {
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y, maxWidth);
}
