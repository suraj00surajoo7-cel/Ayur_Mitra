import { useEffect, useState } from 'react'
import { useSettings } from '../context/SettingsContext'
import { isTranslating, setPageLanguage, startPageTranslator, stopPageTranslator, subscribe } from '../lib/pageTranslate'

/**
 * Mount once (App.jsx). Keeps every page - whatever is searched or opened - in the selected
 * language, and shows a thin progress bar while text is being translated.
 */
export default function PageTranslator() {
  const { lang } = useSettings()
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    startPageTranslator()
    const off = subscribe(() => setBusy(isTranslating()))
    return () => { off(); stopPageTranslator() }
  }, [])
  useEffect(() => { setPageLanguage(lang) }, [lang])

  return busy ? <div className="no-print fixed inset-x-0 top-0 z-[100] h-1 animate-pulse bg-gradient-to-r from-forest-400 via-saffron-400 to-forest-600" role="progressbar" data-no-read data-no-translate /> : null
}
