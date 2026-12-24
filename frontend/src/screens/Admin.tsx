import { useEffect, useState } from 'react'
import { api, ApiError } from '../lib/api'

type Item = { id: number; kind: string; key: string; position: number; status: string; source: string; data: any; updated_at: string }
type List = { total: number; page: number; per_page: number; counts: Record<string, number>; kinds: Record<string, number>; items: Item[] }
const KINDS = ['vocab', 'phrases', 'grammar', 'interview', 'survival', 'upwork', 'roleplay', 'helpdesk', 'ticket', 'shift', 'shift_chat', 'comic', 'exam', 'plan', 'tools', 'feed_accounts', 'post']
const KIND_RU: Record<string, string> = { vocab: 'Лексика', phrases: 'Фразы', grammar: 'Грамматика', interview: 'Вопросы интервью', survival: 'Фразы-спасатели', upwork: 'Upwork', roleplay: 'Ролевые чаты', helpdesk: 'Хелпдеск: шаблоны и база знаний', ticket: 'Хелпдеск: тикеты', shift: 'Смена: уровни и фразы', shift_chat: 'Смена: чаты', comic: 'Комиксы', exam: 'Экзамен', plan: 'План', tools: 'Программы', feed_accounts: 'Аккаунты ленты', post: 'Посты ленты' }
const title = (i: Item) => (typeof i.data?.title === 'string' && i.data.title) || i.data?.subject || i.data?.topic || i.data?.q || i.data?.caption || (i.key === 'main' ? KIND_RU[i.kind] : i.key)

function Stats() {
  const [s, setS] = useState<any>(null)
  useEffect(() => { api.get('/admin/stats?days=30').then(setS).catch(() => setS({ error: true })) }, [])
  if (!s) return <p className="sub">Загружаю…</p>
  if (s.error) return <div className="badbox">Не удалось загрузить статистику.</div>
  return <>
    <div className="card">
      <div className="stat"><b>{s.users}</b><span>учеников всего</span></div>
      <div className="stat"><b>{s.new_users}</b><span>новых за 30 дней</span></div>
      <div className="stat"><b>{s.events}</b><span>действий за 30 дней</span></div>
      {Object.entries(s.retention).map(([k, v]: any) => <div className="stat" key={k}><b>{v.pct === null ? '—' : v.pct + '%'}</b><span>вернулись {k.toUpperCase()} ({v.returned}/{v.eligible})</span></div>)}
    </div>
    <div className="grid2">
      <div className="card"><h3>По дням</h3><table><thead><tr><th>День</th><th>Ученики</th><th>Действия</th></tr></thead><tbody>
        {s.daily.slice().reverse().map((d: any) => <tr key={d.day}><td>{d.day}</td><td>{d.users}</td><td>{d.events}</td></tr>)}</tbody></table></div>
      <div className="card"><h3>Частые действия</h3><table><tbody>{s.top.map((t: any) => <tr key={t.name}><td>{t.name}</td><td>{t.count}</td></tr>)}</tbody></table></div>
    </div>
    <div className="card"><h3>Результаты экзаменов</h3>{s.exams.length ? <table><thead><tr><th>Ученик</th><th>Баллы</th><th>Когда</th></tr></thead><tbody>
      {s.exams.map((e: any, i: number) => <tr key={i}><td>{e.user}</td><td>{e.total}/100</td><td>{new Date(e.at).toLocaleString('ru-RU')}</td></tr>)}</tbody></table> : <p className="kbd">Пока никто не сдавал экзамен.</p>}</div>
    <a className="btn" href="/api/v1/admin/events?format=csv" onClick={e => { e.preventDefault(); downloadCsv() }}>⬇️ Скачать все действия (CSV)</a>
  </>
}
async function downloadCsv() {
  const res = await fetch('/api/v1/admin/events?format=csv', { headers: { Authorization: 'Bearer ' + localStorage.getItem('cst.token') } })
  const a = document.createElement('a'); a.href = URL.createObjectURL(await res.blob()); a.download = 'events.csv'; a.click()
}

function Editor({ item, onDone }: { item: Partial<Item>; onDone: () => void }) {
  const [kind, setKind] = useState(item.kind || 'post')
  const [key, setKey] = useState(item.key || '')
  const [position, setPosition] = useState(item.position ?? 0)
  const [json, setJson] = useState(JSON.stringify(item.data ?? {}, null, 2))
  const [err, setErr] = useState('')
  async function save(publish: boolean) {
    let data: any
    try { data = JSON.parse(json) } catch (e) { setErr('JSON с ошибкой: ' + (e as Error).message); return }
    try {
      const body = { content_item: { kind, key, position, data } }
      const r: Item = item.id ? await api.patch(`/admin/content_items/${item.id}`, body) : await api.post('/admin/content_items', body)
      if (publish && r.status !== 'published') await api.post(`/admin/content_items/${r.id}/publish`)
      onDone()
    } catch (e) {
      setErr(e instanceof ApiError ? Object.entries(e.body?.details || { ошибка: [e.message] }).map(([k, v]) => `${k}: ${(v as string[]).join(', ')}`).join('; ') : 'Нет связи с сервером')
    }
  }
  return <div className="card">
    <h3>{item.id ? `Редактирование: ${KIND_RU[kind]} / ${key}` : 'Новый элемент'}</h3>
    <div className="row">
      <select value={kind} onChange={e => setKind(e.target.value)} disabled={!!item.id}>{KINDS.map(k => <option key={k} value={k}>{KIND_RU[k]}</option>)}</select>
      <input type="text" value={key} onChange={e => setKey(e.target.value)} placeholder="ключ: латиница, цифры, - _" style={{ width: 220 }} disabled={!!item.id} />
      <label className="row" style={{ gap: 4 }}>Порядок <input type="text" value={position} onChange={e => setPosition(Number(e.target.value) || 0)} style={{ width: 70 }} /></label>
    </div>
    <textarea className="json" value={json} onChange={e => setJson(e.target.value)} rows={24} spellCheck={false} />
    {err && <div className="badbox">{err}</div>}
    <div className="row"><button className="btn primary" onClick={() => void save(true)}>Сохранить и опубликовать</button>
      <button className="btn" onClick={() => void save(false)}>Сохранить</button><button className="btn" onClick={onDone}>Отмена</button></div>
    <p className="kbd">Подсказка: откройте похожий существующий элемент и скопируйте его JSON как образец. Ученики видят изменения после обновления страницы.</p>
  </div>
}

export default function Admin() {
  const [tab, setTab] = useState<'content' | 'stats'>('content')
  const [kind, setKind] = useState('')
  const [q, setQ] = useState('')
  const [list, setList] = useState<List | null>(null)
  const [edit, setEdit] = useState<Partial<Item> | null>(null)
  const load = () => api.get<List>(`/admin/content_items?per_page=50${kind ? '&kind=' + kind : ''}${q ? '&q=' + encodeURIComponent(q) : ''}`).then(setList)
  useEffect(() => { void load() }, [kind, q])

  async function act(i: Item, a: 'publish' | 'reject' | 'delete') {
    if (a === 'delete') { if (!confirm(`Удалить ${i.key}?`)) return; await api.del(`/admin/content_items/${i.id}`) }
    else await api.post(`/admin/content_items/${i.id}/${a}`)
    void load()
  }

  return <>
    <h1>🛠 Админка</h1>
    <div className="tabs"><button className={'btn' + (tab === 'content' ? ' on' : '')} onClick={() => setTab('content')}>📚 Контент</button>
      <button className={'btn' + (tab === 'stats' ? ' on' : '')} onClick={() => setTab('stats')}>📊 Аналитика</button></div>
    {tab === 'stats' ? <Stats /> : edit ? <Editor item={edit} onDone={() => { setEdit(null); void load() }} /> : <>
      <div className="row" style={{ marginBottom: 12 }}>
        <select value={kind} onChange={e => setKind(e.target.value)}><option value="">Все виды ({list ? Object.values(list.kinds).reduce((a, b) => a + b, 0) : '…'})</option>
          {KINDS.map(k => <option key={k} value={k}>{KIND_RU[k]} ({list?.kinds[k] || 0})</option>)}</select>
        <input type="text" placeholder="Поиск по ключу" value={q} onChange={e => setQ(e.target.value)} style={{ width: 200 }} />
        <span className="spacer" />
        <button className="btn primary" onClick={() => setEdit({ kind: kind || 'post', data: {} })}>+ Добавить</button>
      </div>
      <div className="card">{list?.items.map(i => <div className="list-item" key={i.id}>
        <div style={{ flex: 1, minWidth: 0 }}><b>{title(i)}</b><div className="ru">{KIND_RU[i.kind]} · {i.key} · {i.source === 'seed' ? 'исходный' : 'изменён в админке'}</div></div>
        <span className={'tag ' + (i.status === 'published' ? 'ok' : i.status === 'draft' ? 'warn' : 'bad')}>{{ published: 'опубликован', draft: 'черновик', rejected: 'скрыт' }[i.status]}</span>
        <button className="btn small" onClick={() => setEdit(i)}>✏️</button>
        {i.status === 'published' ? <button className="btn small" onClick={() => void act(i, 'reject')}>Скрыть</button> : <button className="btn small" onClick={() => void act(i, 'publish')}>Опубликовать</button>}
        <button className="btn small" onClick={() => void act(i, 'delete')}>🗑</button>
      </div>)}{list && list.total > list.items.length && <p className="kbd">Показаны первые {list.items.length} из {list.total}. Уточните фильтр.</p>}</div>
    </>}
  </>
}
