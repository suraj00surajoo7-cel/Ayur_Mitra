import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Mic2, Volume2 } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import { speak } from '../lib/voice'

/** Voice assistant profile: Female / Male voice + tone (Calm, Normal, Bright), with a preview button. */
export default function VoiceAssistantSelect({ dark = false }) {
  const { gender, setGender, tone, setTone, lang, t } = useSettings()
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  useEffect(() => {
    const close = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const seg = (value, current, set, label) => (
    <button type="button" onClick={() => set(value)} aria-pressed={current === value}
      className={`flex-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${current === value ? 'bg-forest-700 text-white' : 'text-forest-700 hover:bg-forest-100'}`}>{label}</button>
  )

  return (
    <div ref={box} className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold focus:outline-none focus-visible:ring-4 focus-visible:ring-forest-300/50 ${dark ? 'border-white/30 bg-white/15 text-white backdrop-blur' : 'border-forest-200 bg-white/80 text-forest-800'}`}>
        <Mic2 size={16} />
        {gender === 'male' ? t('voice.male') : t('voice.female')} · {t(`tone.${tone}`)}
        <ChevronDown size={14} className={open ? 'rotate-180 transition' : 'transition'} />
      </button>
      {open && (
        <div className="absolute left-0 z-40 mt-2 w-72 animate-fade-in rounded-3xl border border-forest-100 bg-white p-4 text-ink shadow-soft">
          <div className="label">{t('voice.label')}</div>
          <div className="mb-3 flex gap-1 rounded-full bg-forest-50 p-1">
            {seg('female', gender, setGender, t('voice.female'))}
            {seg('male', gender, setGender, t('voice.male'))}
          </div>
          <div className="label">{t('voice.tone')}</div>
          <div className="mb-3 flex gap-1 rounded-full bg-forest-50 p-1">
            {seg('calm', tone, setTone, t('tone.calm'))}
            {seg('normal', tone, setTone, t('tone.normal'))}
            {seg('bright', tone, setTone, t('tone.bright'))}
          </div>
          <button type="button" className="btn-ghost w-full" onClick={() => speak(t('voice.sample'), { lang, gender, tone })}>
            <Volume2 size={16} /> {t('voice.preview')}
          </button>
        </div>
      )}
    </div>
  )
}
