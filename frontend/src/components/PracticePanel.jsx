import { useMemo } from 'react'
import { AlertTriangle, Clock, Sparkles } from 'lucide-react'
import YogaFigure from './YogaFigure'
import { useSettings } from '../context/SettingsContext'
import { useTranslated } from '../lib/translate'

/** Large detail view of one yoga pose / pranayama / meditation: illustration + step-by-step guide. */
export default function PracticePanel({ item, shape }) {
  const { t, lang } = useSettings()
  const texts = useMemo(() => [item.en, ...item.steps, item.benefit, item.caution || '', item.time], [item])
  const { out, translated, loading } = useTranslated(texts)
  const steps = out.slice(1, 1 + item.steps.length)
  const [benefit, caution, time] = out.slice(1 + item.steps.length)
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_3fr]">
      <div>
        <div className="rounded-3xl bg-cream-100 p-2 ring-1 ring-forest-100">
          <YogaFigure shape={shape} w={260} h={190} maxScale={1.9} className="w-full" title={item.en} />
        </div>
        <div className="mt-4 text-center">
          <div className="font-display text-3xl font-bold text-forest-900">{item.sa}</div>
          <div className="text-sm font-semibold text-forest-600">{out[0]}</div>
        </div>
      </div>
      <div>
        <div className="mb-4 flex flex-wrap gap-2">
          <span className="chip"><Clock size={13} /> {time}</span>
          {loading && <span className="chip">…</span>}
        </div>
        <h4 className="label">{t('yoga.steps')}</h4>
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest-700 text-xs font-extrabold text-white">{i + 1}</span>
              <span className="pt-0.5 text-[15px] leading-relaxed text-forest-900/90">{s}</span>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex gap-3 rounded-2xl bg-forest-50 p-4 text-sm text-forest-800"><Sparkles size={18} className="mt-0.5 shrink-0 text-saffron-500" /><span><b>{t('yoga.benefit')}:</b> {benefit}</span></div>
        {caution && <div className="mt-3 flex gap-3 rounded-2xl bg-saffron-300/20 p-4 text-sm text-forest-900"><AlertTriangle size={18} className="mt-0.5 shrink-0 text-saffron-600" /><span><b>{t('yoga.caution')}:</b> {caution}</span></div>}
        {lang !== 'en' && !translated && !loading && <p className="mt-3 text-xs text-forest-500">{t('translate.notice')}</p>}
      </div>
    </div>
  )
}
