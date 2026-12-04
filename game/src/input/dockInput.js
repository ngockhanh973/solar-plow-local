export function dismissDockToast(state, key) {
  if (state.dockToast && key === 'Escape') {
    state.dockToast = null;
    state.dockToastTimer = 0;
    return true;
  }
  return false;
}
