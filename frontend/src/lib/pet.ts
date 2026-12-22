// Mimi, the cat-hat girl who studies together with the learner. She earns XP
// from what the trainer reports (see petEvent), spends it on clothes and room
// things, and reacts to answers. Everything lives in the shared progress object
// (Store.data.pet), so it syncs between devices like the rest of the progress.
// Rule of the design: nothing is ever taken away for a missed day.
import { Store } from './store'

export type Mood = 'happy' | 'joy' | 'wink' | 'calm' | 'sad' | 'sleepy'
export type Slot = 'hat' | 'bow' | 'outfit' | 'extra'
export type Item = {
  id: string; name: string; icon: string; kind: Slot | 'room'
  price?: number            // bought with XP
  streak?: number           // opens by itself after N days in a row
  words?: number            // opens by itself after N learned words
}
type Day = { xp: number; words: number; listen: number; speak: number; grammar: number; done: number; keys?: Record<string, 1>; quests?: Record<string, 1> }
type Pet = { xp: number; spent: number; owned: Record<string, 1>; wear: Partial<Record<Slot, string>>; room: Record<string, 1>; days: Record<string, Day>; got: Record<string, 1>; missSeen?: string }

export const CATALOG: Item[] = [
  { id: 'hat-white', name: 'Белый котик', icon: '🐱', kind: 'hat', price: 0 },
  { id: 'hat-peach', name: 'Рыжий котик', icon: '🧡', kind: 'hat', price: 120 },
  { id: 'hat-grey', name: 'Серый котик', icon: '🩶', kind: 'hat', price: 180 },
  { id: 'hat-pink', name: 'Розовый котик', icon: '🌸', kind: 'hat', streak: 3 },
  { id: 'hat-black', name: 'Чёрный котик', icon: '🖤', kind: 'hat', streak: 14 },
  { id: 'bow-pink', name: 'Розовый бантик', icon: '🎀', kind: 'bow', words: 10 },
  { id: 'bow-red', name: 'Красный бантик', icon: '❤️', kind: 'bow', price: 60 },
  { id: 'bow-flower', name: 'Цветочек', icon: '🌼', kind: 'bow', words: 30 },
  { id: 'bow-star', name: 'Звёздочка', icon: '⭐', kind: 'bow', words: 60 },
  { id: 'bow-crown', name: 'Корона', icon: '👑', kind: 'bow', words: 120 },
  { id: 'outfit-pink', name: 'Розовый свитер', icon: '🩷', kind: 'outfit', price: 0 },
  { id: 'outfit-lilac', name: 'Сиреневый свитер', icon: '💜', kind: 'outfit', price: 100 },
  { id: 'outfit-mint', name: 'Мятный свитер', icon: '💚', kind: 'outfit', price: 100 },
  { id: 'outfit-berry', name: 'Клубничный свитер', icon: '🍓', kind: 'outfit', streak: 7 },
  { id: 'outfit-cream', name: 'Свитер с сердцем', icon: '🤍', kind: 'outfit', streak: 28 },
  { id: 'extra-headset', name: 'Гарнитура агента', icon: '🎧', kind: 'extra', price: 150 },
  { id: 'extra-glasses', name: 'Круглые очки', icon: '👓', kind: 'extra', price: 90 },
  { id: 'room-plant', name: 'Растение', icon: '🪴', kind: 'room', price: 40 },
  { id: 'room-lamp', name: 'Лампа', icon: '💡', kind: 'room', price: 60 },
  { id: 'room-tulips', name: 'Тюльпаны', icon: '🌷', kind: 'room', price: 80 },
  { id: 'room-lights', name: 'Гирлянда', icon: '✨', kind: 'room', price: 110 },
  { id: 'room-bear', name: 'Мишка', icon: '🧸', kind: 'room', price: 140 },
  { id: 'room-books', name: 'Полка с книгами', icon: '📚', kind: 'room', price: 170 },
  { id: 'room-cat', name: 'Котик-друг', icon: '🐈', kind: 'room', price: 0 },
]
const byId = (id: string) => CATALOG.find(i => i.id === id)

export const QUESTS = [
  { id: 'words', icon: 'book', name: 'Новые слова', goal: 5, href: '#/vocab' },
  { id: 'listen', icon: 'headphones', name: 'Послушать фразы', goal: 5, href: '#/phrases' },
  { id: 'speak', icon: 'chat', name: 'Ответить клиенту или на интервью', goal: 1, href: '#/roleplay' },
  { id: 'grammar', icon: 'pencil', name: 'Грамматика', goal: 1, href: '#/grammar' },
] as const
export type QuestId = typeof QUESTS[number]['id']

const pad = (n: number) => String(n).padStart(2, '0')
/** Local calendar day, so a streak follows the learner's own midnight. */
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const addDays = (n: number, from = new Date()) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + n)
const emptyDay = (): Day => ({ xp: 0, words: 0, listen: 0, speak: 0, grammar: 0, done: 0 })
const wordsKnown = () => Object.keys(Store.data.known || {}).length

/** The saved state with defaults filled in. Does not write anything by itself. */
export function pet(): Pet {
  const p = (Store.data.pet ||= {}) as Pet
  p.xp ??= wordsKnown() * 2 // words learned before Mimi moved in count too
  p.spent ??= 0
  p.owned ??= {}
  p.wear ??= { hat: 'hat-white', outfit: 'outfit-pink' }
  p.room ??= { 'room-cat': 1 }
  p.days ??= {}
  // Gifts already announced. Words learned before Mimi moved in open theirs quietly.
  p.got ??= Object.fromEntries(CATALOG.filter(i => i.words && wordsKnown() >= i.words).map(i => [i.id, 1 as const]))
  return p
}
export const today = (): Day => pet().days[dayKey()] || emptyDay()
export const coins = () => pet().xp - pet().spent

export function streak(): number {
  const { days } = pet()
  let n = 0, i = days[dayKey()]?.xp ? 0 : -1 // today still open: count up to yesterday
  while (days[dayKey(addDays(i))]?.xp) { n++; i-- }
  return n
}
export function bestStreak(): number {
  const { days } = pet()
  let best = 0
  for (const k of Object.keys(days)) {
    if (!days[k].xp) continue
    const [y, m, d] = k.split('-').map(Number)
    let n = 0
    while (days[dayKey(new Date(y, m - 1, d - n))]?.xp) n++
    best = Math.max(best, n)
  }
  return best
}
/** Days since the last study day; null for somebody who has not started. */
export function daysAway(): number | null {
  const keys = Object.keys(pet().days).filter(k => pet().days[k].xp).sort()
  if (!keys.length) return null
  const [y, m, d] = keys[keys.length - 1].split('-').map(Number)
  return Math.round((addDays(0).getTime() - new Date(y, m - 1, d).getTime()) / 86400000)
}

export const owns = (it: Item) =>
  it.price === 0 || !!pet().owned[it.id]
  || (it.streak !== undefined && bestStreak() >= it.streak)
  || (it.words !== undefined && wordsKnown() >= it.words)

export function mood(): Mood {
  const away = daysAway()
  if (away !== null && away >= 5) return 'sleepy'
  if (away !== null && away >= 2) return 'sad'
  return questsDone() === QUESTS.length ? 'joy' : 'happy'
}
export const questValue = (id: QuestId) => today()[id]
export const questsDone = () => QUESTS.filter(q => questValue(q.id) >= q.goal).length

/** What she says on the home screen: simple English plus a Russian line. */
export function greeting(name?: string | null): [string, string] {
  const away = daysAway(), hi = name ? `Hi, ${name}!` : 'Hi!'
  if (away === null) return [`${hi} I'm Mimi!`, 'Я Мими. Давай учить английский вместе!']
  if (away >= 5) return ['Zzz... Oh, hi!', 'Я задремала над учебником. Позанимаемся?']
  if (away >= 2) return ['I missed you!', 'Я скучала! Начнём с чего-нибудь короткого?']
  if (questsDone() === QUESTS.length) return ["I'm so proud of you!", 'На сегодня всё готово. Можно отдыхать!']
  if (away === 0) return ["You're doing great!", `Сегодня уже +${today().xp} XP. Продолжим?`]
  return [hi, "Ready for today's English adventure?"]
}

// ---------- What the UI shows: short bubbles and the reward window ----------
export type Bubble = { id: number; mood: Mood; en: string; ru: string; xp?: number }
export type Reward = { title: string; text: string; xp: number; items: Item[] }
export const ui = { bubble: null as Bubble | null, rewards: [] as Reward[], version: 0 }
const subs = new Set<() => void>()
export const subscribeUi = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
const emit = () => { ui.version++; subs.forEach(f => f()) }
let seq = 0, hideTimer: number | undefined
function say(m: Mood, en: string, ru: string, xp = 0) {
  ui.bubble = { id: ++seq, mood: m, en, ru, xp: xp || undefined }
  clearTimeout(hideTimer)
  hideTimer = window.setTimeout(() => { ui.bubble = null; emit() }, 3800)
  emit()
}
export function closeBubble() { clearTimeout(hideTimer); ui.bubble = null; emit() }
export function closeReward() { ui.rewards.shift(); emit() }

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]
const YAY: [string, string][] = [["Yay! You're so smart!", 'Ура! Ты такая умница!'], ['Great answer!', 'Отличный ответ!'], ['You did it!', 'Получилось!'], ['Perfect!', 'Идеально!']]
const OOPS: [string, string][] = [["It's okay! Let's try again together!", 'Ничего страшного! Попробуем ещё раз вместе!'], ['Almost! You can do it!', 'Почти! У тебя получится!'], ['Mistakes help us learn!', 'На ошибках мы учимся!']]

// ---------- Events from the trainer ----------
/** Exercises that end with a result: event name -> [what was finished, which daily goal it feeds]. */
const LESSONS: Record<string, [string, QuestId | null]> = {
  'vocab.quiz': ['Круг перевода пройден', null], 'phrases.practice': ['Тренировка фраз закончена', null],
  'grammar.check': ['Тема по грамматике пройдена', 'grammar'], 'tools.quiz': ['Квиз по программам пройден', null],
  'roleplay.finish': ['Чат с клиентом завершён', 'speak'], 'helpdesk.ticket': ['Тикет разобран', 'speak'], 'shift.finish': ['Смена закончена', 'speak'], 'interview.mock': ['Мок-интервью пройдено', 'speak'],
  'exam.finish': ['Экзамен сдан', null],
}

export function petEvent(name: string, props: Record<string, any> = {}) {
  const isLesson = name in LESSONS
  if (!isLesson && !['pet.word', 'pet.listen', 'pet.answer', 'interview.answer', 'typing.test', 'plan.task'].includes(name)) return
  if (name === 'plan.task' && !props.v) return

  const p = pet()
  const wasAway = daysAway()
  const key = dayKey()
  const day = (p.days[key] ||= emptyDay())
  day.keys ||= {}; day.quests ||= {}
  // Only today needs the list of what was already paid for.
  for (const k in p.days) if (k !== key) { delete p.days[k].keys; delete p.days[k].quests }

  /** XP once a day for the same thing, so repeating is fine but not a way to farm. */
  const once = (k: string, xp: number, again = 0) => { const v = day.keys![k] ? again : xp; day.keys![k] = 1; return v }
  let gain = 0
  let reward: Reward | null = null

  if (isLesson) {
    const score = Number(props.score ?? props.total ?? 0)
    const [title, quest] = LESSONS[name]
    const id = `${name}:${props.id ?? props.topic ?? props.sec ?? ''}`
    const good = score >= 60
    gain = once(id + (good ? ':ok' : ''), name === 'exam.finish' ? (good ? 150 : 60) : good ? 50 : 10, 5)
    day.done++
    if (quest) day[quest]++
    if (good) reward = { title: 'Great job!', text: `${title}: ${score}${name === 'exam.finish' ? ' из 100' : '%'}`, xp: gain, items: [] }
    else say('calm', ...pick(OOPS), gain)
  } else if (name === 'pet.word') {
    if (!day.keys['w:' + props.w]) day.words++
    gain = once('w:' + props.w, 2)
    if (gain) say('wink', 'Nice! You learned a new word!', `Новое слово: ${props.w}`, gain)
  } else if (name === 'pet.listen') {
    if (!day.keys['l:' + props.t]) day.listen++
    gain = once('l:' + props.t, 1)
  } else if (name === 'interview.answer') {
    const good = Number(props.score) >= 60
    gain = once('i:' + props.q, 10, 1); day.speak++
    say(good ? 'joy' : 'calm', ...pick(good ? YAY : OOPS), gain)
  } else if (name === 'typing.test') {
    gain = once('typing', 15, 2)
    say('joy', 'So fast!', `${props.wpm} слов в минуту`, gain)
  } else if (name === 'plan.task') {
    gain = once('plan:' + props.k, 5)
    if (gain) say('happy', 'One more done!', 'Ещё одно задание готово!', gain)
  } else {
    say(props.ok ? 'joy' : 'calm', ...pick(props.ok ? YAY : OOPS)) // an answer inside an exercise
  }

  for (const q of QUESTS) if (day[q.id] >= q.goal && !day.quests[q.id]) {
    day.quests[q.id] = 1; gain += 10
    if (Object.keys(day.quests).length === QUESTS.length) {
      gain += 30
      reward = { title: 'Amazing!', text: 'Все задания на сегодня выполнены!', xp: (reward?.xp || 0) + 40, items: [] }
    } else if (reward) reward.xp += 10
    else say('joy', 'Daily goal done!', `Цель дня готова: ${q.name}`, 10)
  }
  if (gain) { p.xp += gain; day.xp += gain }

  const fresh = CATALOG.filter(i => (i.words || i.streak) && !p.got[i.id] && owns(i))
  fresh.forEach(i => { p.got[i.id] = 1 })
  if (fresh.length) reward = { title: reward?.title || 'A gift for you!', text: reward?.text || (fresh[0].words ? `Выучено слов: ${wordsKnown()}` : `Дней подряд: ${streak()}`), xp: reward?.xp || 0, items: fresh }
  if (reward) { ui.bubble = null; ui.rewards.push(reward) }
  else if (wasAway !== null && wasAway >= 2 && day.xp) say('joy', "You're back! I'm so happy!", 'С возвращением! Я так рада!', gain)
  if (gain || isLesson || name !== 'pet.answer') Store.save()
  emit()
}

// ---------- Shop ----------
export function buy(it: Item): boolean {
  const p = pet()
  if (it.price === undefined || owns(it) || coins() < it.price) return false
  p.spent += it.price; p.owned[it.id] = 1
  if (it.kind === 'room') p.room[it.id] = 1; else p.wear[it.kind] = it.id
  Store.save()
  say('joy', 'I love it! Thank you!', `${it.name}: теперь это наше!`)
  return true
}
/** Put on / take off, or place / put away for room things. Hat and sweater can only be swapped. */
export function toggleItem(it: Item) {
  const p = pet()
  if (!owns(it)) return
  if (it.kind === 'room') { if (p.room[it.id]) delete p.room[it.id]; else p.room[it.id] = 1 }
  else if (p.wear[it.kind] !== it.id) p.wear[it.kind] = it.id
  else if (it.kind === 'bow' || it.kind === 'extra') delete p.wear[it.kind]
  Store.save(); emit()
}
export const isOn = (it: Item) => it.kind === 'room' ? !!pet().room[it.id] : pet().wear[it.kind] === it.id
export const itemById = byId

/** The "I miss you" screen: at most once a day, and only after a missed day. */
export const shouldMiss = () => (daysAway() ?? 0) >= 2 && pet().missSeen !== dayKey()
export function missSeen() { pet().missSeen = dayKey(); Store.save(); emit() }
