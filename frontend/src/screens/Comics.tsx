// Comics: one story for every day of the plan that brings new words or grammar.
// Texts come from js/data-comics.js; [word] marks vocabulary, {so} marks the grammar of the lesson.
import { useState } from 'react'
import { Store } from '../lib/store'
import { courseDay } from '../lib/plan'
import { report } from '../legacy/bridge'
import { Backdrop, Effects, Girl, PageCut, girlWidth, isWide, pageOf, type Bg, type Side } from '../components/ComicArt'
import { useProgress } from './Home'

type Line = { en: string; ru: string }
type Panel = { cap: Line; art: string; bg: Bg; add: string[]; chat: (Line & { who: 'me' | 'customer'; name?: string })[]; says: (Line & { how: 'say' | 'think' | 'kid' })[]; note?: Line & { items: Line[] } }
type Comic = { id: string; day: number; title: string; ru: string; grammar: string[]; words: string[]; panels: Panel[]; phrases: Line[]; quiz: { q: string; options: string[]; a: number; why: string }[] }

const w = window as any
const PASS = 60 // two right answers of three
const comics = (): Comic[] => w.COMICS || []
const plain = (s: string) => s.replace(/\[([^\]:]+)(?::[^\]]+)?\]/g, '$1').replace(/[{}]/g, '')
const bold = (s: string) => s.split('**').map((t, i) => i % 2 ? <b key={i}>{t}</b> : t)
/** Splits "I'm a [support agent]" into plain text and the marked parts. */
const marked = (s: string) => s.split(/(\[[^\]]+\]|\{[^}]+\})/).map((t, i) =>
  t[0] === '[' ? <mark key={i} className="cx-w">{t.slice(1, -1).split(':')[0]}</mark> : t[0] === '{' ? <mark key={i} className="cx-g">{t.slice(1, -1)}</mark> : t)

/** A line of the story: tap to hear it and to see the translation. */
function Say({ line, all, className = '' }: { line: Line; all: boolean; className?: string }) {
  const [open, setOpen] = useState(false)
  return <button type="button" className={'cx-say ' + className} aria-expanded={all || open} onClick={() => { if (!open) w.speak(plain(line.en)); setOpen(!open) }}>
    <span lang="en">{marked(line.en)}</span>{(all || open) && <small>{line.ru}</small>}
  </button>
}

/** One panel: chat and words over the picture, which is a frame of the drawn page or the heroine in a pose. */
function Frame({ p, n, all, page }: { p: Panel; n: number; all: boolean; page?: string }) {
  const side: Side = n % 2 ? 'right' : 'left'
  return <section className={`cx-panel bg-${p.bg} ${side}${page ? ' drawn' : isWide(p.art) ? ' wide' : ''}`}>
    {!page && <Backdrop bg={p.bg} />}
    <Say line={p.cap} all={all} className="cx-cap" />
    {p.chat.length > 0 && <div className="cx-chat">{p.chat.map((m, i) => <div key={i} className={'cx-msg ' + m.who}><b>{m.who === 'me' ? 'Me' : m.name || 'Customer'}</b><Say line={m} all={all} /></div>)}</div>}
    {p.note && <div className="cx-note"><Say line={p.note} all={all} className="cx-note-h" />{p.note.items.map((x, i) => <Say key={i} line={x} all={all} />)}</div>}
    <div className="cx-stage">
      {!page && <div className="cx-art" style={{ width: girlWidth(p.art) }}><Girl art={p.art} side={side} /><Effects add={p.add} art={p.art} /></div>}
      {p.says.length > 0 && <div className="cx-bubbles">{p.says.map((s, i) => <div key={i} className={'cx-bubble ' + s.how + (s.how === 'say' ? '-aloud' : '')}>{s.how === 'kid' && <b>Daughter</b>}<Say line={s} all={all} /></div>)}</div>}
    </div>
    {page && <PageCut src={page} i={n} />}
  </section>
}

function Quiz({ c }: { c: Comic }) {
  const [got, setGot] = useState<Record<number, number>>({})
  const right = c.quiz.filter((q, i) => got[i] === q.a).length, done = Object.keys(got).length === c.quiz.length
  const score = Math.round(right / c.quiz.length * 100)
  const answer = (i: number, j: number) => {
    if (got[i] !== undefined) return
    const next = { ...got, [i]: j }
    setGot(next)
    if (Object.keys(next).length < c.quiz.length) return
    const s = Math.round(c.quiz.filter((q, k) => next[k] === q.a).length / c.quiz.length * 100)
    const S = Store.data; S.comics ||= {}; S.comics[c.id] = Math.max(S.comics[c.id] || 0, s); Store.save()
    report('comics.quiz', { id: c.id, score: s })
  }
  return <div className="card">
    {c.quiz.map((q, i) => <div key={i}><div className="ex-q">{i + 1}. {q.q}</div>
      <div className={'opts' + (q.options.some(o => o.length > 22) ? ' col' : '')}>{q.options.map((o, j) => <button key={j} type="button" aria-disabled={got[i] !== undefined}
        className={'opt' + (got[i] === undefined ? '' : j === q.a ? ' right' : j === got[i] ? ' wrong' : '')} onClick={() => answer(i, j)}>{o}</button>)}</div>
      {got[i] !== undefined && <div className={'gl-why ' + (got[i] === q.a ? 'good' : 'badbox')}><b>{got[i] === q.a ? 'Верно!' : 'Пока нет.'}</b> {bold(q.why)}</div>}</div>)}
    {done && <div className="row" style={{ marginTop: 16, alignItems: 'center' }}><b>Результат: {right} из {c.quiz.length}{score >= PASS ? ' ✅' : ''}</b><button type="button" className="btn small" onClick={() => setGot({})}>Ответить ещё раз</button></div>}
  </div>
}

function Story({ c, n, next }: { c: Comic; n: number; next?: Comic }) {
  const page = pageOf(n)
  const [all, setAll] = useState(false)
  const words = (w.VOCAB || []).flatMap((t: any) => t.words).filter((x: string[]) => c.words.includes(x[0]))
  const topics = c.grammar.map(id => (w.GRAMMAR || []).find((g: any) => g.id === id)).filter(Boolean)
  return <>
    <a className="back" href="#/comics">← Все комиксы</a>
    <h1 className="cx-title"><span>{c.day}</span>{c.title}</h1><p className="sub">{c.ru}</p>
    <div className="cx-bar"><button type="button" className={'btn small' + (all ? ' on' : '')} aria-pressed={all} onClick={() => setAll(!all)}>{all ? 'Скрыть перевод' : 'Показать перевод'}</button>
      <span>Нажмите на реплику: услышите её и увидите перевод. <mark className="cx-w">Слова</mark> и <mark className="cx-g">грамматика</mark> из уроков выделены.</span></div>
    <div className="cx-page">{c.panels.map((p, i) => <Frame key={i} p={p} n={i} all={all} page={page} />)}
      <section className="cx-useful"><h2>Useful phrases</h2>{c.phrases.map(x => <div className="cx-ph" key={x.en}><button type="button" className="speak" title="Послушать" onClick={() => w.speak(x.en)}>🔊</button><div><b lang="en">{x.en}</b><small>{x.ru}</small></div></div>)}</section>
    </div>
    <h2>Проверьте себя</h2><Quiz c={c} />
    <h2>Из каких уроков эта история</h2>
    <div className="card"><p>Грамматика: {topics.map((g: any, i: number) => <span key={g.id}>{i > 0 && ', '}<a href={'#/grammar/' + g.id}>{g.title}</a></span>)}</p>
      <div className="cx-words">{words.map((x: string[]) => <button type="button" key={x[0]} onClick={() => w.speak(x[0])}><b lang="en">{x[0]}</b> {x[1]}</button>)}</div></div>
    {next && <a className="btn primary" href={'#/comics/' + next.id}>Следующий комикс: {next.title} →</a>}
  </>
}

export default function Comics({ id }: { id?: string }) {
  useProgress()
  const list = comics(), at = list.findIndex(c => c.id === id)
  if (at >= 0) return <Story key={id} c={list[at]} n={at + 1} next={list[at + 1]} />
  const n = courseDay(), today = n === null ? null : n + 1, S = Store.data.comics || {}
  // The story to read now: the latest one the course has reached.
  const now = today === null ? list[0] : [...list].reverse().find(c => c.day <= today)
  return <>
    <h1>💬 Комиксы</h1>
    <p className="sub">Короткие истории из жизни сотрудника поддержки. В каждой только те слова и грамматика, которые к этому дню плана уже пройдены.</p>
    {!list.length && <div className="card">Комиксы появятся, когда загрузятся новые материалы. Обновите страницу.</div>}
    <div className="cx-list">{list.map((c, i) => {
      const ahead = today !== null && c.day > today, p = c.panels[0], page = pageOf(i + 1), s = S[c.id]
      return <a key={c.id} href={'#/comics/' + c.id} className={'cx-card' + (ahead ? ' ahead' : '') + (c === now ? ' now' : '')}>
        <span className={'cx-cover bg-' + p.bg}>{page ? <PageCut src={page} i={0} /> : <><Backdrop bg={p.bg} /><Girl art={p.art} side="left" /></>}</span>
        <span className="cx-info"><small>День {c.day}{c === now ? ' · читаем сейчас' : ahead ? ' · ещё впереди' : ''}</small><b lang="en">{c.title}</b><span>{c.ru}</span>{s !== undefined && <em>{s >= PASS ? '✅' : '🔁'} {s}%</em>}</span></a>
    })}</div>
  </>
}
