import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Lock, Mail, Shield, User } from 'lucide-react'
import LeafField from '../components/LeafField'
import Logo from '../components/Logo'
import LanguageSelect from '../components/LanguageSelect'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'

/** One page for the three portals: user login, user signup and admin login. */
export default function AuthPage({ mode }) {
  const { t } = useSettings()
  const { login, register, adminLogin } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const from = loc.state?.from
  const justCreated = !!loc.state?.registered && mode === 'login'      // arrived from a successful sign-up
  const [name, setName] = useState('')
  const [email, setEmail] = useState(justCreated ? loc.state.email || '' : '')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const admin = mode === 'admin', signup = mode === 'signup'

  const submit = async (e) => {
    e.preventDefault(); setError(''); setBusy(true)
    try {
      if (admin) { await adminLogin(email, password); nav(from || '/admin') }
      else if (signup) { await register(name, email, password); nav('/login', { replace: true, state: { registered: true, email: email.trim().toLowerCase(), from } }) }
      else { await login(email, password); nav(from || '/landing') }
    } catch (err) { setError(err.message) } finally { setBusy(false) }
  }

  return (
    <div className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-forest-900 via-forest-700 to-forest-500 px-4 py-10">
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-saffron-300/20 blur-3xl animate-breathe" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-forest-300/25 blur-3xl animate-breathe" />
      <LeafField count={28} />

      <div className="absolute left-4 top-4 z-10 flex w-[calc(100%-2rem)] items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white backdrop-blur hover:bg-white/25"><ArrowLeft size={16} /> {t('nav.home')}</Link>
        <LanguageSelect dark />
      </div>

      <div className="relative z-10 w-full max-w-md animate-page-in rounded-[2rem] border border-white/40 bg-white/85 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo className="h-20 w-20" />
          <h1 className="h-display mt-3 text-4xl">{t(admin ? 'auth.admin.title' : signup ? 'auth.signup.title' : 'auth.login.title')}</h1>
          <p className="mt-1 text-sm text-forest-700/80">{t(admin ? 'auth.admin.sub' : signup ? 'auth.signup.sub' : 'auth.login.sub')}</p>
        </div>

        <form onSubmit={submit} className="space-y-4" noValidate>
          {signup && (
            <div>
              <label className="label" htmlFor="name">{t('auth.name')}</label>
              <div className="relative"><User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" /><input id="name" className="field !pl-11" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></div>
            </div>
          )}
          <div>
            <label className="label" htmlFor="email">{t('auth.email')}</label>
            <div className="relative"><Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" /><input id="email" type="email" required className="field !pl-11" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder={admin ? 'admin@ayurai.com' : 'you@example.com'} /></div>
          </div>
          <div>
            <label className="label" htmlFor="pw">{t('auth.password')}</label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
              <input id="pw" type={show ? 'text' : 'password'} required minLength={signup ? 6 : undefined} className="field !px-11" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={signup ? 'new-password' : 'current-password'} />
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-4 top-1/2 -translate-y-1/2 text-forest-500" aria-label="toggle password">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
            {signup && <p className="mt-1 text-xs text-forest-600">{t('auth.pwHint')}</p>}
          </div>
          {justCreated && !error && <div role="status" className="rounded-2xl bg-forest-100 px-4 py-3 text-sm font-semibold text-forest-800">{t('auth.created')}</div>}
          {error && <div role="alert" className="rounded-2xl bg-clay-300/30 px-4 py-3 text-sm font-semibold text-clay-600">{error}</div>}
          <button disabled={busy} className="btn-primary w-full !py-3.5 text-base">{admin && <Shield size={16} />}{busy ? '…' : t(admin ? 'auth.admin.btn' : signup ? 'auth.signup.btn' : 'auth.login.btn')}</button>
        </form>

        <div className="mt-6 space-y-2 text-center text-sm text-forest-700">
          {!admin && (signup
            ? <p>{t('auth.have')} <Link className="font-extrabold text-forest-800 underline" to="/login">{t('nav.login')}</Link></p>
            : <p>{t('auth.noAccount')} <Link className="font-extrabold text-forest-800 underline" to="/signup">{t('nav.signup')}</Link></p>)}
          {admin ? <p><Link className="font-bold underline" to="/login">{t('auth.userPortal')}</Link></p> : <p><Link className="inline-flex items-center gap-1 font-bold text-forest-600 underline" to="/admin/login"><Shield size={13} /> {t('nav.adminLogin')}</Link></p>}
        </div>
      </div>
    </div>
  )
}
