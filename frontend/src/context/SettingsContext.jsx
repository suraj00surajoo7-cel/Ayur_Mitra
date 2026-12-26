import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { store } from '../lib/storage'
import { translations } from '../i18n'

/**
 * App-wide preferences: UI language (English / Kannada / Tamil / Telugu / Hindi),
 * voice-assistant gender and tone. Persisted in localStorage.
 * `t('key', {name: 'x'})` returns the string in the active language (falls back to English).
 */
const Ctx = createContext(null)

export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
]

export function SettingsProvider({ children }) {
  const [lang, setLang] = useState(() => store.get('am.lang', 'en'))
  const [gender, setGender] = useState(() => store.get('am.gender', 'female'))
  const [tone, setTone] = useState(() => store.get('am.tone', 'calm'))

  useEffect(() => { store.set('am.lang', lang); document.documentElement.lang = lang }, [lang])
  useEffect(() => { store.set('am.gender', gender) }, [gender])
  useEffect(() => { store.set('am.tone', tone) }, [tone])

  const t = useCallback((key, vars) => {
    let s = translations[lang]?.[key] ?? translations.en[key] ?? key
    if (vars) Object.entries(vars).forEach(([k, v]) => { s = s.replaceAll(`{${k}}`, v) })
    return s
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, gender, setGender, tone, setTone, t }), [lang, gender, tone, t])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useSettings = () => useContext(Ctx)
