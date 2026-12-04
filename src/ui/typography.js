export const INK = '#143e50';
export const MUTED = '#345e6d';

export function text(ctx, value, x, y, size = 20, options = {}) {
  ctx.fillStyle = options.color ?? INK;
  ctx.textAlign = options.align ?? 'left';
  ctx.font = (options.weight ?? 700) + ' ' + size + 'px ' + (options.font ?? 'system-ui,sans-serif');
  ctx.fillText(value, x, y);
  ctx.textAlign = 'left';
}
