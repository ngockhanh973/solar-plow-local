export function drawRankSeal(ctx, cx, cy, rank, scoreText) {
  ctx.save();
  ctx.translate(cx, cy);

  const grad = ctx.createRadialGradient(-12, -12, 8, 0, 0, 62);
  grad.addColorStop(0, '#fff2bc');
  grad.addColorStop(0.55, '#eb922e');
  grad.addColorStop(1, '#a84412');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#fff9e6';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 50, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#fffdf4';
  ctx.font = '900 14px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('RANK', 0, -24);

  ctx.font = '900 44px "Segoe UI", sans-serif';
  ctx.fillText(rank, 0, 18);

  ctx.fillStyle = '#182838';
  ctx.font = '900 18px "Segoe UI", sans-serif';
  ctx.fillText(`${scoreText} PTS`, 0, 80);
  ctx.restore();
}
