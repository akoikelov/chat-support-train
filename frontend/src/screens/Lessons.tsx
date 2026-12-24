import { Store } from '../lib/store'
import { useProgress } from './Home'

const w = window as any
const pct = (a: number, b: number) => b ? Math.round(a / b * 100) : 0
const passed = (o: any) => Object.values(o || {}).filter((v: any) => v >= 70).length

/** Share of each section that is done, 0–100. Used here and on the progress screen. */
export function sections() {
  const S = Store.data
  const words = (w.VOCAB || []).flatMap((t: any) => t.words), known = words.filter((x: any) => S.known?.[x[0]]).length
  const G = (w.GRAMMAR || []).length, R = (w.ROLEPLAYS || []).length, I = (w.INTERVIEW || []).length, H = (w.TICKETS || []).length, L = (w.SHIFT?.levels || []).length
  const wpm = Math.max(0, ...(S.typing || []).map((t: any) => t.wpm)), exam = Math.max(0, ...(S.exams || []).map((e: any) => e.total))
  const phr = Object.values(S.phrasePractice || {}) as number[]
  const read = Object.values(S.comics || {}).filter((v: any) => v >= 60).length
  return {
    vocab: { p: pct(known, words.length), t: `${known} из ${words.length} слов` },
    phrases: { p: phr.length ? Math.max(...phr) : 0, t: phr.length ? `Лучший результат ${Math.max(...phr)}%` : 'Готовые фразы для клиента' },
    grammar: { p: pct(passed(S.grammar), G), t: `${passed(S.grammar)} из ${G} тем` },
    comics: { p: pct(read, (w.COMICS || []).length), t: `${read} из ${(w.COMICS || []).length} историй` },
    tools: { p: S.toolsQuiz || 0, t: S.toolsQuiz !== undefined ? `Квиз: ${S.toolsQuiz}%` : 'Zendesk, Intercom, Gorgias' },
    helpdesk: { p: pct(passed(S.helpdesk), H), t: `${passed(S.helpdesk)} из ${H} тикетов` },
    shift: { p: pct(passed(S.shift), L), t: `${passed(S.shift)} из ${L} уровней` },
    roleplay: { p: pct(passed(S.roleplay), R), t: `${passed(S.roleplay)} из ${R} чатов` },
    interview: { p: pct(passed(S.interview), I), t: `${passed(S.interview)} из ${I} ответов` },
    typing: { p: Math.min(100, pct(wpm, 40)), t: wpm ? `Рекорд: ${wpm} слов/мин` : 'Цель: 40 слов/мин' },
    exam: { p: exam, t: exam ? `Лучший результат ${exam}/100` : 'Ещё не сдавали' },
  }
}

type Card = [id: string, emoji: string, name: string, tone: string]
const GROUPS: [string, Card[]][] = [
  ['Учёба', [['vocab', '🌷', 'Лексика', 'a'], ['phrases', '💌', 'Фразы для чата', 'b'], ['grammar', '🧩', 'Грамматика', 'c'], ['comics', '💬', 'Комиксы', 'a'], ['tools', '💻', 'Программы поддержки', 'd']]],
  ['Практика', [['helpdesk', '🎫', 'Тренажёр хелпдеска', 'b'], ['shift', '⏱️', 'Смена под давлением', 'a'], ['roleplay', '🐾', 'Ролевые чаты', 'c'], ['interview', '🎀', 'Собеседование', 'a'], ['typing', '⌨️', 'Скорость печати', 'd'], ['upwork', '💼', 'Upwork: профиль и отклики', 'b']]],
  ['Ещё', [['feed', '📸', 'Лента', 'b'], ['plan', '🗓️', 'План на 4 недели', 'd'], ['exam', '🎓', 'Финальный экзамен', 'a']]],
]
const PLAIN: Record<string, string> = { upwork: 'Шаблоны на простом английском', feed: 'Сторис и посты о чат-поддержке', plan: 'Все задания по дням' }

export default function Lessons() {
  useProgress()
  const s = sections() as Record<string, { p: number; t: string }>
  return <>
    <h1 className="script">Lessons <span className="hrt">♡</span></h1>
    <p className="sub">Выбирайте, чем хочется заняться сегодня.</p>
    {GROUPS.map(([g, cards]) => <section key={g}><h2>{g}</h2><div className="pins">{cards.map(([id, e, name, tone]) =>
      <a key={id} className={'pin tone-' + tone} href={'#/' + id}><span className="pin-art">{e}</span><b>{name}</b><small>{s[id]?.t || PLAIN[id]}</small>{s[id] && <span className="bar"><i style={{ width: s[id].p + '%' }} /></span>}</a>)}</div></section>)}
  </>
}
