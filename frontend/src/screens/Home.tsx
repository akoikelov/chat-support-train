import { useSyncExternalStore } from 'react'
import { Account } from '../lib/account'
import { Store } from '../lib/store'
import { addDays, coins, dayKey, greeting, mood, pet, streak } from '../lib/pet'
import { courseDay, dayExtras, dayPlan } from '../lib/plan'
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

/** Words, grammar and translation of this course day; in a second card, the day's other tasks (same ticks as on the plan screen). */
function TodayPlan() {
  const n = courseDay(), items = dayPlan(), extras = dayExtras(), S = Store.data
  if (n === null) return <section className="card"><h3>Today's Plan <span className="hrt">♡</span></h3><p>Каждый день — новые слова, грамматика и перевод на эту грамматику. План на 28 дней начнётся сегодня.</p><button className="btn primary" onClick={() => w.startPlan()}>Начать план ♡</button></section>
  return <><section className="card"><div className="card-h"><h3>Today's Plan <span className="hrt">♡</span></h3><a href="#/plan">День {n + 1} из 28</a></div>
    <ul className="quests">{items.map(q => { const tick = <i>{q.done && <Icon name="check" size={18} />}</i>
      return <li key={q.id} className={q.done ? 'on' : ''}><a href={q.href}><span className="q-ico"><Icon name={q.icon} /></span><span className="q-t">{q.name}<small>{q.sub}</small></span>{q.auto && tick}</a>
        {!q.auto && <button className="q-tick" aria-pressed={q.done} aria-label={'Отметить: ' + q.name} onClick={() => w.togglePlan(q.key, !q.done)}>{tick}</button>}</li> })}</ul></section>
    {extras.length > 0 && <section className="card"><h3>Ещё задания дня</h3><ul className="todo">{extras.map(({ key, text }) => { const on = !!S.plan?.[key]
      return <li key={key}><label className={on ? 'on' : ''}><input type="checkbox" checked={on} onChange={e => w.togglePlan(key, e.target.checked)} /><i>{on && <Icon name="check" size={16} />}</i><span>{text}</span></label></li> })}</ul></section>}</>
}

export default function Home() {
  useProgress(); usePetUi()
  const name = (Account.user?.name || '').trim().split(/\s+/)[0]
  const m = mood(), [en, ru] = greeting(name), s = streak(), items = dayPlan()
  const next = items.find(q => !q.done)
  return <div className="home">
    <div className="home-main">
      <Scene mood={m}><div className="say"><b className="script">{en} <span className="hrt">♡</span></b><span>{ru}</span></div></Scene>
      <section className="card streak"><div className="card-h"><h3><span className="fire"><Icon name="flame" fill size={24} /></span>{s ? `Дней подряд: ${s}` : 'Начнём серию сегодня?'}</h3><a className="coins" href="#/rewards">{coins()} XP</a></div><Week /></section>
      <a className="btn primary cta" href={next?.href || (items.length ? '#/feed' : '#/lessons')}>{items.length && !next ? 'Полистать ленту' : 'Продолжить учиться'} ♡</a>
    </div>
    <div className="home-side">
      <TodayPlan />
    </div>
  </div>
}
