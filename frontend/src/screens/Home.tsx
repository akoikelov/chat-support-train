import { useSyncExternalStore } from 'react'
import { Account } from '../lib/account'
import { Store } from '../lib/store'
import { QUESTS, addDays, coins, dayKey, greeting, mood, pet, questValue, questsDone, streak } from '../lib/pet'
import { usePetUi } from '../components/Overlays'
import Scene from '../components/Scene'
import Icon from '../components/Icon'

const w = window as any
export const useProgress = () => useSyncExternalStore(f => Store.subscribe(f), () => Store.data.updatedAt)
const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

function Week() {
  const { days } = pet(), dow = (new Date().getDay() + 6) % 7
  return <div className="week">{DAYS.map((d, i) => {
    const on = !!days[dayKey(addDays(i - dow))]?.xp
    return <div key={d} className={i === dow ? 'now' : ''}><small>{d}</small><i className={on ? 'on' : ''} aria-label={on ? 'занимались' : 'нет занятий'}>{on && <Icon name="check" size={16} />}</i></div>
  })}</div>
}

/** The 28-day course plan: today's tasks (the same ticks as on the plan screen). */
function CourseToday() {
  const S = Store.data
  if (!S.startDate) return <section className="card"><h3>План на 28 дней</h3><p>Каждый день — короткий список заданий. План начнётся с сегодняшнего дня.</p><button className="btn primary" onClick={() => w.startPlan()}>Начать план ♡</button></section>
  const n = Math.min(Math.max(Math.floor((Date.now() - new Date(S.startDate).getTime()) / 86400000), 0), 27)
  const wk = Math.floor(n / 7), d = n % 7, tasks: string[] = w.PLAN?.[wk]?.days?.[d] || []
  return <section className="card"><div className="card-h"><h3>Курс: день {n + 1} из 28</h3><a href="#/plan">Весь план</a></div>
    <ul className="todo">{tasks.map((t, i) => { const k = `${wk}-${d}-${i}`, on = !!S.plan?.[k]
      return <li key={k}><label className={on ? 'on' : ''}><input type="checkbox" checked={on} onChange={e => w.togglePlan(k, e.target.checked)} /><i>{on && <Icon name="check" size={16} />}</i><span>{t}</span></label></li> })}</ul></section>
}

export default function Home() {
  useProgress(); usePetUi()
  const name = (Account.user?.name || '').trim().split(/\s+/)[0]
  const m = mood(), [en, ru] = greeting(name), done = questsDone(), s = streak()
  const next = QUESTS.find(q => questValue(q.id) < q.goal)
  return <div className="home">
    <div className="home-main">
      <Scene mood={m}><div className="say"><b className="script">{en} <span className="hrt">♡</span></b><span>{ru}</span></div></Scene>
      <section className="card streak"><div className="card-h"><h3><span className="fire"><Icon name="flame" fill size={24} /></span>{s ? `Дней подряд: ${s}` : 'Начнём серию сегодня?'}</h3><a className="coins" href="#/rewards">{coins()} XP</a></div><Week /></section>
      <a className="btn primary cta" href={next?.href || '#/feed'}>{done === QUESTS.length ? 'Полистать ленту' : 'Продолжить учиться'} ♡</a>
    </div>
    <div className="home-side">
      <section className="card"><div className="card-h"><h3>Today's Plan <span className="hrt">♡</span></h3><span className="muted">{done}/{QUESTS.length}</span></div>
        <ul className="quests">{QUESTS.map(q => { const v = Math.min(questValue(q.id), q.goal), on = v >= q.goal
          return <li key={q.id}><a href={q.href} className={on ? 'on' : ''}><span className="q-ico"><Icon name={q.icon} /></span><span className="q-t">{q.name}{q.goal > 1 && !on && <small>{v} из {q.goal}</small>}</span><i>{on && <Icon name="check" size={18} />}</i></a></li> })}</ul></section>
      <CourseToday />
    </div>
  </div>
}
