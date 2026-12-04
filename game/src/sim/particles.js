export function spawnMeltBurst(state, x, y, overdrive = false) {
  const count = overdrive ? 22 : 12;
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (i % 3) * 0.2;
    const speed = (overdrive ? 65 : 38) + (i % 5) * 9;
    state.particles.push({
      x,
      y,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed,
      life: 0.7 + (i % 4) * 0.12,
      maxLife: 1.1,
      size: overdrive ? 5.5 : 3.8,
      kind: i % 2 === 0 ? 'spark' : 'steam',
    });
  }
}

export function spawnBuoyPulse(state, x, y) {
  for (let i = 0; i < 16; i++) {
    const ang = (Math.PI * 2 * i) / 16;
    state.particles.push({
      x,
      y,
      vx: Math.cos(ang) * 44,
      vy: Math.sin(ang) * 44,
      life: 0.9,
      maxLife: 0.9,
      size: 4.5,
      kind: 'buoy',
    });
  }
}

export function updateParticles(state, dt) {
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.94;
    p.vy *= 0.94;
    p.life -= dt;
    if (p.life <= 0) state.particles.splice(i, 1);
  }
}
