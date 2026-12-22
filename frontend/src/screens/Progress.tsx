import { useState } from 'react'
import { Store } from '../lib/store'
import { addDays, bestStreak, dayKey, pet, streak } from '../lib/pet'
import Icon from '../components/Icon'
import { sections } from './Lessons'
import { useProgress } from './Home'

const SKILLS = [['vocab', 'Лексика', '#e8638c'], ['grammar', 'Грамматика', '#b58ad6'], ['roleplay', 'Чаты с клиентами', '#f4b266'], ['interview', 'Собеседование', '#7fc4ac']] as const
const TIPS = ['Используйте сегодня 3 новых слова: напишите с ними по одному предложению.', 'Проговаривайте фразы вслух: так они быстрее запоминаются.', 'Учите фразы целиком, а не по одному слову.', 'Повторите перед сном 5 слов, которые дались труднее всего.', 'Ответьте на один вопрос интервью вслух, без подсказки.']

export default function Progress() {
  useProgress()
  const [range, setRange] = useState(7)
  const { days } = pet(), sec = sections() as Record<string, { p: number }>
  const n = range || 3650
  const from = dayKey(addDays(1 - n)), inRange = Object.entries(days).filter(([k]) => k >= from)
  const xp = inRange.reduce((a, [, d]) => a + d.xp, 0), lessons = inRange.reduce((a, [, d]) => a + d.done, 0)
  const last = Array.from({ length: range === 7 ? 7 : 30 }, (_, i) => { const d = addDays(i + 1 - (range === 7 ? 7 : 30)); return { d, xp: days[dayKey(d)]?.xp || 0 } })
  const top = Math.max(50, ...last.map(x => x.xp))
  const avg = Math.round(SKILLS.reduce((a, [k]) => a + sec[k].p, 0) / SKILLS.length)
  const week = Array.from({ length: 7 }, (_, i) => days[dayKey(addDays(-i))]?.done || 0).reduce((a, b) => a + b, 0)
  const C = 2 * Math.PI * 50, arc = C / SKILLS.length
  return <>
    <h1 className="script">Your Progress <span className="hrt">♡</span></h1>
    <div className="seg" role="group" aria-label="Период">{([[7, 'Неделя'], [30, 'Месяц'], [0, 'Всё время']] as const).map(([v, l]) => <button key={v} className={range === v ? 'on' : ''} aria-pressed={range === v} onClick={() => setRange(v)}>{l}</button>)}</div>
    <div className="tri">
      <div className="card"><span className="fire"><Icon name="flame" fill size={28} /></span><b>{streak()}</b><small>дней подряд<br />рекорд: {bestStreak()}</small></div>
      <div className="card"><Icon name="book" size={28} /><b>{lessons}</b><small>уроков пройдено</small></div>
      <div className="card"><Icon name="heart" size={28} /><b>{xp}</b><small>XP заработано</small></div>
    </div>
    <div className="two">
      <section className="card"><h3>Цель недели</h3><p className="muted">Пройти 10 уроков за 7 дней</p><div className="goal"><span className="bar"><i style={{ width: Math.min(100, week * 10) + '%' }} /></span><b>{week} / 10</b></div>
        <h3 style={{ marginTop: 22 }}>XP по дням</h3>
        <div className="xpbars" role="img" aria-label={`XP за последние ${last.length} дней: ${last.map(x => x.xp).join(', ')}`}>{last.map(({ d, xp }, i) => <div key={i} title={`${d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}: ${xp} XP`}><i style={{ height: xp ? Math.max(8, xp / top * 100) + '%' : 4 }} className={xp ? 'on' : ''} />{(last.length === 7 || i % 7 === 1) && <small>{last.length === 7 ? d.toLocaleDateString('ru-RU', { weekday: 'short' }) : d.getDate()}</small>}</div>)}</div></section>
      <section className="card"><h3>Навыки</h3><div className="skills">
        <svg viewBox="0 0 130 130" role="img" aria-label={`Курс пройден на ${avg}%`}>{SKILLS.map(([k, , c], i) => <g key={k} fill="none" strokeWidth="14" transform={`rotate(${i * 90 - 90} 65 65)`}><circle cx="65" cy="65" r="50" stroke={c} opacity=".2" strokeDasharray={`${arc - 3} ${C}`} /><circle cx="65" cy="65" r="50" stroke={c} strokeDasharray={`${(arc - 3) * sec[k].p / 100} ${C}`} /></g>)}<text x="65" y="68" textAnchor="middle" fontSize="24" fontWeight="800" fill="currentColor">{avg}%</text><text x="65" y="83" textAnchor="middle" fontSize="10" fill="currentColor">курса</text></svg>
        <ul>{SKILLS.map(([k, name, c]) => <li key={k}><i style={{ background: c }} />{name}<b>{sec[k].p}%</b></li>)}</ul></div>
        <p className="muted">Экзамен: {Store.data.exams?.length ? `лучший результат ${sec.exam.p} из 100` : 'ещё не сдавали'}</p></section>
    </div>
    <div className="card tipday"><span>💡</span><div><h3>Совет дня <span className="hrt">♡</span></h3><p>{TIPS[new Date().getDate() % TIPS.length]}</p></div></div>
  </>
}
