// Learning content comes from the server (table content_items), so the admin
// can edit it without a new deploy. The last bundle is cached for offline use;
// /content-fallback.json (built from the seed) covers the very first start.
import { API_BASE } from './api'

export type Item = { kind: string; key: string; position: number; data: any }
export type Content = {
  VOCAB: any[]; PHRASES: any[]; GRAMMAR: any[]; INTERVIEW: any[]; SURVIVAL: any[]; UPWORK: any
  ROLEPLAYS: any[]; HELPDESK: any; TICKETS: any[]; SHIFT: any; SHIFT_CHATS: any[]; EXAM: any; PLAN: any[]; TOOLS: any; FEED_ACCOUNTS: any; FEED_POSTS: any[]; COMICS: any[]
}
const CACHE = 'cst.content'

export function toContent(items: Item[]): Content {
  const of = (k: string) => items.filter(i => i.kind === k).sort((a, b) => a.position - b.position).map(i => i.data)
  const one = (k: string) => of(k)[0]
  return {
    VOCAB: of('vocab'), PHRASES: of('phrases'), GRAMMAR: of('grammar'), INTERVIEW: of('interview'),
    SURVIVAL: one('survival')?.items || [], UPWORK: one('upwork') || { title: [], overview: '', proposal: '', tips: [] },
    ROLEPLAYS: of('roleplay'), HELPDESK: one('helpdesk') || { tags: [], groups: [], macros: [], articles: [] }, TICKETS: of('ticket'),
    SHIFT: one('shift') || { levels: [], canned: [], nudges: [], confused: [], leave: [], hold: [] }, SHIFT_CHATS: of('shift_chat'), EXAM: one('exam') || { grammar: [], situations: [], writing: [] }, PLAN: of('plan'),
    TOOLS: one('tools') || { platforms: [], glossary: [], teamPhrases: [], tips: [], quiz: [] },
    FEED_ACCOUNTS: one('feed_accounts')?.accounts || {}, FEED_POSTS: of('post'), COMICS: of('comic'),
  }
}

export async function loadContent(): Promise<Content> {
  let cached: { etag?: string; items: Item[] } | null = null
  try { cached = JSON.parse(localStorage.getItem(CACHE) || 'null') } catch { cached = null }
  try {
    const res = await fetch(API_BASE + '/content', { headers: cached?.etag ? { 'If-None-Match': cached.etag } : {} })
    if (res.status === 304 && cached) return toContent(cached.items)
    if (res.ok) {
      const body = await res.json()
      try { localStorage.setItem(CACHE, JSON.stringify({ etag: res.headers.get('ETag') || undefined, items: body.items })) } catch { /* quota */ }
      return toContent(body.items)
    }
  } catch { /* offline */ }
  if (cached) return toContent(cached.items)
  const fb = await fetch('/content-fallback.json').then(r => r.json())
  return toContent(fb.items)
}
