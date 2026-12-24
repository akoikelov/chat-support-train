// Pictures for the comics. Two sources:
// 1. src/comics/c01.png … c14.png: a whole page drawn for one comic (comics/prompts.md), a 2×3 grid of
//    square frames: 5 panels and a decoration. If the file is there, the comic uses it.
// 2. src/comics/art/*.webp: the heroine in different poses, cut out of the owner's pictures. Used until a page is drawn.
import type { CSSProperties, ReactNode } from 'react'

export type Bg = 'day' | 'evening' | 'night' | 'home'
export type Side = 'left' | 'right'

const urls = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k.replace(/^.*\/|\.\w+$/g, '').toLowerCase(), v]))
const ART = urls(import.meta.glob<string>('../comics/art/*.webp', { eager: true, query: '?url', import: 'default' }))
const PAGES = urls(import.meta.glob<string>('../comics/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp}', { eager: true, query: '?url', import: 'default' }))

/** The drawn page of comic number n (from 1), if it has been added. */
export const pageOf = (n: number): string | undefined => PAGES['c' + String(n).padStart(2, '0')]

// Side the pose was drawn for (its cut edge goes to the edge of the frame), width in % of the frame, wide = the words go above her.
const POSES: Record<string, { side?: Side; w: number; wide?: boolean }> = {
  phones: { side: 'left', w: 54 }, smile: { side: 'left', w: 50 }, look: { side: 'left', w: 50 }, work: { side: 'left', w: 56 }, oops: { side: 'left', w: 54 }, cosy: { side: 'left', w: 52 }, mug: { side: 'left', w: 50 },
  shock: { side: 'right', w: 46 }, laugh: { side: 'right', w: 42 }, tired: { side: 'right', w: 45 }, agree: { side: 'right', w: 44 },
  heart: { side: 'left', w: 70, wide: true }, hug: { side: 'left', w: 68, wide: true }, plead: { side: 'left', w: 74, wide: true },
  cheer: { w: 88, wide: true }, // has words on it, so it is never mirrored
}
export const isWide = (art: string) => !!POSES[art]?.wide

export function Girl({ art, side }: { art: string; side: Side }) {
  const p = POSES[art] || POSES.look
  return <img className={'cx-girl' + (p.side && p.side !== side ? ' mirror' : '')} src={ART[art] || ART.look} alt="" draggable={false} />
}
export const girlWidth = (art: string) => `${(POSES[art] || POSES.look).w}%`

/** Frame i of a drawn page (a 2×3 grid). */
export function PageCut({ src, i }: { src: string; i: number }) {
  // 1.5% is trimmed on each side so that the gutters between frames do not show.
  const [x, y, w] = [i % 2 * 50 + 1.5, Math.floor(i / 2) * 100 / 3 + 1, 47]
  const k = 100 / w
  const style: CSSProperties = { width: `${k * 100}%`, left: `${-x * k}%`, top: `${-y * k * 1.5}%` }
  return <span className="cx-cut"><img src={src} alt="" loading="lazy" style={style} draggable={false} /></span>
}

/** The room behind the panel; it fills the whole frame. */
export function Backdrop({ bg }: { bg: Bg }) {
  const c = { day: ['#eeb1cd', '#b993d6', '#ffe0ee'], evening: ['#eba0a8', '#a67cc0', '#ffd2b8'], night: ['#5c4b88', '#3d3568', '#8a78b8'], home: ['#f7bfc6', '#dc9fc4', '#ffe9dc'] }[bg]
  const id = 'cx-' + bg
  return <span className="cx-bg"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
    <rect width="400" height="300" fill={`url(#${id})`} />
    <g fill={c[2]}>{[14, 62, 108, 158, 204, 250, 300, 346].map((x, i) => <rect key={x} x={x} y="0" width={[26, 34, 22, 30][i % 4]} height="236" opacity={[.16, .3, .22, .12][i % 4]} />)}<rect y="236" width="400" height="8" opacity=".5" /><rect y="244" width="400" height="56" opacity=".18" /></g>
    {bg === 'night' && <g><circle cx="330" cy="70" r="20" fill="#ffe9b0" /><g fill="#fff"><circle cx="70" cy="50" r="2.500" /><circle cx="150" cy="90" r="2" /><circle cx="250" cy="44" r="2.500" /><circle cx="286" cy="120" r="2" /></g></g>}
    {bg === 'evening' && <circle cx="320" cy="90" r="30" fill="#ffd9a0" opacity=".7" />}
  </svg></span>
}

/** Little comic effects next to her head, and the cat. */
export function Effects({ add, art }: { add: string[]; art: string }) {
  const E: Record<string, ReactNode> = {
    bang: <g key="b" fill="#ef4058" stroke="#fff" strokeWidth="2.500"><path d="M12 14l14 -4 -2 32 -8 2z" /><circle cx="21" cy="55" r="6" /><path d="M38 6l14 0 -6 32 -8 0z" /><circle cx="42" cy="50" r="6" /></g>,
    spark: <g key="s" fill="#ffd35e" stroke="#fff" strokeWidth="2"><path d="M26 6l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z" /><path d="M56 40l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" /></g>,
    love: <g key="l" fill="#f4567f" stroke="#fff" strokeWidth="2.500"><path d="M28 48 C-4 26 8 4 24 14 C27 16 28 20 28 20 C28 20 30 14 36 12 C54 8 56 30 28 48Z" /><path d="M58 62 C44 52 49 42 56 46 L58 49 L61 46 C69 43 71 54 58 62Z" /></g>,
    sweat: <path key="w" d="M34 12 C44 28 48 34 44 42 C40 50 28 50 24 42 C20 34 26 26 34 12Z" fill="#a9d8f7" stroke="#fff" strokeWidth="2.500" />,
  }
  const fx = add.find(a => E[a])
  return <>{fx && art !== 'cheer' && <svg className="cx-fx" viewBox="0 0 74 70" aria-hidden="true">{E[fx]}</svg>}{add.includes('cat') && art !== 'cheer' && <img className="cx-cat" src={ART.cat} alt="" draggable={false} />}</>
}
