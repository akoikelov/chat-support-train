// Checks a typed translation without any outside service. The accepted answers
// are written as a pattern: "a | b" whole variants, (a|b) choices, [x] optional.
// The learner's text is compared with the closest accepted answer word by word,
// and each difference becomes a correction with a short reason in Russian.
export type Part = { t: 'ok' | 'typo' | 'bad' | 'extra' | 'miss'; text: string; fix?: string }
export type Check = { ok: boolean; perfect: boolean; best: string; parts: Part[]; why: string[] }

/** Splits by "|" that is not inside brackets. */
function splitTop(s: string): string[] {
  const out: string[] = []; let depth = 0, cur = ''
  for (const c of s) {
    if (c === '(' || c === '[') depth++
    if (c === ')' || c === ']') depth--
    if (c === '|' && !depth) { out.push(cur); cur = '' } else cur += c
  }
  return [...out, cur]
}
function expandOne(s: string): string[] {
  const m = s.match(/\(([^()[\]]*)\)|\[([^()[\]]*)\]/)
  if (!m) return [s]
  const opts = (m[1] ?? m[2]).split('|').concat(m[2] !== undefined ? [''] : [])
  return opts.flatMap(o => expandOne(s.slice(0, m.index) + o + s.slice(m.index! + m[0].length)))
}
const tidy = (s: string) => s.replace(/\s+/g, ' ').replace(/ ([,.!?])/g, '$1').trim()
export const variants = (pattern: string) => [...new Set(splitTop(pattern).flatMap(expandOne).map(tidy))]
/** The answer shown as the model: first choices, optional words included. */
export const model = (pattern: string) => variants(pattern)[0]

const NUM: Record<string, string> = { zero: '0', two: '2', three: '3', five: '5', seven: '7', ten: '10', twenty: '20', thirty: '30' }
const SAME: Record<string, string> = { 'e-mail': 'email', mail: 'email', hi: 'hello', hey: 'hello', apologise: 'apologize', apologised: 'apologized', canceled: 'cancelled', application: 'app', ok: 'okay', site: 'website', '24/7': '24/7' }
function words(s: string): string[] {
  return s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[–—]/g, '-').replace(/\ba\.m\.?/g, 'am ').replace(/\$\s?(\d+)/g, '$1 dollars').replace(/(\d)\s*%|(\d) percent\b/g, '$1$2%')
    // apostrophes are easy to skip on a phone: cant, dont, im
    .replace(/\b(can|don|didn|doesn|isn|aren|wasn|haven|hasn|won|couldn)t\b/g, "$1't").replace(/\bim\b/g, 'i am').replace(/\bive\b/g, 'i have')
    .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\blet's\b/g, 'let us').replace(/n't\b/g, ' not')
    .replace(/\b(i)'m\b/g, '$1 am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/\b(i|you|he|she|we|they|it)'d\b/g, '$1 would')
    .replace(/\b(it|he|she|that|there|here|what|where|when|how|who|why)'s\b/g, '$1 is').replace(/\bi am\b/g, 'i am')
    .replace(/(\d)\s*-\s*(\d)/g, '$1-$2').replace(/[^a-z0-9а-яё'%/ -]+/g, ' ').replace(/(^|\s)[-/']+(?=\s|$)/g, ' ')
    .split(/\s+/).filter(Boolean).map(w => NUM[w] || SAME[w] || w)
}
const noPlease = (w: string[]) => w.filter(x => x !== 'please')

function lev(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = row
  }
  return prev[b.length]
}
const sorted = (s: string) => [...s].sort().join('')
const ART = ['a', 'an', 'the'], BE = ['am', 'is', 'are', 'was', 'were', 'be', 'been'], DO = ['do', 'does', 'did'], HAVE = ['have', 'has', 'had']
const PREP = ['in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'about', 'within', 'since', 'into', 'after', 'under']
const MODAL = ['can', 'could', 'will', 'would', 'may', 'must', 'should', 'might']
const PRON = ['i', 'me', 'my', 'you', 'your', 'he', 'him', 'his', 'she', 'her', 'it', 'its', 'we', 'us', 'our', 'they', 'them', 'their', 'this', 'that', 'these', 'those']
const FUNC = new Set([...ART, ...BE, ...DO, ...HAVE, ...PREP, ...MODAL, ...PRON, 'not', 'and', 'or', 'no', 'yes'])
/** Irregular forms met in the sentences: form -> dictionary form. */
const IRREG: Record<string, string> = { sent: 'send', got: 'get', forgot: 'forget', forgotten: 'forget', found: 'find', lost: 'lose', kept: 'keep', went: 'go', made: 'make', told: 'tell', felt: 'feel', took: 'take', came: 'come', said: 'say', paid: 'pay', saw: 'see', seen: 'see', began: 'begin', wrote: 'write', written: 'write', understood: 'understand', bought: 'buy', gave: 'give', spoke: 'speak' }
function stem(w: string): string {
  if (IRREG[w]) return IRREG[w]
  let s = w
  if (/ies$/.test(s) && s.length > 4) s = s.slice(0, -3) + 'y'
  else if (/ied$/.test(s)) s = s.slice(0, -3) + 'y'
  else if (/ing$/.test(s) && s.length > 5) s = s.slice(0, -3)
  else if (/ed$/.test(s) && s.length > 4) s = s.slice(0, -2)
  else if (/(ss|sh|ch|x)es$/.test(s)) s = s.slice(0, -2)
  else if (/[^su]s$/.test(s) && s.length > 3) s = s.slice(0, -1)
  return s.replace(/([^aeiouls])\1$/, '$1').replace(/e$/, '')
}
const isTypo = (a: string, b: string) => {
  if (FUNC.has(a) || FUNC.has(b) || a.length < 4 || b.length < 4 || /\d/.test(a + b) || stem(a) === stem(b)) return false
  const d = lev(a, b)
  return d <= (b.length >= 8 ? 2 : 1) || (d === 2 && sorted(a) === sorted(b))
}

type Op = { k: 'eq' | 'typo' | 'sub' | 'del' | 'ins'; u?: string; r?: string }
function align(u: string[], r: string[]): { cost: number; ops: Op[] } {
  const related = (a: string, b: string) => stem(a) === stem(b) || [ART, BE, DO, HAVE, PREP, MODAL, PRON].some(g => g.includes(a) && g.includes(b))
  const c = (a: string, b: string) => a === b ? 0 : isTypo(a, b) ? .4 : related(a, b) ? .9 : 1.7
  const D = Array.from({ length: u.length + 1 }, (_, i) => Array.from({ length: r.length + 1 }, (_, j) => i ? (j ? 0 : i) : j))
  for (let i = 1; i <= u.length; i++) for (let j = 1; j <= r.length; j++) D[i][j] = Math.min(D[i - 1][j - 1] + c(u[i - 1], r[j - 1]), D[i - 1][j] + 1, D[i][j - 1] + 1)
  const ops: Op[] = []
  let i = u.length, j = r.length
  while (i || j) {
    if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - c(u[i - 1], r[j - 1])) < 1e-9) { const a = u[--i], b = r[--j]; ops.push({ k: a === b ? 'eq' : isTypo(a, b) ? 'typo' : 'sub', u: a, r: b }) }
    else if (i && Math.abs(D[i][j] - D[i - 1][j] - 1) < 1e-9) ops.push({ k: 'ins', u: u[--i] })
    else ops.push({ k: 'del', r: r[--j] })
  }
  return { cost: D[u.length][r.length], ops: ops.reverse() }
}

const q = (w: string) => `«${w === 'i' ? 'I' : w}»`
function reason(o: Op, prev: string, next: string): string {
  const { u, r } = o, w = r || ''
  if (o.k === 'ins') {
    if (ART.includes(u!)) return `Артикль ${q(u!)} здесь не нужен.`
    if (PREP.includes(u!)) return `Предлог ${q(u!)} здесь лишний.`
    if (DO.includes(u!)) return `${q(u!)} здесь лишнее.`
    return `Лишнее слово: ${q(u!)}.`
  }
  if (ART.includes(w)) {
    if (o.k === 'sub' && u && ART.includes(u) && w !== 'the' && u !== 'the') return w === 'an' ? `Перед гласным звуком ставим ${q('an')}: an ${next}.` : `Перед согласным звуком ставим ${q('a')}: a ${next}.`
    if (o.k === 'del' || ART.includes(u!)) return w === 'the' ? `Нужен артикль ${q('the')}: речь о конкретном предмете (the ${next}).` : `Нужен артикль ${q(w)}: это один предмет, любой из таких (${w} ${next}).`
  }
  if (BE.includes(w)) {
    if (o.k === 'del') return `Пропущен глагол to be: ${q(w)}. По-русски его не видно, а по-английски он обязателен.`
    if (BE.includes(u!)) return ['was', 'were'].includes(w) && !['was', 'were'].includes(u!) ? `Это прошедшее время: ${q(w)}, а не ${q(u!)}.` : `Нужно ${q(w)}, а не ${q(u!)}: I am, he / she / it is, you / we / they are.`
  }
  if (DO.includes(w)) return o.k === 'del' ? `Нужно вспомогательное слово ${q(w)}: без него вопрос или отрицание не построить.` : `Нужно ${q(w)}: do — для I / you / we / they, does — для he / she / it, did — для прошлого.`
  if (HAVE.includes(w)) return o.k === 'del' ? `Пропущено ${q(w)}.` : `Нужно ${q(w)}: has — для he / she / it, have — для остальных.`
  if (w === 'will') return `О будущем говорим с ${q('will')}: will ${next}.`
  if (w === 'not') return `Пропущено отрицание ${q('not')}.`
  if (PREP.includes(w)) return o.k === 'del' ? `Пропущен предлог ${q(w)}${prev ? `: ${prev} ${w}${next ? ' ' + next : ''}` : ''}.` : PREP.includes(u!) ? `Другой предлог: ${q(w)}, а не ${q(u!)}${prev ? ` (${prev} ${w}${next ? ' ' + next : ''})` : ''}.` : `Здесь нужен предлог ${q(w)}.`
  if (o.k === 'del') return `Пропущено слово ${q(w)}.`
  if (stem(u!) === stem(w)) {
    if (/ing$/.test(w)) return `Нужна форма с -ing: ${q(w)}. ${BE.includes(prev) || prev === 'currently' || prev === 'still' ? 'Так говорим о том, что происходит сейчас.' : 'Так после предлогов и некоторых глаголов.'}`
    if (IRREG[w]) return `Неправильный глагол: ${IRREG[w]} → ${q(w)}.`
    if (/ed$/.test(w)) return `Нужна форма с -ed: ${q(w)}. Действие уже произошло.`
    if (/s$/.test(w)) return `Нужно окончание -s: ${q(w)}. Оно бывает у множественного числа (orders) и у глагола с he / she / it (she works).`
    if (/s$/.test(u!)) return `Здесь без -s: ${q(w)}.`
    return `Здесь нужна начальная форма: ${q(w)}, а не ${q(u!)}.`
  }
  if (PRON.includes(w) && PRON.includes(u!)) return `Нужно ${q(w)}, а не ${q(u!)}.`
  if (MODAL.includes(w) && MODAL.includes(u!)) return `Здесь подходит ${q(w)}, а не ${q(u!)}.`
  return `Вместо ${q(u!)} здесь нужно ${q(w)}.`
}

export function checkTranslation(answer: string, pattern: string, note?: string): Check {
  const all = variants(pattern), typed = answer.trim()
  const u = noPlease(words(typed))
  let best = all[0], res = align(u, noPlease(words(all[0])))
  for (const v of all.slice(1)) { const a = align(u, noPlease(words(v))); if (a.cost < res.cost - 1e-9) { res = a; best = v } }
  if (/[а-яё]/i.test(typed)) return { ok: false, perfect: false, best, parts: [{ t: 'bad', text: typed }], why: ['В ответе есть русские буквы. Переключите раскладку и напишите по-английски.'] }

  const { ops } = res
  const refWords = noPlease(words(best))
  let ri = 0
  const why: string[] = [], parts: Part[] = []
  const errors = ops.filter(o => o.k !== 'eq'), typos = errors.filter(o => o.k === 'typo')
  const articles = errors.filter(o => (o.k === 'del' && ART.includes(o.r!)) || (o.k === 'ins' && ART.includes(o.u!)) || (o.k === 'sub' && ART.includes(o.r!) && ART.includes(o.u!)))
  const order = errors.length > 0 && [...u].sort().join(' ') === [...refWords].sort().join(' ')
  if (order) why.push(/\?$/.test(best) ? 'Все слова верные, но порядок другой. В вопросе вспомогательный глагол стоит перед подлежащим: Where is my order?' : 'Все слова верные, но порядок другой. Обычно: кто → что делает → что → где и когда.')
  for (const o of ops) {
    const prev = refWords[ri - 1] || '', next = refWords[ri + 1] || ''
    if (o.k !== 'ins') ri++
    if (o.k === 'eq') parts.push({ t: 'ok', text: o.u! })
    else if (o.k === 'typo') { parts.push({ t: 'typo', text: o.u!, fix: o.r }); why.push(`Опечатка: ${q(o.u!)} пишется ${q(o.r!)}.`) }
    else {
      parts.push(o.k === 'sub' ? { t: 'bad', text: o.u!, fix: o.r } : o.k === 'ins' ? { t: 'extra', text: o.u! } : { t: 'miss', text: o.r! })
      if (!order) why.push(reason(o, prev, next))
    }
  }
  // One slip in spelling and one article do not spoil the answer: it counts, with a remark.
  const ok = u.length > 0 && errors.length === typos.length + articles.length && typos.length <= 1 && articles.length <= 1
  const perfect = ok && !errors.length
  if (perfect && /\bplease\b/i.test(best) && !/\bplease\b/i.test(typed)) why.push('Верно! С please будет ещё вежливее.')
  // Nothing in common with the accepted answers: word-by-word remarks would only confuse.
  if (ops.filter(o => o.k === 'eq' || o.k === 'typo').length < refWords.length * .4) return { ok: false, perfect: false, best, parts: [{ t: 'bad', text: typed }], why: [u.length ? 'Перевод сильно отличается от правильного. Сравните его с примером.' : 'Ответа пока нет. Посмотрите пример, предложение встретится ещё раз.', ...(note ? [note] : [])] }
  const uniq = [...new Set(why)].slice(0, 3)
  if (!ok && note) uniq.push(note)
  return { ok, perfect, best, parts, why: uniq }
}
