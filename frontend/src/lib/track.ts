// Learner actions for analysis (answers, lessons, likes, screens…). Events
// queue in localStorage and go to POST /api/v1/events in batches: every 10 s,
// when 25 are waiting, and when the tab is hidden. Offline they wait.
import { auth, API_BASE } from './api'

type Ev = { name: string; props: Record<string, unknown>; at: string; sid: string }
const KEY = 'cst.events.q'
const MAX_QUEUE = 2000
const sid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36) // one per page load

function load(): Ev[] { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }
function store(q: Ev[]) { try { localStorage.setItem(KEY, JSON.stringify(q.slice(-MAX_QUEUE))) } catch { /* quota */ } }

let sending = false
export function track(name: string, props: Record<string, unknown> = {}) {
  const q = load(); q.push({ name, props, at: new Date().toISOString(), sid }); store(q)
  if (q.length >= 25) void flush()
}

export async function flush(keepalive = false) {
  if (sending || !auth.token) return
  const q = load(); if (!q.length) return
  const batch = q.slice(0, 200)
  sending = true
  try {
    const res = await fetch(API_BASE + '/events', {
      method: 'POST', keepalive,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + auth.token },
      body: JSON.stringify({ events: batch }),
    })
    if (res.ok || res.status === 422) store(load().slice(batch.length)) // sent (or unusable): drop them
  } catch { /* offline: keep */ } finally { sending = false }
}
/** Drop queued events, e.g. on logout so the next person's actions are not mixed in. */
export function clearQueue() { localStorage.removeItem(KEY) }

setInterval(() => void flush(), 10000)
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void flush(true) })
