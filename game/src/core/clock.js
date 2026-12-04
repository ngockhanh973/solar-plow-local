export function createAnimClock() {
  let elapsed = 0;
  let lastTs = 0;
  return {
    step(nowMs) {
      const dt = lastTs ? Math.min(0.05, (nowMs - lastTs) / 1000) : 0.016;
      lastTs = nowMs;
      elapsed += dt;
      return { dt, elapsed };
    },
    setStatic(timeSec) {
      elapsed = timeSec;
    },
    get time() {
      return elapsed;
    },
  };
}
