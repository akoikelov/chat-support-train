import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Account } from './lib/account'
import { loadContent } from './lib/content'
import { track } from './lib/track'
import { MAIN, SECTIONS } from './lib/nav'
import { installContent, renderTrainer, stopTrainer } from './legacy/bridge'
import Login from './screens/Login'
import Profile from './screens/Profile'
import Admin from './screens/Admin'
import Home from './screens/Home'
import Lessons from './screens/Lessons'
import Comics from './screens/Comics'
import Progress from './screens/Progress'
import Rewards from './screens/Rewards'
import Overlays from './components/Overlays'
import CatGirl from './components/CatGirl'
import Icon from './components/Icon'
import { pet } from './lib/pet'

const isSection = (v: string) => SECTIONS.some(s => s[0] === v)

function useHash() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const f = () => setHash(location.hash)
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return hash
}

function useAccount() {
  return useSyncExternalStore(f => Account.subscribe(f), () => `${Account.user?.id}|${Account.user?.name}|${Account.status}`)
}

/** Mounts the trainer screens into a div and re-renders them on every route change. */
function TrainerView({ hash }: { hash: string }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => { if (ref.current) renderTrainer(ref.current) }, [hash])
  useEffect(() => () => stopTrainer(), [])
  return <main ref={ref} />
}

export default function App() {
  const hash = useHash()
  useAccount()
  const [ready, setReady] = useState(false)
  const [contentOk, setContentOk] = useState(false)

  useEffect(() => { void Account.init().finally(() => setReady(true)) }, [])
  const user = Account.user
  useEffect(() => {
    if (!user) return
    setContentOk(false)
    loadContent().then(c => { installContent(c); setContentOk(true) }).catch(() => setContentOk(false))
  }, [user?.id, user?.name])

  const route = (hash.replace(/^#\/?/, '') || 'home').split('/')
  const view = route[0]
  useEffect(() => { if (user) track('screen', { name: view, arg: route[1] || null }); window.scrollTo(0, 0) }, [hash, user?.id])

  if (!ready) return <div className="splash"><CatGirl mood="happy" pose="head" /></div>
  if (!user) return <Login />

  const status = { synced: 'Прогресс сохранён', saving: 'Сохраняю…', offline: 'Нет сети: сохраню позже', error: 'Не удалось сохранить прогресс', local: '' }[Account.status]
  const active = isSection(view) ? 'lessons' : MAIN.some(m => m[0] === view) ? view : view === 'admin' ? 'admin' : 'home'
  const screen = view === 'profile' ? <Profile />
    : view === 'admin' && user.role === 'admin' ? <Admin />
    : !contentOk ? <p className="sub">Загружаю материалы…</p>
    : view === 'lessons' ? <Lessons /> : view === 'comics' ? <Comics id={route[1]} /> : view === 'progress' ? <Progress /> : view === 'rewards' ? <Rewards /> : <Home />
  return (
    <div className="layout">
      <nav className="sidebar" aria-label="Разделы">
        <a className="brand" href="#/home"><CatGirl mood="happy" pose="head" wear={pet().wear} /><span><b className="script">Meow English ♡</b><small>для Chat Support</small></span></a>
        {MAIN.map(([id, icon, label]) => <a key={id} href={'#/' + id} className={active === id && !isSection(view) ? 'active' : ''}><Icon name={icon} size={21} />{label}</a>)}
        {user.role === 'admin' && <a href="#/admin" className={view === 'admin' ? 'active' : ''}><Icon name="sliders" size={21} />Админка</a>}
        <div className="nav-group">Уроки</div>
        {SECTIONS.map(([id, label]) => <a key={id} href={'#/' + id} className={'sec' + (view === id ? ' active' : '')}>{label}</a>)}
        <div className="sync">{status}</div>
      </nav>
      {isSection(view) && view !== 'comics' && contentOk ? <TrainerView hash={hash} /> : <main className={view === 'admin' ? 'wide' : ''}>{screen}</main>}
      <nav className="tabbar" aria-label="Главное меню">{MAIN.map(([id, icon, label]) => <a key={id} href={'#/' + id} className={active === id ? 'active' : ''} aria-current={active === id ? 'page' : undefined}><Icon name={icon} />{label}</a>)}</nav>
      <Overlays home={active === 'home' && contentOk} />
    </div>
  )
}
