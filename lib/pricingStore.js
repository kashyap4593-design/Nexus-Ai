let state = { currency: "USD", cycle: "monthly" };
const listeners = new Set();
function emit() { listeners.forEach((l) => l()); }

export const pricingStore = {
  subscribe(cb) { listeners.add(cb); return () => listeners.delete(cb); },
  getSnapshot() { return state; },
  getServerSnapshot() { return state; },
  setCurrency(currency) { state = { ...state, currency }; emit(); },
  setCycle(cycle) { state = { ...state, cycle }; emit(); },
};