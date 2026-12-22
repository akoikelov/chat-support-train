// The learner's progress: one JSON object, the same shape the trainer screens
// use. localStorage keeps this device's copy; account.ts syncs it to the server.
export type StoreData = Record<string, any> & { updatedAt?: number }
type Listener = () => void
const KEY = 'cst.progress'
const listeners = new Set<Listener>()

function load(): StoreData {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch { return {} }
}

export const Store = {
  key: KEY,
  data: load() as StoreData,
  subscribe(f: Listener) { listeners.add(f); return () => { listeners.delete(f) } },
  /** Persist after a change made by the app and schedule a sync. */
  save() {
    this.data.updatedAt = Date.now()
    try { localStorage.setItem(KEY, JSON.stringify(this.data)) } catch { /* quota */ }
    listeners.forEach(f => f())
  },
  /** Swap in a whole copy (from the server or an imported file). */
  replace(d: StoreData, notify = true) {
    // keep the same object so screens holding a reference see the new data
    Object.keys(this.data).forEach(k => delete this.data[k])
    Object.assign(this.data, d || {})
    if (notify) this.save(); else localStorage.setItem(KEY, JSON.stringify(this.data))
  },
  reset() { this.replace({}, false); localStorage.removeItem(KEY) },
}
