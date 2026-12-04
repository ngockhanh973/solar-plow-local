export function createEventBus() {
  const listeners = new Map();
  return {
    on(topic, fn) {
      if (!listeners.has(topic)) listeners.set(topic, new Set());
      listeners.get(topic).add(fn);
      return () => listeners.get(topic)?.delete(fn);
    },
    emit(topic, payload) {
      const set = listeners.get(topic);
      if (!set) return;
      for (const fn of set) fn(payload);
    },
  };
}
