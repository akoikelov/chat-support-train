import { useState } from 'react'
import { CATALOG, buy, coins, isOn, mood, owns, toggleItem, type Item } from '../lib/pet'
import { usePetUi } from '../components/Overlays'
import Scene from '../components/Scene'
import { useProgress } from './Home'

const TABS: [Item['kind'], string][] = [['hat', 'Шапочки'], ['bow', 'Украшения'], ['outfit', 'Одежда'], ['extra', 'Аксессуары'], ['room', 'Комната']]

export default function Rewards() {
  useProgress(); usePetUi()
  const [tab, setTab] = useState<Item['kind']>('hat')
  const have = coins()
  function label(i: Item) {
    if (owns(i)) return isOn(i) ? (i.kind === 'room' ? 'Стоит в комнате' : 'Надето') : i.kind === 'room' ? 'Поставить' : 'Надеть'
    if (i.streak) return `${i.streak} ${i.streak < 5 ? 'дня' : 'дней'} подряд`
    if (i.words) return `${i.words} слов`
    return `${i.price} XP`
  }
  return <>
    <h1 className="script">Mimi's Room <span className="hrt">♡</span></h1>
    <p className="sub">Занимайтесь и наряжайте Мими. Подарки за слова и серии дней открываются сами и остаются навсегда.</p>
    <div className="wardrobe">
      <div className="ward-view"><Scene mood={mood()} /><div className="card purse"><b>{have} XP</b><small>можно потратить</small></div></div>
      <div>
        <div className="seg wrap" role="group" aria-label="Раздел">{TABS.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}</div>
        <div className="shop">{CATALOG.filter(i => i.kind === tab).map(i => {
          const mine = owns(i), poor = !mine && (i.price === undefined || have < i.price)
          return <button key={i.id} className={'good-item' + (mine ? ' mine' : '') + (isOn(i) && mine ? ' on' : '')} disabled={poor} onClick={() => mine ? toggleItem(i) : buy(i)}>
            <span>{i.icon}</span><b>{i.name}</b><small>{label(i)}</small></button> })}</div>
      </div>
    </div>
  </>
}
