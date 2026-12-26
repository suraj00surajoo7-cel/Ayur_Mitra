import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RotateCcw, Sparkles } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import { Donut, DOSHA_COLORS } from '../components/charts'
import { store } from '../lib/storage'
import { DOSHAS } from '../data/herbs'

const N = 10
const KEYS = ['v', 'p', 'k']
const DOSHA_OF = { v: 'Vata', p: 'Pitta', k: 'Kapha' }

/** 10-question Prakriti (body constitution) quiz. Each answer scores one dosha. */
export default function BodyType() {
  const { t } = useSettings()
  const [ans, setAns] = useState({})
  const [done, setDone] = useState(false)
  const answered = Object.keys(ans).length

  const tally = { Vata: 0, Pitta: 0, Kapha: 0 }
  Object.values(ans).forEach((k) => { tally[DOSHA_OF[k]]++ })
  const order = Object.entries(tally).sort((a, b) => b[1] - a[1])
  const lead = order[0][0]
  const second = order[1][1] >= order[0][1] - 1 && order[1][1] > 0 ? order[1][0] : null
  const data = order.map(([name, n]) => ({ name: t(`dosha.${name}`), key: name, value: Math.round((n / Math.max(answered, 1)) * 100) }))

  const finish = () => { setDone(true); store.set('am.prakriti', second ? `${lead}-${second}` : lead); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  if (done) return (
    <div className="container-page max-w-3xl py-12">
      <div className="card card-pad text-center">
        <div className="eyebrow">{t('quiz.result')}</div>
        <h1 className="h-display mt-2 text-5xl" style={{ color: DOSHA_COLORS[lead] }}>{t(`dosha.${lead}`)}{second ? ` – ${t(`dosha.${second}`)}` : ''}</h1>
        <p className="mx-auto mt-3 max-w-xl text-forest-800/85">{t(`dosha.${lead}.d`)}</p>
        <div className="mx-auto max-w-sm"><Donut data={data} colors={Object.fromEntries(data.map((d) => [d.name, DOSHA_COLORS[d.key]]))} height={280} /></div>
        <div className="mt-2 rounded-3xl bg-forest-50 p-5 text-left"><div className="label">{t('quiz.tips')}</div><p className="text-forest-900/90">{t(`dosha.${lead}.tips`)}</p></div>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><button className="btn-ghost" onClick={() => { setAns({}); setDone(false) }}><RotateCcw size={16} /> {t('quiz.retake')}</button><Link to="/" className="btn-primary"><Sparkles size={16} /> {t('quiz.find')}</Link></div>
      </div>
    </div>
  )

  return (
    <div className="container-page max-w-3xl py-12">
      <div className="mb-8 text-center"><div className="eyebrow">{t('quiz.eyebrow')}</div><h1 className="h-display mt-2 text-5xl">{t('quiz.title')}</h1><p className="mt-3 text-forest-700">{t('quiz.intro')}</p></div>
      <div className="sticky top-16 z-10 mb-5 rounded-full border border-forest-100 bg-white/90 p-3 backdrop-blur"><div className="flex items-center gap-3 text-xs font-extrabold text-forest-600"><span>{answered}/{N}</span><div className="h-2 flex-1 overflow-hidden rounded-full bg-forest-100"><div className="h-full rounded-full bg-forest-600 transition-all" style={{ width: `${(answered / N) * 100}%` }} /></div></div></div>
      <div className="space-y-4">
        {Array.from({ length: N }, (_, i) => i + 1).map((n) => (
          <fieldset key={n} className="card card-pad">
            <legend className="mb-3 font-display text-2xl font-semibold text-forest-900"><span className="mr-2 text-saffron-500">{n}.</span>{t(`quiz.q${n}`)}</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {KEYS.map((k) => (
                <label key={k} className={`cursor-pointer rounded-2xl border px-4 py-3 text-sm font-semibold transition ${ans[n] === k ? 'border-forest-600 bg-forest-700 text-white' : 'border-forest-100 bg-white hover:border-forest-300'}`}>
                  <input type="radio" className="sr-only" name={`q${n}`} checked={ans[n] === k} onChange={() => setAns((a) => ({ ...a, [n]: k }))} />{t(`quiz.q${n}.${k}`)}
                </label>))}
            </div>
          </fieldset>))}
      </div>
      <div className="mt-8 text-center"><button disabled={answered < N} onClick={finish} className="btn-primary !px-8 !py-3.5 text-base"><Sparkles size={18} /> {t('quiz.submit')}</button></div>
    </div>
  )
}
