const KEY='solar-plow.best';

export function savedBest() {
  try { return Number(localStorage.getItem(KEY)) || 0; }
  catch { return 0; }
}

export function saveBest(points) {
  try { localStorage.setItem(KEY,String(points)); }
  catch { /* The run still works when storage is unavailable. */ }
}
