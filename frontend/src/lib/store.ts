// The learner's progress: one JSON object, the same shape the trainer screens
// use. localStorage keeps this device's copy; account.ts syncs it to the server.
export type StoreData = Record<string, any> & { updatedAt?: number }
type Listener = () => void
const KEY = 'cst.progress'
const listeners = new Set<Listener>()

// Plan ticks are kept by position (week-day-task). When the role-play chats moved
// to weeks 3 and 4, positions changed: old tick -> new one ('' = task removed).
const PLAN_V = 2
const MOVED: Record<string, string> = { '0-3-2': '2-3-2', '0-5-0': '2-5-2', '0-5-1': '0-5-0', '0-5-2': '0-5-1', '1-1-2': '2-4-2', '1-2-2': '3-0-1', '1-4-0': '3-1-2', '1-4-1': '1-4-0', '1-5-1': '3-1-3', '2-1-2': '3-2-3', '2-2-2': '3-0-2', '2-3-0': '3-3-2', '2-3-1': '2-3-0', '2-3-2': '2-3-1', '2-4-0': '3-3-3', '2-4-1': '2-4-0', '2-4-2': '2-4-1', '3-0-0': '3-4-2', '3-0-1': '3-0-0', '3-3-1': '', '3-3-2': '3-3-1' }
function upgrade(d: StoreData): StoreData {
  if ((d.planV || 1) < PLAN_V) {
    const plan: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(d.plan || {})) { const to = MOVED[k] ?? k; if (to) plan[to] = v }
    d.plan = plan; d.planV = PLAN_V
  }
  return d
}

function load(): StoreData {
  try { return upgrade(JSON.parse(localStorage.getItem(KEY) || '{}') || {}) } catch { return upgrade({}) }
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
    upgrade(this.data)
    if (notify) this.save(); else localStorage.setItem(KEY, JSON.stringify(this.data))
  },
  reset() { this.replace({}, false); localStorage.removeItem(KEY) },
}
