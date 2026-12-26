import { Globe } from 'lucide-react'
import { LANGUAGES, useSettings } from '../context/SettingsContext'

/** English / ಕನ್ನಡ / தமிழ் / తెలుగు dropdown – changes the whole UI and the voice language. */
export default function LanguageSelect({ className = '', dark = false }) {
  const { lang, setLang, t } = useSettings()
  return (
    <label data-no-translate className={`relative inline-flex items-center ${className}`}>
      <span className="sr-only">{t('search.language')}</span>
      <Globe size={16} className={`pointer-events-none absolute left-3 ${dark ? 'text-cream-100' : 'text-forest-600'}`} />
      <select value={lang} onChange={(e) => setLang(e.target.value)}
        className={`appearance-none rounded-full border py-2 pl-9 pr-8 text-sm font-bold focus:outline-none focus-visible:ring-4 focus-visible:ring-forest-300/50 ${dark ? 'border-white/30 bg-white/15 text-white backdrop-blur' : 'border-forest-200 bg-white/80 text-forest-800'}`}>
        {LANGUAGES.map((l) => <option key={l.code} value={l.code} className="text-ink">{l.native}</option>)}
      </select>
      <svg className={`pointer-events-none absolute right-3 h-3 w-3 ${dark ? 'text-white' : 'text-forest-600'}`} viewBox="0 0 12 12"><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
    </label>
  )
}
