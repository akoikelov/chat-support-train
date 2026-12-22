// Everything Mimi says on top of the screens: quick reactions, the reward
// window after a lesson, and the "I miss you" screen after a missed day.
import { useEffect, useSyncExternalStore } from 'react'
import { closeBubble, closeReward, missSeen, pet, shouldMiss, subscribeUi, daysAway, ui } from '../lib/pet'
import CatGirl from './CatGirl'
import Scene from './Scene'

export const usePetUi = () => useSyncExternalStore(subscribeUi, () => ui.version)

function Gift() {
  return <svg className="gift" viewBox="0 0 160 130" aria-hidden="true">
    <g stroke="#ffcf5c" strokeWidth="5" strokeLinecap="round"><path d="M14 66h12M22 32l10 7M138 32l-10 7M146 66h-12M22 100l10-6M138 100l-10-6" /></g>
    <g stroke="#c9577c" strokeWidth="3" strokeLinejoin="round"><rect x="46" y="62" width="68" height="54" rx="6" fill="#ffd9e4" /><rect x="40" y="46" width="80" height="20" rx="6" fill="#ffe7ee" /><path d="M72 46h16v70H72z" fill="#f27a9e" /><path d="M80 46C62 48 46 40 52 26c8-12 24 0 28 20zM80 46c18 2 34-6 28-20-8-12-24 0-28 20z" fill="#f58aa8" /></g>
  </svg>
}

export default function Overlays({ home }: { home: boolean }) {
  usePetUi()
  const r = ui.rewards[0], b = ui.bubble, miss = !r && home && shouldMiss()
  const open = !!r || miss
  useEffect(() => {
    if (!open) return
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { if (r) closeReward(); else missSeen() } }
    window.addEventListener('keydown', f)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', f); document.body.style.overflow = '' }
  }, [open, r])

  if (r) return (
    <div className="veil" role="dialog" aria-modal="true" aria-label={r.title}>
      <div className="confetti" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * .22}s` }}>{['♥', '✦', '♥', '✿'][i % 4]}</i>)}</div>
      <div className="reward">
        <CatGirl mood="joy" pose="cheer" wear={pet().wear} className="reward-girl" />
        <div className="reward-card">
          <h2 className="script">{r.title} <span className="hrt">♡</span></h2>
          <p>{r.text}</p>
          {r.xp > 0 && <p className="xp">+{r.xp} XP</p>}
          {r.items.length ? <div className="new-items">{r.items.map(i => <div key={i.id}><span>{i.icon}</span><b>{i.name}</b><small>новый подарок</small></div>)}</div> : <Gift />}
          <button className="btn primary block" autoFocus onClick={closeReward}>Забрать награду ♡</button>
          {r.items.length > 0 && <a className="btn block" href="#/rewards" onClick={closeReward}>Примерить</a>}
        </div>
      </div>
    </div>
  )
  if (miss) return (
    <div className="miss" role="dialog" aria-modal="true" aria-label="I miss you">
      <div className="miss-in">
        <Scene mood={(daysAway() ?? 0) >= 5 ? 'sleepy' : 'sad'} />
        <div className="miss-card"><h2 className="script">I missed you... <span className="hrt">♡</span></h2>
          <p>Let's do one short lesson together?</p><p className="ru">Я скучала! Сделаем вместе один короткий урок? Весь прогресс на месте.</p></div>
        <a className="btn primary block" href="#/vocab" onClick={missSeen}>Okay, let's go! ♡</a>
        <button className="btn block" onClick={missSeen}>Maybe later</button>
      </div>
    </div>
  )
  return <div className="bubble-live" aria-live="polite">{b && (
    <button key={b.id} className="bubble" onClick={closeBubble} title="Закрыть">
      <CatGirl mood={b.mood} pose="head" wear={pet().wear} />
      <span><b className="script">{b.en}</b><small>{b.ru}</small></span>{b.xp && <em>+{b.xp} XP</em>}
    </button>)}</div>
}
