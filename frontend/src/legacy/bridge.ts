// Connects the trainer screens (legacy/trainer.js, plain DOM + inline handlers)
// to the React app: content from the server becomes the globals they read,
// and their progress object is the shared Store that account.ts syncs.
import type { Content } from '../lib/content'
import { Store } from '../lib/store'
import { track } from '../lib/track'
import { Account } from '../lib/account'
import { petEvent } from '../lib/pet'
import { courseDay, courseGrammar, setCourseDay } from '../lib/plan'
import { wordArt } from '../lib/wordArt'
import { checkTranslation, model } from '../lib/checkTranslation'
// @ts-expect-error plain JS module without types
import { createTrainer } from './trainer.js'

type Trainer = { render(el: HTMLElement): void; stop(): void }
let trainer: Trainer | null = null

// Model answers are written for "Aikol"; show the learner's own name when it is in Latin letters.
function personalize(c: Content): Content {
  const name = (Account.user?.name || '').trim().split(/\s+/)[0]
  if (!/^[A-Za-z][A-Za-z-]{1,20}$/.test(name) || name === 'Aikol') return c
  return JSON.parse(JSON.stringify(c).replace(/Aikol/g, name))
}

// Every trainer event also reaches Mimi; the "pet." ones are only for her and are not sent to the server.
export function report(name: string, props: Record<string, unknown> = {}) {
  if (!name.startsWith('pet.')) track(name, props)
  petEvent(name, props)
}

export function installContent(c: Content) {
  Object.assign(window as any, personalize(c))
  trainer = createTrainer({ store: Store, track: report, wordArt, checkTranslation, model, course: { day: courseDay, grammar: courseGrammar, setDay: setCourseDay } }) as Trainer
}

export function renderTrainer(el: HTMLElement) { trainer?.render(el) }
export function stopTrainer() { trainer?.stop() }
