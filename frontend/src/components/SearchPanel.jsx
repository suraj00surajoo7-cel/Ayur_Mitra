import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, Mic, MicOff, Search, Sparkles } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import { api } from '../lib/api'
import { onDeviceStatus, LOCALES, speechRecognitionSupported, startListening } from '../lib/voice'
import LanguageSelect from './LanguageSelect'
import VoiceAssistantSelect from './VoiceAssistantSelect'

const POPULAR = ['Acidity', 'Headache', 'Diabetes', 'Back pain', 'Hair fall', 'Insomnia', 'Cough', 'Anxiety']
let conditionCache = null

/**
 * The prominent search bar with its controls:
 *   [ search box · 🎤 voice search · Search ]
 *   [ Language ▾ ]  [ Voice assistant ▾ ]  popular chips
 * Typing shows live suggestions from the 100-condition dataset. Voice search uses the
 * browser's on-device recogniser when available (works offline), falling back to the
 * online recogniser / server transcription (see lib/voice.js).
 */
export default function SearchPanel({ initial = '', dark = false, compact = false }) {
  const { t, lang } = useSettings()
  const nav = useNavigate()
  const [q, setQ] = useState(initial)
  const [conds, setConds] = useState(conditionCache || [])
  const [focus, setFocus] = useState(false)
  const [listening, setListening] = useState(false)
  const [mode, setMode] = useState('')        // on-device | online | server
  const [msg, setMsg] = useState('')
  const [offline, setOffline] = useState('unavailable')
  const ctl = useRef(null)

  useEffect(() => { setQ(initial) }, [initial])
  useEffect(() => {
    if (conditionCache) return
    api('/api/conditions').then((r) => { conditionCache = r.conditions; setConds(r.conditions) }).catch(() => {})
  }, [])
  useEffect(() => { onDeviceStatus(LOCALES[lang]).then(setOffline) }, [lang])

  const suggestions = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (s.length < 2) return []
    return conds.filter((c) => c.condition.toLowerCase().includes(s) || c.keywords.some((k) => k.includes(s))).slice(0, 6)
  }, [q, conds])

  const go = (text = q, viaVoice = false) => {
    const v = text.trim()
    if (!v) return
    setFocus(false)
    nav(`/results?q=${encodeURIComponent(v)}`, { state: { voice: viaVoice } })
  }

  const toggleMic = () => {
    if (listening) { ctl.current && ctl.current.stop(); return }
    setMsg('')
    if (!speechRecognitionSupported()) { setMsg(t('search.unsupported')); return }
    setListening(true)
    ctl.current = startListening(lang, {
      onStart: (m) => setMode(m),
      onInterim: (txt) => setQ(txt),
      onResult: (txt) => { setQ(txt); go(txt, true) },
      onError: (code) => setMsg(t(`voice.err.${code}`) === `voice.err.${code}` ? t('voice.err.generic') : t(`voice.err.${code}`)),
      onEnd: () => { setListening(false); setMode('') },
    })
  }

  const modeLabel = mode === 'on-device' ? t('voice.mode.device') : mode === 'server' ? t('voice.mode.server') : t('voice.mode.online')

  return (
    <div className={compact ? '' : 'mx-auto w-full max-w-3xl'}>
      <div className="relative">
        <form onSubmit={(e) => { e.preventDefault(); go() }}
          className={`flex items-center gap-2 rounded-full border p-2 pl-5 shadow-soft transition focus-within:ring-4 focus-within:ring-saffron-300/40 ${dark ? 'border-white/40 bg-white/95' : 'border-forest-200 bg-white'}`}>
          <Search size={20} className="shrink-0 text-forest-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
            placeholder={t('search.placeholder')} aria-label={t('search.placeholder')}
            className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-ink placeholder:text-forest-400 focus:outline-none" />
          <button type="button" onClick={toggleMic} aria-pressed={listening} title={t('search.voice')} aria-label={t('search.voice')}
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition ${listening ? 'animate-pulse-ring bg-clay-500 text-white' : 'bg-forest-50 text-forest-700 hover:bg-forest-100'}`}>
            {listening ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
          <button type="submit" className="btn-primary hidden !px-6 !py-3 sm:inline-flex">{t('search.button')}</button>
          <button type="submit" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-700 text-white sm:hidden" aria-label={t('search.button')}><Search size={18} /></button>
        </form>

        {focus && suggestions.length > 0 && (
          <ul className="absolute inset-x-3 top-full z-30 mt-2 overflow-hidden rounded-3xl border border-forest-100 bg-white text-left shadow-soft">
            {suggestions.map((c) => (
              <li key={c.id}>
                <button type="button" onMouseDown={() => nav(`/remedy/${c.id}`)} className="flex w-full items-center justify-between gap-3 px-5 py-3 text-sm hover:bg-forest-50">
                  <span className="font-bold text-forest-900">{c.condition}</span>
                  <span className="chip shrink-0">{c.dosha}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={`mt-4 flex flex-wrap items-center gap-3 ${compact ? '' : 'justify-center'}`}>
        <LanguageSelect dark={dark} />
        <VoiceAssistantSelect dark={dark} />
        {offline === 'available' && (
          <span className={`chip ${dark ? '!border-white/30 !bg-white/15 !text-white' : ''}`} title={t('voice.mode.deviceHint')}>● {t('voice.mode.device')}</span>
        )}
      </div>

      <div role="status" aria-live="polite" className={`mt-3 min-h-[1.5rem] text-sm font-semibold ${compact ? '' : 'text-center'} ${dark ? 'text-cream-50' : 'text-forest-700'}`}>
        {listening ? (<span className="inline-flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> {t('search.listening')} <span className="opacity-70">({modeLabel})</span></span>)
          : msg ? <span className={dark ? 'text-saffron-300' : 'text-clay-600'}>{msg}</span> : null}
      </div>

      {!compact && (
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          <span className={`inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${dark ? 'text-cream-100/80' : 'text-forest-500'}`}><Sparkles size={13} /> {t('search.popular')}</span>
          {POPULAR.map((p) => (
            <button key={p} onClick={() => go(p)} className={`rounded-full border px-3 py-1 text-xs font-bold transition ${dark ? 'border-white/30 bg-white/10 text-white hover:bg-white/25' : 'border-forest-200 bg-white/70 text-forest-700 hover:bg-forest-50'}`}>{p}</button>
          ))}
        </div>
      )}
    </div>
  )
}
