// Account + progress sync. An account is required: the server database holds
// the progress, and localStorage is only this device's cache of it (so the app
// keeps working offline). Progress is pushed a few seconds after each change
// and pulled on start, so phone and computer share one progress.
import { api, auth, ApiError } from './api'
import { Store, type StoreData } from './store'
import { track, flush, clearQueue } from './track'

export type User = { id: number; email: string; name: string | null; role: 'learner' | 'admin' }
type Remote = { data: StoreData; revision: number; updated_at: string | null }

const REV_KEY = 'cst.sync.revision'
const OWNER_KEY = 'cst.sync.owner'
const USER_KEY = 'cst.user'
let muted = false
let timer: number | undefined
const listeners = new Set<() => void>()

function adopt(data: StoreData) {
  muted = true
  try { Store.replace(data, false) } finally { muted = false }
}
// how much learning a copy holds, to pick one on the first sign-in on a device
const weight = (d: StoreData) => ['known', 'grammar', 'roleplay', 'interview', 'plan'].reduce((n, k) => n + Object.keys(d?.[k] || {}).length, 0) + (d?.exams?.length || 0) * 5

export const Account = {
  user: null as User | null,
  status: 'local' as 'local' | 'synced' | 'saving' | 'offline' | 'error',
  get revision() { return Number(localStorage.getItem(REV_KEY) || 0) },
  set revision(v: number) { localStorage.setItem(REV_KEY, String(v)) },
  subscribe(f: () => void) { listeners.add(f); return () => { listeners.delete(f) } },
  emit() { listeners.forEach(f => f()) },
  setUser(u: User | null) {
    this.user = u
    if (u) localStorage.setItem(USER_KEY, JSON.stringify(u)); else localStorage.removeItem(USER_KEY)
  },

  async init() {
    if (!auth.token) return
    try {
      this.setUser((await api.get<{ user: User }>('/me')).user)
      await this.pull(localStorage.getItem(OWNER_KEY) !== String(this.user!.id))
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) this.forget()
      else {
        try { this.user = JSON.parse(localStorage.getItem(USER_KEY) || 'null') } catch { this.user = null }
        this.status = 'offline'
      }
    }
    this.emit()
  },
  async login(email: string, password: string) {
    await this.signedIn(await api.post('/auth/login', { email, password })); track('auth.login')
  },
  async signup(email: string, password: string, name: string) {
    await this.signedIn(await api.post('/auth/signup', { user: { email, password, name } })); track('auth.signup')
  },
  async signedIn(r: any) {
    auth.token = r.token; this.setUser(r.user); this.revision = 0
    const owner = localStorage.getItem(OWNER_KEY)
    if (owner && owner !== String(r.user.id)) { muted = true; try { Store.reset() } finally { muted = false } }
    await this.pull(true)
    this.emit()
  },
  forget() {
    clearTimeout(timer); timer = undefined; clearQueue()
    auth.token = null; this.setUser(null); this.status = 'local'
    localStorage.removeItem(OWNER_KEY); localStorage.removeItem(REV_KEY)
    muted = true; try { Store.reset() } finally { muted = false }
  },
  async logout(everywhere = false) {
    track('auth.logout', { everywhere })
    await flush(true)
    if (this.user && this.status !== 'synced') { try { await this.push() } catch { /* best effort */ } }
    try { await api.del(everywhere ? '/auth/sessions' : '/auth/logout') } catch { /* already gone */ }
    this.forget(); this.emit()
  },
  async updateMe(user: Partial<{ name: string; email: string; password: string }>, currentPassword?: string) {
    const r = await api.patch<{ user: User }>('/me', { user, current_password: currentPassword })
    this.setUser(r.user); this.emit()
  },

  async pull(firstTime = false) {
    const remote = await api.get<Remote>('/progress')
    const local = Store.data
    if (!(remote.revision > 0 && Object.keys(remote.data || {}).length)) { await this.push(true); return }
    const lt = Number(local.updatedAt || 0), rt = Number(remote.data.updatedAt || 0)
    const takeRemote = firstTime ? weight(remote.data) >= weight(local) : rt > lt
    if (takeRemote) adopt(remote.data)
    this.revision = remote.revision
    localStorage.setItem(OWNER_KEY, String(this.user!.id))
    if (!takeRemote && lt !== rt) await this.push(true)
    else this.status = 'synced'
  },
  async push(force = false): Promise<void> {
    if (!this.user) return
    this.status = 'saving'; this.emit()
    try {
      const r = await api.put<Remote>('/progress', { progress: { data: Store.data, base_revision: this.revision, force } })
      this.revision = r.revision; this.status = 'synced'
      localStorage.setItem(OWNER_KEY, String(this.user.id))
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        const server = e.body.server as Remote
        this.revision = server.revision
        if (Number(server.data.updatedAt || 0) > Number(Store.data.updatedAt || 0)) { adopt(server.data); this.status = 'synced' }
        else return this.push(true)
      } else this.status = e instanceof ApiError ? 'error' : 'offline'
    }
    this.emit()
  },
}

Store.subscribe(() => {
  if (muted || !Account.user) return
  clearTimeout(timer)
  timer = window.setTimeout(() => void Account.push(), 3000)
})
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && Account.user && timer) { clearTimeout(timer); timer = undefined; void Account.push() }
})
window.addEventListener('online', () => { if (Account.user && Account.status === 'offline') void Account.push() })
