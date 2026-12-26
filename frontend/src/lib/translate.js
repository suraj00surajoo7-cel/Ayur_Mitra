import { useEffect, useMemo, useState } from 'react'
import { api } from './api'
import { useSettings } from '../context/SettingsContext'

/**
 * Translate dynamic English content (dataset text, yoga steps, articles) through the
 * backend's local NLLB model. Results are cached in memory so each sentence is
 * translated once per language. If the model isn't installed the English text is
 * returned unchanged and `translated` stays false (the UI shows a small notice).
 */
const cache = new Map()

export function useTranslated(texts) {
  const { lang } = useSettings()
  const key = useMemo(() => JSON.stringify(texts), [texts])
  const [state, setState] = useState({ out: texts, translated: false, loading: false })

  useEffect(() => {
    if (lang === 'en' || !texts.length) { setState({ out: texts, translated: false, loading: false }); return }
    const missing = [...new Set(texts.filter((t) => t && !cache.has(lang + '|' + t)))]
    const finish = (translated) => setState({ out: texts.map((t) => cache.get(lang + '|' + t) ?? t), translated, loading: false })
    if (!missing.length) { finish(true); return }
    let alive = true
    setState((s) => ({ ...s, loading: true }))
    ;(async () => {
      try {
        for (let i = 0; i < missing.length; i += 40) {
          const batch = missing.slice(i, i + 40)
          const r = await api('/api/translate', { method: 'POST', body: { texts: batch, lang } })
          if (!r.translated) { if (alive) setState({ out: texts, translated: false, loading: false }); return }
          batch.forEach((t, j) => cache.set(lang + '|' + t, r.translations[j]))
        }
        if (alive) finish(true)
      } catch { if (alive) setState({ out: texts, translated: false, loading: false }) }
    })()
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, key])

  return state
}
