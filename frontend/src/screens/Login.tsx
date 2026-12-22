import { useState } from 'react'
import { Account } from '../lib/account'
import { ApiError } from '../lib/api'
import CatGirl from '../components/CatGirl'

const ERR: Record<string, string> = {
  invalid_credentials: 'Неверный email или пароль.',
  taken: 'Этот email уже зарегистрирован. Попробуйте войти.',
}

export default function Login() {
  const [mode, setMode] = useState<'login' | 'signup'>('signup')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setBusy(true)
    try {
      if (mode === 'login') await Account.login(email, password)
      else await Account.signup(email, password, name)
      if (!location.hash || location.hash.startsWith('#/login')) location.hash = '#/home'
    } catch (err) {
      if (err instanceof ApiError) {
        const d = err.body?.details || {}
        if (d.email?.some((m: string) => /taken/.test(m))) setError(ERR.taken)
        else if (d.email) setError('Проверьте email.')
        else if (d.password) setError('Пароль должен быть не короче 8 символов.')
        else setError(ERR[err.body?.error] || 'Не получилось. Попробуйте ещё раз.')
      } else setError('Нет связи с сервером. Проверьте интернет.')
    } finally { setBusy(false) }
  }

  return (
    <div className="login">
      <form className="card login-card" onSubmit={submit}>
        <CatGirl mood={error ? 'calm' : 'happy'} pose="head" className="login-girl" />
        <h1 className="center script">Meow English <span className="hrt">♡</span></h1>
        <p className="sub center">Тренажёр английского для работы в чат-поддержке и собеседований на Upwork. Объяснения по-русски, практика на английском.</p>
        <div className="tabs" style={{ justifyContent: 'center' }}>
          <button type="button" className={'btn' + (mode === 'signup' ? ' on' : '')} onClick={() => setMode('signup')}>Регистрация</button>
          <button type="button" className={'btn' + (mode === 'login' ? ' on' : '')} onClick={() => setMode('login')}>Вход</button>
        </div>
        {mode === 'signup' && <label>Имя (латиницей, для примеров ответов)<input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Aikol" autoComplete="given-name" /></label>}
        <label>Email<input type="text" inputMode="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required /></label>
        <label>Пароль{mode === 'signup' && ' (минимум 8 символов)'}<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required /></label>
        {error && <div className="badbox">{error}</div>}
        <button className="btn primary block" disabled={busy}>{busy ? '…' : mode === 'login' ? 'Войти' : 'Создать аккаунт'}</button>
        <p className="kbd center" style={{ marginTop: 12 }}>Прогресс хранится в аккаунте: можно заниматься с компьютера и с телефона.</p>
      </form>
    </div>
  )
}
