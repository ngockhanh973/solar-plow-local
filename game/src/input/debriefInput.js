export function handleDebriefKey(state, key, onRestart) {
  if (key === 'Enter' || key === ' ' || key === 'r' || key === 'R') {
    onRestart();
    return true;
  }
  if (key === 'Escape') {
    onRestart(true);
    return true;
  }
  return false;
}
