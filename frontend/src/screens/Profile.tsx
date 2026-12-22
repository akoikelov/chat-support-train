import { useState } from 'react'
import { Account } from '../lib/account'
import { ApiError } from '../lib/api'
import { Store } from '../lib/store'

export default function Profile() {
  const u = Account.user!
  const [name, setName] = useState(u.name || '')
  const [cur, setCur] = useState('')
  const [pw, setPw] = useState('')
  const [rate, setRate] = useState<number>(Store.data.rate ?? 0.85)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const d = Store.data
  const exams: any[] = d.exams || []
  const best = exams.length ? Math.max(...exams.map(e => e.total)) : null

  async function saveName(e: React.FormEvent) {
    e.preventDefault()
    try { await Account.updateMe({ name }); setMsg({ ok: true, text: 'Имя сохранено.' }) } catch { setMsg({ ok: false, text: 'Не удалось сохранить имя.' }) }
  }
  async function savePw(e: React.FormEvent) {
    e.preventDefault()
    try { await Account.updateMe({ password: pw }, cur); setCur(''); setPw(''); setMsg({ ok: true, text: 'Пароль изменён. На других устройствах нужно войти заново.' }) } catch (err) {
      const wrong = err instanceof ApiError && err.body?.error === 'wrong_password'
      setMsg({ ok: false, text: wrong ? 'Текущий пароль неверный.' : 'Новый пароль должен быть не короче 8 символов.' })
    }
  }
  function exportFile() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(Store.data, null, 1)], { type: 'application/json' }))
    a.download = 'chat-support-progress.json'; a.click()
  }
  function importFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return
    f.text().then(t => {
      try { Store.replace(JSON.parse(t)); setMsg({ ok: true, text: 'Прогресс загружен из файла и сохранён в аккаунте.' }) } catch { setMsg({ ok: false, text: 'Не удалось прочитать файл.' }) }
    })
  }

  return <>
    <h1 className="script">Profile <span className="hrt">♡</span></h1>
    <p className="sub">{u.email}{u.role === 'admin' ? ' · администратор' : ''}</p>
    {msg && <div className={msg.ok ? 'good' : 'badbox'}>{msg.text}</div>}
    <div className="card">
      <div className="stat"><b>{Object.keys(d.known || {}).length}</b><span>слов выучено</span></div>
      <div className="stat"><b>{Object.values(d.roleplay || {}).filter((v: any) => v >= 70).length}</b><span>ролевых чатов на 70%+</span></div>
      <div className="stat"><b>{best ?? '—'}</b><span>лучший экзамен</span></div>
      <div className="stat"><b>{d.startDate || '—'}</b><span>старт плана</span></div>
    </div>
    <h2>Имя</h2>
    <form className="card row" onSubmit={saveName}><input type="text" value={name} onChange={e => setName(e.target.value)} style={{ flex: 1, minWidth: 180 }} /><button className="btn primary">Сохранить</button></form>
    <p className="kbd">Если имя написано латиницей, оно появится в примерах ответов вместо «Aikol».</p>
    <h2>Озвучка</h2>
    <div className="card row"><label style={{ flex: 1, minWidth: 200, margin: 0 }}>Скорость: {rate}<input type="range" min="0.6" max="1.2" step="0.05" value={rate} onChange={e => { const v = Number(e.target.value); setRate(v); Store.data.rate = v; Store.save() }} /></label>
      <button className="btn" onClick={() => (window as any).speak?.('Hi! Thank you for contacting us. How can I help you today?')}>Проверить</button></div>
    {u.role === 'admin' && <p><a className="btn" href="#/admin">Открыть админку</a></p>}
    <h2>Пароль</h2>
    <form className="card" onSubmit={savePw}>
      <label>Текущий пароль<input type="password" value={cur} onChange={e => setCur(e.target.value)} autoComplete="current-password" required /></label>
      <label>Новый пароль (минимум 8 символов)<input type="password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="new-password" required /></label>
      <button className="btn primary">Изменить пароль</button>
    </form>
    <h2>Прогресс</h2>
    <div className="card">
      <p>Прогресс сохраняется в аккаунте автоматически. Можно также сохранить копию в файл, или загрузить файл из офлайн-версии тренажёра.</p>
      <div className="row"><button className="btn" onClick={exportFile}>💾 Скачать копию</button>
        <label className="btn">📂 Загрузить из файла<input type="file" accept=".json" className="hidden" onChange={importFile} /></label></div>
    </div>
    <h2>Выход</h2>
    <div className="card row">
      <button className="btn" onClick={() => void Account.logout()}>Выйти</button>
      <button className="btn" onClick={() => { if (confirm('Выйти на всех устройствах?')) void Account.logout(true) }}>Выйти на всех устройствах</button>
    </div>
  </>
}
