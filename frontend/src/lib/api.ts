// Thin JSON client for the Rails API. In dev Vite proxies /api to Rails; set
// VITE_API_URL when the API is on another origin.
export const API_BASE = (import.meta.env.VITE_API_URL || '') + '/api/v1'
const BASE = API_BASE
const TOKEN_KEY = 'cst.token'

export class ApiError extends Error {
  status: number; body: any
  constructor(status: number, body: any) { super(body?.error || 'HTTP ' + status); this.status = status; this.body = body }
}

export const auth = {
  get token() { return localStorage.getItem(TOKEN_KEY) },
  set token(v: string | null) { if (v) localStorage.setItem(TOKEN_KEY, v); else localStorage.removeItem(TOKEN_KEY) },
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (auth.token) headers.Authorization = 'Bearer ' + auth.token
  const res = await fetch(BASE + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) })
  const text = await res.text()
  let data: any = null
  try { data = text ? JSON.parse(text) : null } catch { data = { error: text.slice(0, 200) } }
  if (!res.ok) {
    if (res.status === 401 && auth.token) auth.token = null
    throw new ApiError(res.status, data)
  }
  return data as T
}

export const api = {
  get: <T>(p: string) => request<T>('GET', p),
  post: <T>(p: string, b?: unknown) => request<T>('POST', p, b ?? {}),
  put: <T>(p: string, b: unknown) => request<T>('PUT', p, b),
  patch: <T>(p: string, b: unknown) => request<T>('PATCH', p, b),
  del: <T>(p: string) => request<T>('DELETE', p),
}
