let mq = null;
function getMq() {
  if (!mq && typeof window !== "undefined") mq = window.matchMedia("(max-width: 767px)");
  return mq;
}
export const mediaStore = {
  subscribe(cb) {
    const m = getMq();
    if (!m) return () => {};
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
  },
  getSnapshot() { return getMq() ? getMq().matches : false; },
  getServerSnapshot() { return false; },
};