// Mimi's room: wall, window, table and the things bought for it.
import type { ReactNode } from 'react'
import { pet, type Mood } from '../lib/pet'
import CatGirl, { Kitty } from './CatGirl'

export default function Scene({ mood, children }: { mood: Mood; children?: ReactNode }) {
  const { room, wear } = pet()
  const dusk = mood === 'sad' || mood === 'sleepy'
  const line = { stroke: '#a8627a', strokeWidth: 1.6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  return (
    <div className={'scene' + (dusk ? ' dusk' : '')}>
      <svg className="scene-bg" viewBox="0 0 400 250" aria-hidden="true">
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#8f7196' : '#fbdbe5'} /><stop offset="1" stopColor={dusk ? '#c79ab3' : '#fdeaf0'} /></linearGradient>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#5b5688' : '#cfe4fb'} /><stop offset="1" stopColor={dusk ? '#8d7fae' : '#fdeef4'} /></linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#wall)" />
        {[30, 90, 150, 210, 270, 330, 390].map(x => <path key={x} d={`M${x} 0V214`} stroke="#fff" strokeWidth="12" opacity={dusk ? .05 : .28} />)}
        {/* window */}
        <g><rect x="236" y="26" width="112" height="124" rx="10" fill="url(#sky)" stroke={dusk ? '#d9b3c6' : '#fff'} strokeWidth="7" />
          {dusk ? <><circle cx="318" cy="56" r="11" fill="#ffe9b8" />{[[256, 50], [280, 76], [306, 104], [262, 116]].map(([x, y]) => <path key={x} d={`M${x} ${y}l-4 12`} stroke="#c9d4f5" strokeWidth="2" strokeLinecap="round" opacity=".7" />)}</>
            : <g fill="#fff"><circle cx="262" cy="118" r="11" /><circle cx="277" cy="112" r="14" /><circle cx="293" cy="119" r="10" /></g>}
          <path d="M292 28V148M238 88H346" stroke={dusk ? '#d9b3c6' : '#fff'} strokeWidth="5" />
          <path d="M226 18H358M230 20c0 44-2 84-10 124 18 0 26-40 30-124M354 20c0 44 2 84 10 124-18 0-26-40-30-124" fill={dusk ? '#b57f9c' : '#f9b9cc'} stroke={dusk ? '#94627f' : '#ee9bb5'} strokeWidth="2" strokeLinejoin="round" /></g>
        {room['room-lights'] && <g><path d="M0 14Q50 40 100 16T200 16T300 14T400 16" fill="none" stroke="#c98aa0" strokeWidth="1.6" />{[24, 52, 80, 124, 152, 180, 224, 252, 280, 324, 352, 380].map((x, i) => <circle key={x} className="bulb" style={{ animationDelay: `${i % 4 * .4}s` }} cx={x} cy={[26, 29, 24, 10, 8, 11][i % 6] + 4} r="4.500" fill={['#ffd97a', '#ff9dbb', '#fff3c9'][i % 3]} />)}</g>}
        {room['room-books'] && <g {...line}><rect x="4" y="98" width="68" height="6" rx="2" fill="#d99aae" />{([[8, 30, '#f58aa8'], [18, 36, '#cdb4ee'], [28, 27, '#ffd97a'], [38, 34, '#aee0cc'], [48, 30, '#f9b9cc']] as const).map(([x, h, c]) => <rect key={x} x={x} y={98 - h} width="9" height={h} rx="1.500" fill={c} />)}</g>}
        {room['room-plant'] && <g {...line}><path d="M376 44C360 50 354 70 358 92M376 44C384 60 394 74 390 100M376 44C374 64 372 80 376 108" fill="none" stroke="#6fae8b" strokeWidth="3" />{[[362, 60], [356, 78], [360, 94], [384, 62], [392, 80], [388, 98], [374, 76], [377, 94], [374, 110]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="7" ry="4.500" fill="#94d0ac" stroke="#5e9c7a" transform={`rotate(${i % 2 ? 35 : -35} ${x} ${y})`} />)}<path d="M362 30h28l-4 18h-20z" fill="#fff4ee" /></g>}
        {/* table */}
        <rect y="212" width="400" height="38" fill={dusk ? '#dcb0c1' : '#fff6f2'} /><path d="M0 212H400" stroke={dusk ? '#b78399' : '#f3c5d2'} strokeWidth="3" />
        {room['room-lamp'] && <g {...line}>{dusk && <ellipse cx="30" cy="172" rx="58" ry="46" fill="#ffe7ad" opacity=".45" stroke="none" />}<path d="M30 162V208" strokeWidth="4" /><path d="M14 212c0-7 32-7 32 0z" fill="#f58aa8" /><path d="M18 126h24l12 38H6z" fill="#ffeec9" /></g>}
      </svg>
      <CatGirl mood={mood} wear={wear} pose="desk" className="scene-girl" />
      <svg className="scene-fg" viewBox="0 0 400 250" aria-hidden="true">
        {room['room-bear'] && <g {...line} transform="translate(318 226)"><circle cx="-13" cy="-48" r="7" fill="#e0ac85" /><circle cx="13" cy="-48" r="7" fill="#e0ac85" /><ellipse cy="-12" rx="19" ry="17" fill="#e8b892" /><circle cy="-36" r="18" fill="#e8b892" /><ellipse cy="-30" rx="8" ry="6" fill="#fff0e2" /><path d="M-7-39h.1M7-39h.1" strokeWidth="4.500" stroke="#6b4038" /><path d="M-3-31Q0-28 3-31" fill="none" stroke="#6b4038" /><path d="M0-17l-9-5v10zM0-17l9-5v10z" fill="#f58aa8" /></g>}
        {room['room-tulips'] && <g {...line} transform="translate(368 236)"><path d="M-3-24C-6-44-12-52-14-60M0-24V-68M3-24C6-44 12-52 15-58" fill="none" stroke="#7dba94" strokeWidth="3" />{[[-15, -64], [0, -74], [16, -62]].map(([x, y]) => <path key={x} d={`M${x} ${y + 10}c-11-2-10-14-8-20l5 5 3-7 3 7 5-5c2 6 3 18-8 20z`} fill="#ff9dbb" />)}<path d="M-12-28h24l-3 28h-18z" fill="#fff" /></g>}
      </svg>
      {room['room-cat'] && <Kitty className="scene-kitty" />}
      {children}
    </div>
  )
}
