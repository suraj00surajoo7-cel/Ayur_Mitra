import { Link } from 'react-router-dom'
import { Shield } from 'lucide-react'
import Logo from './Logo'
import { useSettings } from '../context/SettingsContext'

export default function Footer() {
  const { t } = useSettings()
  return (
    <footer className="no-print mt-20 bg-forest-900 text-forest-100">
      <div className="container-page grid gap-8 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2"><Logo className="h-12 w-12" /><span className="font-display text-2xl font-bold text-white">AyurMitra</span></div>
          <p className="mt-3 max-w-xs text-sm text-forest-200">{t('footer.about')}</p>
        </div>
        <div className="text-sm">
          <div className="mb-3 text-xs font-extrabold uppercase tracking-[.2em] text-saffron-300">{t('footer.explore')}</div>
          <ul className="space-y-2">
            <li><Link className="hover:text-white" to="/">{t('nav.home')}</Link></li>
            <li><Link className="hover:text-white" to="/yoga-planner">{t('nav.yoga')}</Link></li>
            <li><Link className="hover:text-white" to="/conditions">{t('nav.conditions')}</Link></li>
            <li><Link className="hover:text-white" to="/body-type">{t('nav.bodyType')}</Link></li>
            <li><Link className="hover:text-white" to="/login">{t('nav.login')}</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="mb-3 text-xs font-extrabold uppercase tracking-[.2em] text-saffron-300">{t('footer.notice')}</div>
          <p className="text-forest-200">{t('disclaimer')}</p>
          <Link to="/admin/login" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-forest-300 hover:text-white"><Shield size={14} /> {t('nav.adminLogin')}</Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-forest-300">© {new Date().getFullYear()} AyurMitra · 🌿</div>
    </footer>
  )
}
