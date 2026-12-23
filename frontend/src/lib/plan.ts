// The 28-day course: which day it is, and the words and grammar of that day.
// Used by the home screen (Today's Plan), by Mimi (daily goals) and by the
// translation exercise, so all three always talk about the same day.
import { Store } from './store'
import { addDays, dayKey } from './pet'

const w = window as any
type Grammar = { id: string; title: string; task?: string }
type Topic = { id: string; title: string; words: [string, string, string][] }
export type PlanItem = { id: string; icon: string; name: string; sub: string; href: string; done: boolean; auto: boolean; key?: string }

const allDays = (): string[][] => (w.PLAN || []).flatMap((x: any) => x.days)
const keyOf = (n: number, i: number) => `${Math.floor(n / 7)}-${n % 7}-${i}`
const grammarOf = (task: string): Grammar | undefined => (w.GRAMMAR || []).find((g: Grammar) => g.task && task === 'Грамматика: ' + g.task)
const topicOf = (task: string): Topic | undefined => (w.VOCAB || []).find((t: Topic) => task === `Лексика: «${t.title}»`)

/** Day of the course, 0 to 27, by the learner's own calendar; null before the start. */
export function courseDay(): number | null {
  const s = Store.data.startDate
  if (!s) return null
  const [y, m, d] = String(s).split('-').map(Number)
  const n = Math.round((addDays(0).getTime() - new Date(y, m - 1, d).getTime()) / 86400000)
  return Math.min(Math.max(n, 0), 27)
}
/** Makes today day n of the course (0 = the first one). */
export function setCourseDay(n: number) { Store.data.startDate = dayKey(addDays(-n)); Store.save() }

/** Grammar the course has reached, and the topic to practise now: today's, or the latest one before. */
export function courseGrammar(): { open: Grammar[]; focus: Grammar } {
  const G: Grammar[] = w.GRAMMAR || [], S = Store.data, n = courseDay()
  const reached: Grammar[] = []
  allDays().forEach((day, d) => day.forEach((t, i) => {
    const g = grammarOf(t)
    // Without a started course, go by what is ticked or passed.
    if (g && (n === null ? S.plan?.[keyOf(d, i)] || (S.grammar?.[g.id] || 0) >= 70 : d <= n)) reached.push(g)
  }))
  const open = reached.includes(G[0]) ? reached : [G[0], ...reached]
  return { open, focus: open[open.length - 1] }
}

/** Today's Plan: the words and grammar of this day, and translation that uses both. */
export function dayPlan(): PlanItem[] {
  const n = courseDay()
  if (n === null) return []
  const S = Store.data, days = allDays(), out: PlanItem[] = []
  let topic: Topic | undefined
  for (let d = 0; d <= n; d++) for (const t of days[d] || []) topic = topicOf(t) || topic
  ;(days[n] || []).forEach((t, i) => {
    const key = keyOf(n, i), v = topicOf(t), g = grammarOf(t)
    if (v) {
      const known = v.words.filter(x => S.known?.[x[0]]).length, auto = known === v.words.length
      out.push({ id: 'words', icon: 'book', name: 'Слова: ' + v.title, sub: `${known} из ${v.words.length} выучено`, href: '#/vocab/' + v.id, auto, done: auto || !!S.plan?.[key], key })
    }
    if (g) {
      const score = S.grammar?.[g.id], auto = (score || 0) >= 70
      out.push({ id: 'grammar', icon: 'pencil', name: 'Грамматика: ' + g.title, sub: score === undefined ? 'Урок и упражнения' : `Результат: ${score}%`, href: '#/grammar/' + g.id, auto, done: auto || !!S.plan?.[key], key })
    }
  })
  if (topic) {
    const done = !!S.pet?.days?.[dayKey()]?.keys?.[`vocab.quiz:${topic.id}:ok`]
    out.push({ id: 'translate', icon: 'chat', name: 'Перевод: ' + topic.title, sub: 'На грамматику: ' + courseGrammar().focus.title, href: `#/vocab/${topic.id}/write`, auto: true, done })
  }
  return out
}
/** The other tasks of this day (phrases, chats, interview...), with their tick keys. */
export function dayExtras(): { key: string; text: string }[] {
  const n = courseDay()
  return n === null ? [] : (allDays()[n] || []).map((text, i) => ({ key: keyOf(n, i), text })).filter(x => !topicOf(x.text) && !grammarOf(x.text))
}
