// Mimi drawn as SVG, so moods, clothes and accessories are just props.
// pose "desk": leaning on the table with her hands at her face; "cheer": arms up.
import { useId } from 'react'
import type { Mood, Slot } from '../lib/pet'

const HATS: Record<string, { fur: string; shade: string; line: string; face: string }> = {
  'hat-white': { fur: '#fffaf6', shade: '#f6e3dc', line: '#8a5a50', face: '#6b4038' },
  'hat-peach': { fur: '#ffd3a8', shade: '#f7b57e', line: '#94572f', face: '#6b4038' },
  'hat-grey': { fur: '#dcdce4', shade: '#bfc0cd', line: '#62606f', face: '#4b4857' },
  'hat-pink': { fur: '#ffd0de', shade: '#f8adc4', line: '#a34d69', face: '#8a3a56' },
  'hat-black': { fur: '#574a57', shade: '#43384a', line: '#2e2530', face: '#ffe3ec' },
}
const OUTFITS: Record<string, { main: string; shade: string; line: string }> = {
  'outfit-pink': { main: '#f7a3bd', shade: '#ee84a6', line: '#b04f72' },
  'outfit-lilac': { main: '#cdb4ee', shade: '#b596e0', line: '#7a5cab' },
  'outfit-mint': { main: '#aee0cc', shade: '#8accb3', line: '#4b8f78' },
  'outfit-berry': { main: '#f26d85', shade: '#dd5270', line: '#97304a' },
  'outfit-cream': { main: '#fff1e6', shade: '#f5dccb', line: '#a87862' },
}
const HAIR = '#a06a55', HAIR_D = '#7a4a3b', SKIN = '#ffe6d8', LINE = '#7a4a40'

function Eyes({ mood }: { mood: Mood }) {
  const closed = (x: number, up: boolean) => <path d={up ? `M${x - 13} 176 Q${x} 160 ${x + 13} 176` : `M${x - 13} 170 Q${x} 183 ${x + 13} 170`} fill="none" stroke={LINE} strokeWidth="4.5" strokeLinecap="round" />
  // Sad eyes sit lower, with lids and brows that fall to the outside.
  const open = (x: number, sad = false) => <g transform={sad ? 'translate(0 5)' : undefined}>
    <ellipse cx={x} cy="173" rx="12" ry="14" fill="#5b352d" />
    <ellipse cx={x} cy="180" rx="8.5" ry="6.5" fill="#b3786a" />
    <circle cx={x + 4} cy="167" r={sad ? 5.4 : 4.4} fill="#fff" /><circle cx={x - 4} cy="180" r={sad ? 3 : 2.2} fill="#fff" />
    {sad ? <g fill="none" stroke={LINE} strokeLinecap="round" transform={x > 150 ? 'translate(300 0) scale(-1 1)' : undefined}><path d="M100 173 Q108 158 129 159" strokeWidth="4" /><path d="M103 154 Q112 146 124 144" strokeWidth="3" /></g>
      : <path d={`M${x - 14} 166 Q${x} 153 ${x + 14} 166`} fill="none" stroke={LINE} strokeWidth="4" strokeLinecap="round" />}
  </g>
  if (mood === 'happy' || mood === 'joy') return <>{closed(116, true)}{closed(184, true)}</>
  if (mood === 'sleepy') return <>{closed(116, false)}{closed(184, false)}</>
  if (mood === 'wink') return <>{open(116)}{closed(184, true)}</>
  return <>{open(116, mood === 'sad')}{open(184, mood === 'sad')}</>
}
function Mouth({ mood }: { mood: Mood }) {
  const s = { fill: 'none', stroke: LINE, strokeWidth: 3.6, strokeLinecap: 'round' as const }
  if (mood === 'joy') return <><path d="M135 187 Q150 191 165 187 Q164 209 150 209 Q136 209 135 187Z" fill="#c9485f" stroke={LINE} strokeWidth="3" strokeLinejoin="round" /><path d="M141 203 Q150 197 159 203 Q155 208 150 208 Q145 208 141 203Z" fill="#ff9fb0" /></>
  if (mood === 'sad') return <path d="M143 203 Q146.500 198 150 201 Q153.500 204 157 200" {...s} />
  if (mood === 'sleepy') return <ellipse cx="150" cy="196" rx="4.5" ry="5" fill="#c9485f" stroke={LINE} strokeWidth="2.6" />
  if (mood === 'calm') return <path d="M142 192 Q150 198 158 192" {...s} />
  return <path d="M138 190 Q150 203 162 190" {...s} />
}

function HatAccessory({ id }: { id?: string }) {
  if (id === 'bow-pink' || id === 'bow-red') {
    const c = id === 'bow-red' ? ['#ee4d65', '#b92a44'] : ['#ff8fb1', '#d1577f']
    return <g transform="translate(212 78) rotate(18)" fill={c[0]} stroke={c[1]} strokeWidth="3" strokeLinejoin="round">
      <path d="M0 0 C-10 -20 -34 -22 -32 -2 C-32 18 -10 16 0 0Z" /><path d="M0 0 C10 -20 34 -22 32 -2 C32 18 10 16 0 0Z" /><circle r="7.5" /></g>
  }
  if (id === 'bow-flower') return <g transform="translate(212 78)" stroke="#d99a4a" strokeWidth="2">
    {[0, 72, 144, 216, 288].map(a => <ellipse key={a} cy="-13" rx="9" ry="12" fill="#fff" transform={`rotate(${a})`} />)}<circle r="8" fill="#ffcf5c" /></g>
  if (id === 'bow-star') return <path transform="translate(212 78) rotate(14)" d="M0 -22 L6.5 -7 L22 -6 L10 5 L14 20 L0 12 L-14 20 L-10 5 L-22 -6 L-6.5 -7Z" fill="#ffd35e" stroke="#d99a2b" strokeWidth="3" strokeLinejoin="round" />
  if (id === 'bow-crown') return <g transform="translate(150 44)" stroke="#c98a1c" strokeWidth="3" strokeLinejoin="round"><path d="M-32 14 L-36 -18 L-16 -2 L0 -26 L16 -2 L36 -18 L32 14Z" fill="#ffd35e" /><circle cy="4" r="4.5" fill="#ff7fa3" stroke="none" /></g>
  return null
}

export default function CatGirl({ mood = 'happy', wear = {}, pose = 'desk', className = '' }: { mood?: Mood; wear?: Partial<Record<Slot, string>>; pose?: 'desk' | 'cheer' | 'head'; className?: string }) {
  const id = useId()
  const hat = HATS[wear.hat || ''] || HATS['hat-white'], fit = OUTFITS[wear.outfit || ''] || OUTFITS['outfit-pink']
  const down = pose === 'desk' && (mood === 'sad' || mood === 'sleepy')
  const sleeve = { fill: fit.main, stroke: fit.line, strokeWidth: 3.5, strokeLinejoin: 'round' as const }
  const hand = { fill: SKIN, stroke: LINE, strokeWidth: 3 }
  return (
    <svg className={`catgirl ${mood} ${pose} ${className}`} viewBox={pose === 'head' ? '30 14 240 226' : '0 0 300 300'} role="img" aria-label="Мими, девочка в шапке-котике">
      <defs><clipPath id={id}><path d="M80 158 C80 104 220 104 220 158 C220 206 190 226 150 226 C110 226 80 206 80 158Z" /></clipPath></defs>
      <g className="cg-body">
        {/* hair behind */}
        {pose === 'head' ? <path d="M72 128 C54 160 60 188 46 214 C58 214 64 210 70 204 C70 216 66 224 60 232 C84 232 100 228 112 220 H188 C200 228 216 232 240 232 C234 224 230 216 230 204 C236 210 242 214 254 214 C240 188 246 160 228 128Z" fill={HAIR} stroke={HAIR_D} strokeWidth="3.5" strokeLinejoin="round" /> : <>
          <path d="M72 128 C46 162 62 194 44 222 C32 244 40 262 18 280 C32 288 46 286 56 278 C56 290 50 298 44 304 H256 C250 298 244 290 244 278 C254 286 268 288 282 280 C260 262 268 244 256 222 C238 194 254 162 228 128Z" fill={HAIR} stroke={HAIR_D} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M68 190 C74 222 54 240 58 272 M232 190 C226 222 246 240 242 272 M82 224 C84 250 72 266 76 292 M218 224 C216 250 228 266 224 292" fill="none" stroke={HAIR_D} strokeWidth="2.6" strokeLinecap="round" opacity=".55" /></>}
        {/* sweater */}
        {pose !== 'head' && <>
          <path d="M92 304 C90 252 114 226 150 226 C186 226 210 252 208 304Z" {...sleeve} />
          {wear.outfit === 'outfit-cream' && <path d="M150 282 C130 266 134 250 143 250 C148 250 150 255 150 257 C150 255 152 250 157 250 C166 250 170 266 150 282Z" fill="#f57c9d" />}
          {wear.outfit === 'outfit-berry' && [[122, 262], [178, 262], [150, 276], [134, 290], [166, 290]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="2.4" ry="3.6" fill="#ffe6a8" />)}
        </>}
        {pose === 'cheer' && <>
          <path d="M104 262 C66 250 42 214 36 182 C46 168 66 168 74 180 C82 208 100 226 124 236Z" {...sleeve} />
          <path d="M196 262 C234 250 258 214 264 182 C254 168 234 168 226 180 C218 208 200 226 176 236Z" {...sleeve} />
          <circle cx="53" cy="164" r="17" {...hand} /><circle cx="247" cy="164" r="17" {...hand} />
        </>}
        <g className="cg-head" transform={down ? 'translate(0 34)' : undefined}>
          {/* face */}
          <path d="M80 158 C80 104 220 104 220 158 C220 206 190 226 150 226 C110 226 80 206 80 158Z" fill={SKIN} stroke={LINE} strokeWidth="3.5" />
          <ellipse cx="98" cy="194" rx="14" ry="8.5" fill="#ffaebb" opacity=".85" /><ellipse cx="202" cy="194" rx="14" ry="8.5" fill="#ffaebb" opacity=".85" />
          <g className="cg-eyes"><Eyes mood={mood} /></g>
          <Mouth mood={mood} />
          {/* fringe and side locks */}
          <g clipPath={`url(#${id})`}>
            <path d="M74 98 H226 V142 C214 150 206 146 200 134 C196 152 180 156 168 136 C160 156 138 156 132 136 C122 156 104 154 100 136 C94 148 86 152 74 144Z" fill={HAIR} stroke={HAIR_D} strokeWidth="3" strokeLinejoin="round" />
          </g>
          <path d="M82 128 C68 156 72 196 82 222 C92 204 92 160 96 136Z" fill={HAIR} stroke={HAIR_D} strokeWidth="3" strokeLinejoin="round" />
          <path d="M218 128 C232 156 228 196 218 222 C208 204 208 160 204 136Z" fill={HAIR} stroke={HAIR_D} strokeWidth="3" strokeLinejoin="round" />
          {wear.extra === 'extra-glasses' && <g fill="#fff" fillOpacity=".22" stroke="#b4576f" strokeWidth="4"><circle cx="116" cy="173" r="22" /><circle cx="184" cy="173" r="22" /><path d="M138 171 Q150 164 162 171" fill="none" /></g>}
          {/* the hat */}
          <g stroke={hat.line} strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
            <path d="M76 74 C70 44 72 28 82 22 C98 26 116 40 126 52Z" fill={hat.fur} /><path d="M224 74 C230 44 228 28 218 22 C202 26 184 40 174 52Z" fill={hat.fur} />
            <path d="M86 62 C82 46 84 38 88 34 C98 38 106 46 112 52Z" fill="#ffb3c6" stroke="none" /><path d="M214 62 C218 46 216 38 212 34 C202 38 194 46 188 52Z" fill="#ffb3c6" stroke="none" />
            <path d="M64 124 C62 68 104 42 150 42 C196 42 238 68 236 124 C212 108 182 104 150 104 C118 104 88 108 64 124Z" fill={hat.fur} />
            <path d="M58 122 C82 102 116 96 150 96 C184 96 218 102 242 122 C250 130 244 142 234 138 C210 122 182 116 150 116 C118 116 90 122 66 138 C56 142 50 130 58 122Z" fill={hat.shade} />
          </g>
          <g fill="none" stroke={hat.face} strokeWidth="3.4" strokeLinecap="round">
            <path d="M116 78 Q122 71 128 78 M172 78 Q178 71 184 78 M142 82 Q146 87 150 82 Q154 87 158 82" />
          </g>
          <path d="M92 78 C100 62 118 54 134 51" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity={wear.hat === 'hat-black' ? .15 : .8} />
          <ellipse cx="108" cy="86" rx="8" ry="4.6" fill="#ffa5ba" /><ellipse cx="192" cy="86" rx="8" ry="4.6" fill="#ffa5ba" />
          {wear.extra === 'extra-headset' && <g stroke="#a34d69" strokeWidth="3.5" strokeLinejoin="round"><rect x="62" y="146" width="22" height="42" rx="11" fill="#ff8fb1" /><rect x="216" y="146" width="22" height="42" rx="11" fill="#ff8fb1" /><path d="M74 188 C78 210 104 214 122 210" fill="none" strokeLinecap="round" /><circle cx="126" cy="209" r="5.5" fill="#a34d69" /></g>}
          <HatAccessory id={wear.bow} />
        </g>
        {/* arms on the table */}
        {pose === 'desk' && !down && <>
          <path d="M84 304 C80 272 88 242 104 226 L134 238 C132 262 130 284 132 304Z" {...sleeve} /><path d="M216 304 C220 272 212 242 196 226 L166 238 C168 262 170 284 168 304Z" {...sleeve} />
          <path d="M100 228 C94 214 100 204 112 206 C124 208 138 220 136 234 C130 244 106 242 100 228Z" {...hand} /><path d="M200 228 C206 214 200 204 188 206 C176 208 162 220 164 234 C170 244 194 242 200 228Z" {...hand} />
        </>}
        {down && <>
          <path d="M46 304 C44 268 74 250 112 252 C140 254 152 266 150 304Z" {...sleeve} /><path d="M254 304 C256 268 226 250 188 252 C160 254 148 266 150 304Z" {...sleeve} />
          <ellipse cx="138" cy="272" rx="15" ry="12" {...hand} /><ellipse cx="164" cy="272" rx="15" ry="12" {...hand} />
        </>}
      </g>
      {mood === 'joy' && pose !== 'head' && <g className="cg-hearts" fill="#f4769a"><path d="M24 96 c-14 -11 -10 -22 -3 -21 c3 0 4 3 4 5 c0 -2 2 -5 5 -5 c7 0 9 11 -6 21z" /><path d="M276 84 c-14 -11 -10 -22 -3 -21 c3 0 4 3 4 5 c0 -2 2 -5 5 -5 c7 0 9 11 -6 21z" /><path d="M42 48 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#ffcf5c" /><path d="M262 126 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#ffcf5c" /></g>}
      {mood === 'sleepy' && <g className="cg-zzz" fill="#b27a9c" fontWeight="800" fontFamily="inherit"><text x="238" y="96" fontSize="22">z</text><text x="254" y="72" fontSize="28">z</text><text x="272" y="42" fontSize="34">z</text></g>}
    </svg>
  )
}

/** The small grey-and-white cat that sleeps next to her. */
export function Kitty({ className = '' }: { className?: string }) {
  const s = { stroke: '#8a6a68', strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  return <svg className={'kitty ' + className} viewBox="0 0 160 100" aria-hidden="true">
    <path d="M62 92 C58 54 92 38 122 46 C150 54 158 78 150 94Z" fill="#fff" {...s} /><path d="M100 44 C132 40 154 62 152 84 C134 84 108 72 100 44Z" fill="#b9b4bf" />
    <path d="M150 92 C160 78 156 60 146 62" fill="none" {...s} />
    <path d="M18 46 L20 20 L40 34 M88 46 L86 20 L66 34" fill="#fff" {...s} /><path d="M66 34 L86 20 L88 46Z" fill="#b9b4bf" {...s} />
    <path d="M12 64 C10 40 34 30 53 30 C72 30 96 40 94 64 C94 86 74 94 53 94 C32 94 12 86 12 64Z" fill="#fff" {...s} />
    <path d="M56 31 C76 32 93 42 92 62 C78 62 62 50 56 31Z" fill="#b9b4bf" />
    <path d="M28 62 Q34 68 40 62 M66 62 Q72 68 78 62 M47 71 Q50 75 53 71 Q56 75 59 71" fill="none" {...s} /><ellipse cx="26" cy="73" rx="6" ry="3.6" fill="#ffb3c6" /><ellipse cx="80" cy="73" rx="6" ry="3.6" fill="#ffb3c6" />
  </svg>
}
