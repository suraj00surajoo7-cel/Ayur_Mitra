import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { LogIn, LogOut, Menu, Shield, User, X } from 'lucide-react'
import Logo from './Logo'
import LanguageSelect from './LanguageSelect'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth()
  const { t } = useSettings()
  const nav = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const overHero = pathname === '/'                       // transparent bar over the Buddha scene

  const link = ({ isActive }) => `whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold transition ${isActive ? (overHero ? 'bg-white/20 text-white' : 'bg-forest-100 text-forest-800') : (overHero ? 'text-cream-50 hover:bg-white/15' : 'text-forest-700 hover:bg-forest-50')}`
  const items = (
    <>
      <NavLink to="/" end className={link} onClick={() => setOpen(false)}>{t('nav.home')}</NavLink>
      {user && <NavLink to="/landing" className={link} onClick={() => setOpen(false)}>{t('nav.search')}</NavLink>}
      <NavLink to="/yoga-planner" className={link} onClick={() => setOpen(false)}>{t('nav.yoga')}</NavLink>
      <NavLink to="/conditions" className={link} onClick={() => setOpen(false)}>{t('nav.conditions')}</NavLink>
      <NavLink to="/body-type" className={link} onClick={() => setOpen(false)}>{t('nav.bodyType')}</NavLink>
      {user && <NavLink to="/dashboard" className={link} onClick={() => setOpen(false)}>{t('nav.dashboard')}</NavLink>}
      {isAdmin && <NavLink to="/admin" className={link} onClick={() => setOpen(false)}>{t('nav.admin')}</NavLink>}
    </>
  )

  return (
    <header className={`${overHero ? 'absolute inset-x-0 top-0 z-30' : 'sticky top-0 z-30 border-b border-forest-100/70 bg-cream-50/85 backdrop-blur'} no-print`}>
      <nav className="container-page flex h-16 items-center justify-between gap-3" aria-label="Main">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo className="h-14 w-14" />
          <span className="leading-tight">
            <span data-no-translate className={`block font-display text-2xl font-bold ${overHero ? 'text-white' : 'text-forest-900'}`}>AyurMitra</span>
            <span className={`hidden whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[.2em] 2xl:block ${overHero ? 'text-saffron-300' : 'text-saffron-600'}`}>{t('brand.tagline')}</span>
          </span>
        </Link>
        <div className="hidden items-center gap-0.5 md:flex">{items}</div>
        <div className="flex items-center gap-2">
          <div className="hidden lg:block"><LanguageSelect dark={overHero} /></div>
          {user && (
            <span title={t('nav.signedIn', { email: user.email })} className={`hidden max-w-[13rem] items-center gap-1.5 truncate rounded-full border px-3 py-1.5 text-xs font-bold xl:inline-flex ${overHero ? 'border-white/30 bg-white/15 text-white' : 'border-forest-200 bg-white/80 text-forest-800'}`}>
              <User size={14} className="shrink-0" /> <span className="truncate">{user.email}</span>
            </span>
          )}
          {user ? (
            <button onClick={async () => { await logout(); nav('/') }} className={`whitespace-nowrap ${overHero ? 'btn border border-white/40 bg-white/15 text-white backdrop-blur hover:bg-white/25' : 'btn-ghost'}`}>
              <LogOut size={16} /> <span className="hidden sm:inline">{t('nav.logout')}</span>
            </button>
          ) : (
            <>
              <Link to="/login" className={`${overHero ? 'btn text-white hover:bg-white/15' : 'btn-ghost'} hidden sm:inline-flex`}><LogIn size={16} /> {t('nav.login')}</Link>
              <Link to="/signup" className="btn-gold">{t('nav.signup')}</Link>
            </>
          )}
          <button className={`grid h-10 w-10 place-items-center rounded-full md:hidden ${overHero ? 'text-white' : 'text-forest-800'}`} onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="container-page animate-fade-in pb-4 md:hidden">
          <div className="card flex flex-col gap-1 p-3">
            {items}
            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-forest-100 pt-3">
              <LanguageSelect />
              {user && <span className="chip max-w-full truncate"><User size={13} /> {user.email}</span>}
              {!user && <Link to="/login" className="btn-ghost" onClick={() => setOpen(false)}><LogIn size={16} /> {t('nav.login')}</Link>}
              <Link to="/admin/login" className="btn-ghost" onClick={() => setOpen(false)}><Shield size={16} /> {t('nav.adminLogin')}</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
