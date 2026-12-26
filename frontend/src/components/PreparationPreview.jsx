import { useState } from 'react'
import { Play, Pause, Leaf, ShieldCheck } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import { useTranslated } from '../lib/translate'

/**
 * A lightweight, animated, video-style preparation walkthrough. The dataset provides
 * ingredients and dosage, not validated manufacturing instructions, so the animation
 * intentionally teaches safe handling rather than inventing a recipe or proportions.
 */
export default function PreparationPreview({ ingredients = [] }) {
  const { t, lang } = useSettings()
  const [playing, setPlaying] = useState(true)
  const steps = [
    'Identify the ingredients', 'Keep clean, dry utensils ready',
    'Follow instructions from a trusted qualified source', 'Label and store safely'
  ]
  const { out } = useTranslated(steps)
  const shownIngredients = ingredients.slice(0, 6)
  return (
    <section className="card card-pad mt-6" aria-label={t('prep.title')}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-forest-900">{t('prep.title')}</h2>
          <p className="mt-1 text-sm text-forest-700">{t('prep.subtitle')}</p>
        </div>
        <button type="button" onClick={() => setPlaying(v => !v)} className="btn-primary inline-flex items-center gap-2">
          {playing ? <Pause size={16}/> : <Play size={16}/>} {playing ? t('prep.pause') : t('prep.play')}
        </button>
      </div>
      <div className={`prep-video relative overflow-hidden rounded-3xl border border-forest-200 p-5 sm:p-7 ${playing ? 'prep-playing' : ''}`}>
        <div className="prep-orbit" aria-hidden="true" />
        <div className="relative z-10 grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div className="grid min-h-36 place-items-center rounded-2xl bg-white/80 p-5 text-center shadow-sm">
            <div className="prep-bowl"><Leaf size={35}/></div>
            <div className="mt-2 text-sm font-bold text-forest-900">{t('prep.ingredients')}</div>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {shownIngredients.map((item, i) => <span key={`${i}-${item}`} className="rounded-full border border-forest-200 bg-white px-2 py-1 text-xs text-forest-800">{item}</span>)}
            </div>
          </div>
          <ol className="space-y-3">
            {out.map((step, i) => <li key={i} className={`prep-step flex items-start gap-3 rounded-2xl border border-forest-100 bg-white/90 p-3 ${playing ? `prep-step-${i+1}` : ''}`}>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest-700 text-sm font-bold text-white">{i+1}</span>
              <span className="pt-1 text-sm font-semibold text-forest-900">{step}</span>
            </li>)}
          </ol>
        </div>
      </div>
      <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-forest-700"><ShieldCheck size={16} className="mt-0.5 shrink-0"/>{t('prep.note')}</p>
    </section>
  )
}
