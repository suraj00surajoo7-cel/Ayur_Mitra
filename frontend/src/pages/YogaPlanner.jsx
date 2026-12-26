import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Clock, Heart, Info, Printer, RotateCcw, ShieldCheck, Sparkles, X } from 'lucide-react'
import YogaFigure from '../components/YogaFigure'
import LeafField from '../components/LeafField'
import { useSettings } from '../context/SettingsContext'
import { buildPlan, DISCLAIMER, DOSHA_KEYS, DOSHAS, GENERAL_SAFETY, GOALS, GOAL_KEYS } from '../data/planner'
import { useTranslated } from '../lib/translate'
import { store } from '../lib/storage'

/**
 * Personalised yoga planner: pick wellness goals (PCOS support, stress relief, sleep, digestion,
 * flexibility, general wellness), an optional dosha, experience level and session length.
 * The plan (poses with durations, instructions, benefits, easier options and cautions) updates live
 * and can be customised by skipping poses. Presented as traditional wellness guidance only.
 */
const TIMES = [10, 20, 30]
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

const Seg = ({ options, value, onChange, label }) => (
  <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
    {options.map((o) => (
      <button key={o.v} type="button" role="radio" aria-checked={value === o.v} onClick={() => onChange(o.v)}
        className={`rounded-full border px-4 py-2 text-sm font-bold transition ${value === o.v ? 'border-forest-700 bg-forest-700 text-white shadow-soft' : 'border-forest-200 bg-white text-forest-800 hover:bg-forest-50'}`}>
        {o.label}
      </button>
    ))}
  </div>
)

export default function YogaPlanner() {
  const { t, lang } = useSettings()
  const [goals, setGoals] = useState(() => store.get('am.plan.goals', ['stress']))
  const [dosha, setDosha] = useState(() => store.get('am.plan.dosha', 'unsure'))
  const [level, setLevel] = useState(() => store.get('am.plan.level', 1))
  const [minutes, setMinutes] = useState(() => store.get('am.plan.minutes', 20))
  const [skipped, setSkipped] = useState([])

  useEffect(() => { store.set('am.plan.goals', goals); store.set('am.plan.dosha', dosha); store.set('am.plan.level', level); store.set('am.plan.minutes', minutes) }, [goals, dosha, level, minutes])
  useEffect(() => { setSkipped([]) }, [goals, dosha, level, minutes])

  const toggleGoal = (g) => setGoals((cur) => (cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g]))
  const plan = useMemo(() => (goals.length ? buildPlan({ goals, dosha, level, minutes }) : null), [goals, dosha, level, minutes])
  const items = plan ? plan.items.filter((it) => !skipped.includes(it.type + it.key)) : []
  const skippedItems = plan ? plan.items.filter((it) => skipped.includes(it.type + it.key)) : []
  const totalMin = Math.max(3, Math.round(items.reduce((s, it) => s + it.secs, 0) / 60))
  const D = DOSHAS[dosha]

  // ---- every dynamic English sentence on the page goes through one batched translation call
  const bundle = useMemo(() => {
    const b = [DISCLAIMER, ...GENERAL_SAFETY]
    goals.forEach((g) => b.push(GOALS[g].intro))
    if (D) b.push(D.style, D.avoid)
    if (plan) {
      plan.safety.forEach((x) => b.push(x))
      plan.items.forEach((it) => b.push(it.en, it.label, ...it.steps, it.why, it.mod, it.caution))
    }
    return [...new Set(b.filter(Boolean))]
  }, [goals, D, plan])
  const { out, translated } = useTranslated(bundle)
  const tr = useMemo(() => { const m = new Map(bundle.map((s, i) => [s, out[i]])); return (s) => (s ? m.get(s) ?? s : '') }, [bundle, out])

  const typeColor = { pose: 'bg-forest-700', breath: 'bg-lotus-500', rest: 'bg-saffron-500' }

  return (
    <div className="pb-6">
      {/* ---------------------------------------------------------------- header */}
      <header className="relative isolate overflow-hidden bg-gradient-to-br from-forest-800 via-forest-700 to-forest-500 py-14 text-white no-print">
        <LeafField count={12} />
        <div className="container-page relative z-10 text-center">
          <div className="eyebrow !text-saffron-300">{t('planner.eyebrow')}</div>
          <h1 className="mt-3 font-display text-4xl font-semibold sm:text-6xl">{t('planner.title')}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-forest-100">{t('planner.intro')}</p>
          <p className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-cream-100 backdrop-blur"><ShieldCheck size={14} /> {t('planner.note')}</p>
        </div>
      </header>

      <div className="container-page grid gap-8 py-10 lg:grid-cols-[22rem_minmax(0,1fr)]">
        {/* ------------------------------------------------------------- controls */}
        <aside className="no-print">
          <div className="card card-pad space-y-7 lg:sticky lg:top-20">
            <section>
              <h2 className="label mb-3">{t('planner.goals')}</h2>
              <div className="grid grid-cols-2 gap-2">
                {GOAL_KEYS.map((g) => {
                  const on = goals.includes(g)
                  return (
                    <button key={g} type="button" aria-pressed={on} onClick={() => toggleGoal(g)}
                      className={`flex items-center gap-2 rounded-2xl border px-3 py-3 text-left text-sm font-bold transition ${on ? 'border-transparent text-white shadow-soft' : 'border-forest-200 bg-white text-forest-800 hover:bg-forest-50'}`}
                      style={on ? { background: GOALS[g].color } : undefined}>
                      <span className="text-lg" aria-hidden="true">{GOALS[g].emoji}</span> {t(`planner.g.${g}`)}
                    </button>
                  )
                })}
              </div>
            </section>

            <section>
              <h2 className="label mb-3">{t('planner.dosha')}</h2>
              <Seg label={t('planner.dosha')} value={dosha} onChange={setDosha}
                options={DOSHA_KEYS.map((d) => ({ v: d, label: d === 'unsure' ? t('planner.d.unsure') : t(`dosha.${cap(d)}`) }))} />
              {dosha === 'unsure' && <Link to="/body-type" className="mt-3 inline-block text-sm font-bold text-forest-700 underline underline-offset-4 hover:text-forest-900">{t('planner.quiz')} →</Link>}
            </section>

            <section>
              <h2 className="label mb-3">{t('planner.level')}</h2>
              <Seg label={t('planner.level')} value={level} onChange={setLevel} options={[{ v: 1, label: t('planner.l.1') }, { v: 2, label: t('planner.l.2') }]} />
            </section>

            <section>
              <h2 className="label mb-3">{t('planner.time')}</h2>
              <Seg label={t('planner.time')} value={minutes} onChange={setMinutes} options={TIMES.map((m) => ({ v: m, label: t('planner.min', { n: m }) }))} />
            </section>
          </div>
        </aside>

        {/* ------------------------------------------------------------- the plan */}
        <main className="min-w-0">
          {!plan ? (
            <div className="card card-pad text-center text-forest-700"><Info className="mx-auto mb-2" /> {t('planner.empty')}</div>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">{t('planner.yourPlan', { n: totalMin })}</h2>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {goals.map((g) => <span key={g} className="chip" style={{ borderColor: GOALS[g].color, color: GOALS[g].color }}>{GOALS[g].emoji} {t(`planner.g.${g}`)}</span>)}
                    {dosha !== 'unsure' && <span className="chip">{t(`dosha.${cap(dosha)}`)}</span>}
                  </div>
                </div>
                <button onClick={() => window.print()} className="btn-ghost no-print"><Printer size={16} /> {t('planner.print')}</button>
              </div>

              {/* goal intros + dosha style */}
              <div className="mt-5 space-y-3">
                {goals.map((g) => (
                  <p key={g} className="rounded-2xl border-l-4 bg-white/70 p-4 text-sm leading-relaxed text-forest-900/85" style={{ borderColor: GOALS[g].color }}>
                    <b>{GOALS[g].emoji} {t(`planner.g.${g}`)}:</b> {tr(GOALS[g].intro)}
                  </p>
                ))}
                {D && D.style && dosha !== 'unsure' && (
                  <div className="rounded-2xl p-4 text-sm text-forest-900" style={{ background: D.color + '1f' }}>
                    <b style={{ color: D.color }}>{t('planner.doshaTip')} ({t(`dosha.${cap(dosha)}`)}):</b> {tr(D.style)} {tr(D.avoid)}
                  </div>
                )}
                {dosha === 'unsure' && <p className="rounded-2xl bg-forest-50 p-4 text-sm text-forest-900">{tr(D.style)}</p>}
              </div>

              {/* safety banner */}
              <div className="mt-5 flex gap-3 rounded-2xl border border-saffron-300 bg-saffron-300/20 p-4 text-sm text-forest-900">
                <AlertTriangle size={20} className="mt-0.5 shrink-0 text-saffron-600" />
                <div><b>{t('planner.safety')}:</b> {tr(GENERAL_SAFETY[2])}</div>
              </div>

              {/* ---------------------------------------------------------- practice cards */}
              <ol className="mt-8 space-y-5">
                {items.map((it, n) => (
                  <li key={it.type + it.key} className="card overflow-hidden break-inside-avoid">
                    <div className="grid gap-0 md:grid-cols-[15rem_minmax(0,1fr)]">
                      <div className="relative bg-cream-100 p-3">
                        <span className={`absolute left-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full text-sm font-extrabold text-white ${typeColor[it.type]}`}>{n + 1}</span>
                        <YogaFigure shape={it.shape} w={240} h={170} maxScale={1.9} className="w-full" title={it.en} />
                      </div>
                      <div className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="text-xs font-extrabold uppercase tracking-widest text-forest-500">{t(`planner.type.${it.type}`)}</div>
                            <h3 className="font-display text-3xl font-bold text-forest-900">{it.sa}</h3>
                            <div className="text-sm font-semibold text-forest-600">{tr(it.en)}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="chip"><Clock size={13} /> {tr(it.label)}</span>
                            <button onClick={() => setSkipped((s) => [...s, it.type + it.key])} className="no-print grid h-8 w-8 place-items-center rounded-full border border-forest-200 text-forest-500 hover:bg-forest-50" title={t('planner.skip')} aria-label={`${t('planner.skip')} ${it.sa}`}><X size={15} /></button>
                          </div>
                        </div>

                        <p className="mt-3 flex gap-2 text-[15px] text-forest-900/90"><Sparkles size={17} className="mt-0.5 shrink-0 text-saffron-500" /><span><b>{t('planner.why')}:</b> {tr(it.why)}</span></p>

                        <details className="mt-3 group" open={n < 2}>
                          <summary className="cursor-pointer select-none text-sm font-extrabold text-forest-700 group-open:mb-2">{t('yoga.steps')}</summary>
                          <ol className="space-y-2">
                            {it.steps.map((s, i) => (
                              <li key={i} className="flex gap-3 text-[15px]"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest-100 text-xs font-extrabold text-forest-800">{i + 1}</span><span>{tr(s)}</span></li>
                            ))}
                          </ol>
                        </details>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <div className="flex gap-2 rounded-xl bg-forest-50 p-3 text-sm text-forest-900"><Heart size={16} className="mt-0.5 shrink-0 text-forest-600" /><span><b>{t('planner.easier')}:</b> {tr(it.mod)}</span></div>
                          <div className="flex gap-2 rounded-xl bg-saffron-300/20 p-3 text-sm text-forest-900"><AlertTriangle size={16} className="mt-0.5 shrink-0 text-saffron-600" /><span><b>{t('yoga.caution')}:</b> {tr(it.caution)}</span></div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              {skippedItems.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 no-print">
                  {skippedItems.map((it) => (
                    <button key={it.type + it.key} onClick={() => setSkipped((s) => s.filter((x) => x !== it.type + it.key))} className="chip hover:bg-forest-100"><RotateCcw size={12} /> {t('planner.restore')}: {it.sa}</button>
                  ))}
                </div>
              )}

              {/* ---------------------------------------------------------- safety + disclaimer */}
              <section className="card card-pad mt-10">
                <h2 className="mb-3 flex items-center gap-2 font-display text-2xl font-semibold text-forest-900"><ShieldCheck className="text-forest-600" /> {t('planner.safety')}</h2>
                <ul className="list-disc space-y-2 pl-5 text-[15px] text-forest-900/90">
                  {[...GENERAL_SAFETY, ...plan.safety].map((s) => <li key={s}>{tr(s)}</li>)}
                </ul>
              </section>
              <p className="mt-4 rounded-2xl border border-forest-200 bg-white/70 p-4 text-xs leading-relaxed text-forest-800">{tr(DISCLAIMER)}</p>
              {lang !== 'en' && !translated && <p className="mt-2 flex items-center gap-2 text-xs text-forest-500 no-print"><Info size={14} /> {t('translate.notice')}</p>}
            </>
          )}
        </main>
      </div>
    </div>
  )
}
