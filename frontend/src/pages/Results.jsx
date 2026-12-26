import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { AlertTriangle, ArrowRight, Atom, BookOpen, Clock, FlaskConical, Heart, Info, Leaf, Loader2, Pill, PlayCircle, Salad, Scale, Send, Square, Star, Volume2, Wind } from 'lucide-react'
import SearchPanel from '../components/SearchPanel'
import YogaFigure from '../components/YogaFigure'
import YogaInfographic from '../components/YogaInfographic'
import PracticePanel from '../components/PracticePanel'
import PreparationPreview from '../components/PreparationPreview'
import ArticleModal from '../components/ArticleModal'
import { Donut, DOSHA_COLORS } from '../components/charts'
import { useSettings } from '../context/SettingsContext'
import { api } from '../lib/api'
import { LOCALES, speakSequence, splitForSpeech, stopSpeaking } from '../lib/voice'
import { clearHighlight, collectReadable, highlightBlock } from '../lib/pageReader'
import { translationFailed, whenTranslated } from '../lib/pageTranslate'
import { useTranslated } from '../lib/translate'
import { POSES, PRANAYAMA, MEDITATIONS, sequenceFor } from '../data/yoga'
import { buildExplanation, doseSlots, ingredientShare, TREATMENT_PHASES } from '../data/explain'
import { DOSHAS } from '../data/herbs'

const dosh = (n) => `dosha-${n.toLowerCase()}`
const Card = ({ id, icon: Icon, title, children, tone = '' }) => (
  <section id={id} className={`card card-pad scroll-mt-32 ${tone}`}>
    <h2 className="mb-5 flex items-center gap-3 font-display text-3xl font-semibold text-forest-900">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest-100 text-forest-700"><Icon size={20} /></span>{title}
    </h2>
    {children}
  </section>
)

export default function Results() {
  const { t, lang, gender, tone } = useSettings()
  const [params] = useSearchParams()
  const { id } = useParams()
  const { state } = useLocation()
  const q = params.get('q') || ''
  const [data, setData] = useState(null)
  const [articles, setArticles] = useState([])
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(true)
  const [speaking, setSpeaking] = useState(false)
  const [voiceNote, setVoiceNote] = useState('')
  const [openArticle, setOpenArticle] = useState(null)
  const [selected, setSelected] = useState({ kind: 'pose', key: null })
  const pageRef = useRef(null)

  // ---- load: free-text search (/results?q=) or a direct condition (/remedy/:id)
  useEffect(() => {
    let alive = true
    setLoading(true); setErr(''); setData(null); stopSpeaking(); clearHighlight(); setSpeaking(false)
    const run = id
      ? api(`/api/conditions/${id}`).then((r) => ({ ...r, matched_terms: [], alternatives: [], query: '' }))
      : api('/api/search', { method: 'POST', body: { query: q, lang: LOCALES[lang] } })
    run.then((r) => { if (alive) setData(r) }).catch((e) => alive && setErr(e.message)).finally(() => alive && setLoading(false))
    return () => { alive = false; stopSpeaking(); clearHighlight() }
    // the language is intentionally part of the key: native-script queries are translated server-side
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, id, lang === 'en' ? 'en' : 'x'])

  const r = data?.result
  useEffect(() => {
    if (!r) return
    api(`/api/articles?category=${r.category}`).then((a) => setArticles(a.articles)).catch(() => {})
    setSelected({ kind: 'pose', key: sequenceFor(r.category).poses[0] })
  }, [r])

  const seq = r ? sequenceFor(r.category) : null

  // ---- one batched translation call for all dynamic English text on the page
  const explain = useMemo(() => (r ? buildExplanation(r, data.matched_terms) : null), [r, data])
  const share = useMemo(() => (r ? ingredientShare(r) : []), [r])
  const slots = useMemo(() => (r ? doseSlots(r) : []), [r])
  // the dataset splits "Light, warm, freshly cooked meals; avoid cold food" at every comma; rebuild whole sentences
  const dietItems = useMemo(() => (r ? r.diet.join(', ').split(/;\s*/).map((x) => x.charAt(0).toUpperCase() + x.slice(1)) : []), [r])
  const bundle = useMemo(() => {
    if (!r) return []
    return [
      r.condition, r.uses, r.dosage, r.cautions, r.advantage, r.allopathic_medicine, r.allopathic_side_effects, ...(r.ingredients || []), ...(r.medicines || []),
      ...dietItems, ...r.yoga, ...r.symptoms,
      ...explain.herbs.map((h) => h.action), ...explain.physiology,
      ...seq.poses.map((p) => POSES[p].en),
    ]
  }, [r, explain, seq, dietItems])
  const { out, translated } = useTranslated(bundle)
  const tr = useMemo(() => { const m = new Map(); bundle.forEach((b, i) => m.set(b, out[i])); return (s) => m.get(s) ?? s }, [bundle, out])

  // ---- voice assistant: reads the ENTIRE page, in the selected language, block by block
  const stopReading = () => { stopSpeaking(); clearHighlight(); setSpeaking(false) }
  const listen = async () => {
    if (speaking) { stopReading(); return }
    setSpeaking(true); setVoiceNote('')
    await whenTranslated()                              // wait until the page text is fully translated
    const blocks = collectReadable(pageRef.current)     // exactly what is on screen
    const pieces = blocks.flatMap((b, bi) => splitForSpeech(b.text).map((text) => ({ text, bi })))
    if (!pieces.length) { setSpeaking(false); return }
    // if the text could not be translated, read it with an English voice instead of mispronouncing it
    const spokenLang = lang !== 'en' && translationFailed() ? 'en' : lang
    if (spokenLang !== lang) setVoiceNote(t('voice.englishFallback'))
    speakSequence(pieces, {
      lang: spokenLang, gender, tone,
      onPiece: (i) => highlightBlock(blocks[pieces[i].bi].el),
      onEnd: () => { clearHighlight(); setSpeaking(false) },
    })
  }
  useEffect(() => {              // spoken answer after a voice search
    if (r && state?.voice && !id) { const timer = setTimeout(listen, 700); return () => clearTimeout(timer) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [r])

  // ---- feedback
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [fbDone, setFbDone] = useState(false)
  const sendFeedback = async (e) => {
    e.preventDefault()
    if (!rating) return
    await api('/api/feedback', { method: 'POST', body: { rating, comment, condition: r.condition } })
    setFbDone(true)
  }

  // ------------------------------------------------------------------ states
  const top = <div className="border-b border-forest-100 bg-gradient-to-b from-forest-100/70 to-transparent"><div className="container-page py-6"><SearchPanel initial={q} compact /></div></div>
  if (loading) return <>{top}<div className="grid h-[50vh] place-items-center text-forest-600"><Loader2 className="animate-spin" size={36} /></div></>
  if (err) return <>{top}<div className="container-page py-16 text-center"><p className="card card-pad mx-auto max-w-lg text-clay-600">{err}</p></div></>
  if (!r) return (
    <>{top}
      <div className="container-page py-20 text-center">
        <Leaf className="mx-auto text-forest-300" size={56} />
        <h1 className="h-display mt-4 text-4xl">{t('res.none.title')}</h1>
        <p className="mx-auto mt-2 max-w-md text-forest-700">{t('res.none.d', { q })}</p>
        <Link to="/conditions" className="btn-primary mt-6">{t('nav.conditions')}</Link>
      </div>
    </>
  )

  const shortName = r.condition.replace(/\s*\(.*?\)\s*/g, ' ').trim()
  const trShort = tr(r.condition).replace(/\s*\(.*?\)\s*/g, ' ').trim()
  const nav = [['overview', t('res.nav.overview')], ['why', t('res.nav.why')], ['charts', t('res.nav.charts')], ['diet', t('res.nav.diet')], ['yoga', t('res.nav.yoga')], ['articles', t('res.nav.articles')]]
  const selItem = selected.kind === 'pose' ? POSES[selected.key] : selected.kind === 'pr' ? PRANAYAMA[selected.key] : MEDITATIONS[selected.key]
  const selShape = selected.kind === 'pose' ? selected.key : selItem?.shape

  return (
    <>
      {top}
      <div className="container-page py-8" ref={pageRef}>
        {/* ------------------------------------------------------- header */}
        <header className="card card-pad relative overflow-hidden">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-forest-200/50 blur-2xl" />
          <div className="relative flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-3xl">
              <div className="mb-3 flex flex-wrap gap-2">
                <span className="chip">{t(`cat.${r.category}`)}</span>
                {r.dosha_list.map((d) => <span key={d} className={`chip !border-transparent ${dosh(d)}`}>{t(`dosha.${d}`)}</span>)}
              </div>
              <h1 className="h-display text-4xl sm:text-5xl">{tr(r.condition)}</h1>
              {q && <p className="mt-2 text-sm text-forest-600">{t('res.youSearched')}: <b data-no-translate>“{q}”</b>{data.english_query && data.english_query !== q && <> → <i data-no-translate>{data.english_query}</i></>}</p>}
              <p className="mt-4 text-lg text-forest-900/85"><b className="text-forest-700">{t('res.symptoms')}:</b> {r.symptoms.map(tr).join(' · ')}</p>
            </div>
            <div className="flex flex-col items-stretch gap-3">
              <button onClick={listen} data-no-read className={speaking ? 'btn-danger' : 'btn-primary'}>
                {speaking ? <><Square size={16} /> {t('voice.stop')}</> : <><Volume2 size={16} /> {t('voice.listen')}</>}
              </button>
              {data.strength && (
                <div className="rounded-2xl bg-forest-50 p-3 text-center" title={t('res.strengthHint')}>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-forest-500">{t('res.strength')}</div>
                  <div className="font-display text-3xl font-bold text-forest-700">{data.strength}%</div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-forest-100"><div className="h-full rounded-full bg-forest-500" style={{ width: `${data.strength}%` }} /></div>
                </div>
              )}
            </div>
          </div>
          {voiceNote && <p data-no-read className="relative mt-3 text-xs font-semibold text-clay-600">{voiceNote}</p>}
          {!translated && lang !== 'en' && <p data-no-read className="relative mt-3 flex items-center gap-2 text-xs text-forest-500"><Info size={14} /> {t('translate.notice')}</p>}
        </header>

        {/* sticky section nav */}
        <div data-no-read className="no-print sticky top-16 z-20 -mx-4 mt-4 overflow-x-auto px-4 py-2 thin-scroll sm:mx-0 sm:px-0">
          <div className="inline-flex gap-1 rounded-full border border-forest-100 bg-white/90 p-1 shadow-soft backdrop-blur">
            {nav.map(([k, label]) => <a key={k} href={`#${k}`} className="whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-bold text-forest-700 hover:bg-forest-100">{label}</a>)}
          </div>
        </div>

        <div className="mt-4 space-y-6">
          {/* ----------------------------------------------- remedy overview */}
          <Card id="overview" icon={Pill} title={t('res.remedy')}>
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <div className="label">{t('res.medicine')}</div>
                <ul className="space-y-2">{r.medicines.map((m) => <li key={m} className="rounded-2xl bg-forest-700 px-5 py-3 font-display text-2xl font-semibold text-cream-50">{m}</li>)}</ul>
                <div className="label mt-5">{t('res.ingredients')}</div>
                <div className="flex flex-wrap gap-2">{r.ingredients.map((i) => <span key={i} className="chip"><Leaf size={12} /> {tr(i)}</span>)}</div>
              </div>
              <dl className="space-y-4 text-[15px]">
                <div><dt className="label">{t('res.dosage')}</dt><dd className="font-semibold text-forest-900">{tr(r.dosage)}</dd></div>
                <div><dt className="label">{t('res.uses')}</dt><dd>{tr(r.uses)}</dd></div>
                <div className="rounded-2xl bg-saffron-300/20 p-4"><dt className="label flex items-center gap-1.5 !text-saffron-600"><AlertTriangle size={14} /> {t('res.cautions')}</dt><dd>{tr(r.cautions)}</dd></div>
              </dl>
            </div>
          </Card>

          <PreparationPreview ingredients={(r.ingredients || []).map(tr)} />

          {/* ----------------------- preparation video: just a green button that opens YouTube (no player on the page) */}
          {r.video && (
            <div id="video" className="no-print">
              {r.video.thumb ? (
                /* thumbnail card: looks like a video, a click opens the YouTube video in a new tab */
                <a href={r.video.url} target="_blank" rel="noopener noreferrer" aria-label={t('video.watch')}
                  className="group relative block aspect-video w-full max-w-xl overflow-hidden rounded-3xl bg-gradient-to-br from-forest-800 to-forest-950 shadow-soft">
                  <img src={`https://i.ytimg.com/vi/${r.video.id}/hqdefault.jpg`} alt="" loading="lazy" referrerPolicy="no-referrer"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                    className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-red-600 text-white shadow-lg transition group-hover:scale-110">
                    <PlayCircle size={34} />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-4 text-sm font-bold text-white drop-shadow">{t('video.watch')}</span>
                </a>
              ) : (
                <a href={r.video.url} target="_blank" rel="noopener noreferrer"
                  className="btn-primary w-full justify-center py-4 text-base shadow-soft sm:w-auto sm:px-8">
                  <PlayCircle size={22} /> {t('video.watch')}
                </a>
              )}
            </div>
          )}

          {/* ----------------------------------------------- explainability */}
          <Card id="why" icon={Atom} title={t('why.title')} tone="!bg-gradient-to-br from-white to-forest-50/80">
            <p className="mb-6 max-w-3xl text-forest-800/85">{t('why.intro')}</p>
            <div className="grid gap-5 lg:grid-cols-3">
              {/* 1 · match */}
              <div className="rounded-3xl border border-forest-100 bg-white p-5">
                <div className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-forest-800"><span className="grid h-7 w-7 place-items-center rounded-full bg-forest-700 text-sm text-white">1</span> {t('why.match')}</div>
                {explain.matched.length ? (
                  <><p className="mb-3 text-sm text-forest-700">{t('why.matchD')}</p><div className="flex flex-wrap gap-2">{explain.matched.map((m) => <span key={m} className="chip !bg-saffron-300/30 !border-saffron-300">“{m}”</span>)}</div></>
                ) : <p className="text-sm text-forest-700">{t('why.matchBrowse')}</p>}
                <p className="mt-4 text-sm text-forest-700">{t('why.matchDosha')}: {explain.doshas.map((d) => <b key={d.name} style={{ color: d.color }}>{t(`dosha.${d.name}`)} </b>)}</p>
              </div>
              {/* 2 · doshas */}
              <div className="rounded-3xl border border-forest-100 bg-white p-5 lg:col-span-2">
                <div className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-forest-800"><span className="grid h-7 w-7 place-items-center rounded-full bg-forest-700 text-sm text-white">2</span> {t('why.balance')}</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {explain.doshas.map((d) => (
                    <div key={d.name} className="rounded-2xl p-4" style={{ background: `${d.color}14`, borderLeft: `4px solid ${d.color}` }}>
                      <div className="font-display text-2xl font-semibold" style={{ color: d.color }}>{t(`dosha.${d.name}`)} <span className="text-xs font-bold uppercase tracking-wider opacity-70">{t(`dosha.${d.name}.el`)}</span></div>
                      <p className="mt-1 text-sm text-forest-900/85"><b>{t('why.when')}:</b> {t(`dosha.${d.name}.imb`)}.</p>
                      <p className="mt-1 text-sm text-forest-900/85"><b>{t('why.how')}:</b> {t(`dosha.${d.name}.rem`)}.</p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-sm text-forest-700">{t('why.action')}: <i>{tr(r.uses)}</i></p>
              </div>
            </div>
            {/* 3 · herbs */}
            <div className="mt-5 rounded-3xl border border-forest-100 bg-white p-5">
              <div className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-forest-800"><span className="grid h-7 w-7 place-items-center rounded-full bg-forest-700 text-sm text-white">3</span> <FlaskConical size={18} /> {t('why.compounds')}</div>
              <div className="overflow-x-auto thin-scroll">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead><tr className="border-b border-forest-100 text-xs font-extrabold uppercase tracking-wider text-forest-500"><th className="py-2 pr-4">{t('why.herb')}</th><th className="pr-4">{t('why.compound')}</th><th className="pr-4">{t('why.effect')}</th><th>{t('why.doshaEffect')}</th></tr></thead>
                  <tbody>{explain.herbs.map((h) => (
                    <tr key={h.label} className="border-b border-forest-50 align-top">
                      <td className="py-3 pr-4 font-bold text-forest-900">{h.label}</td>
                      <td className="pr-4 text-forest-700">{h.compounds}</td>
                      <td className="pr-4">{tr(h.action)}</td>
                      <td><div className="flex flex-wrap gap-1">{h.dosha.map((d) => <span key={d} className="chip !py-0.5">{d}</span>)}</div></td>
                    </tr>))}</tbody>
                </table>
              </div>
            </div>
            {/* 4 · body */}
            <div className="mt-5 rounded-3xl border border-forest-100 bg-white p-5">
              <div className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-forest-800"><span className="grid h-7 w-7 place-items-center rounded-full bg-forest-700 text-sm text-white">4</span> <Heart size={18} /> {t('why.body')}</div>
              <ul className="space-y-2">{explain.physiology.map((p) => <li key={p} className="flex gap-3 text-[15px]"><Leaf size={16} className="mt-1 shrink-0 text-forest-500" /><span>{tr(p)}</span></li>)}</ul>
            </div>
            <p className="mt-4 flex gap-2 text-xs text-forest-500"><Info size={14} className="mt-0.5 shrink-0" /> {t('why.evidence')}</p>
          </Card>

          {/* --------------------------------------------------------- charts */}
          <Card id="charts" icon={Scale} title={t('charts.title')}>
            <p className="mb-5 max-w-3xl text-sm text-forest-700">{t('charts.note')}</p>
            <div className="grid gap-6 lg:grid-cols-3">
              <figure><figcaption className="mb-1 text-center font-display text-xl font-semibold text-forest-800">{t('charts.herbs')}</figcaption><Donut data={share} center={{ value: share.length, label: t('charts.parts') }} /></figure>
              <figure><figcaption className="mb-1 text-center font-display text-xl font-semibold text-forest-800">{t('charts.dose')}</figcaption><Donut data={slots} center={{ value: slots.length + '×', label: t('charts.perDay') }} /><p className="text-center text-xs text-forest-500">{tr(r.dosage)}</p></figure>
              <figure><figcaption className="mb-1 text-center font-display text-xl font-semibold text-forest-800">{t('charts.phases')}</figcaption><Donut data={TREATMENT_PHASES.map((p) => ({ name: p.name, value: p.value }))} center={{ value: 12, label: t('charts.weeks') }} /></figure>
            </div>
          </Card>

          {/* ------------------------------------------------ diet & compare */}
          <Card id="diet" icon={Salad} title={t('res.diet')}>
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <div className="label">{t('res.diet')}</div>
                <ul className="space-y-2">{dietItems.map((d, i) => <li key={i} className="flex gap-3"><Leaf size={16} className="mt-1 shrink-0 text-forest-500" /><span>{tr(d)}</span></li>)}</ul>
              </div>
              <div>
                <div className="label">{t('res.lifestyle')}</div>
                <ul className="space-y-2">{r.yoga.map((d, i) => <li key={i} className="flex gap-3"><Wind size={16} className="mt-1 shrink-0 text-lotus-500" /><span>{tr(d)}</span></li>)}</ul>
              </div>
            </div>
            <div className="mt-8 overflow-hidden rounded-3xl border border-forest-100">
              <div className="grid bg-forest-700 px-5 py-3 font-display text-lg font-semibold text-white sm:grid-cols-2"><span>🌿 {t('cmp.ayur')}</span><span className="hidden sm:block">💊 {t('cmp.allo')}</span></div>
              <div className="grid gap-px bg-forest-100 sm:grid-cols-2">
                <div className="bg-white p-5 text-sm"><b>{r.medicines.map(tr).join(', ')}</b><p className="mt-2 text-forest-800/85">{tr(r.advantage)}</p></div>
                <div className="bg-white p-5 text-sm"><div className="mb-2 font-display text-lg font-semibold text-forest-800 sm:hidden">💊 {t('cmp.allo')}</div><b>{tr(r.allopathic_medicine)}</b><p className="mt-2 text-forest-800/85">{t('cmp.side')}: {tr(r.allopathic_side_effects)}</p></div>
              </div>
            </div>
          </Card>

          {/* ------------------------------------------------------------ yoga */}
          <Card id="yoga" icon={Wind} title={t('yoga.title')}>
            <p className="mb-6 max-w-3xl text-sm text-forest-700">{t('yoga.intro')}</p>
            <YogaInfographic
              title={t('yoga.infoTitle', { name: trShort })}
              poseKeys={seq.poses}
              englishNames={seq.poses.map((p) => tr(POSES[p].en))}
              footer={t('yoga.practice', { benefit: t(`benefit.${r.category}`) })} />

            <h3 className="mb-3 mt-10 font-display text-2xl font-semibold text-forest-900">{t('yoga.guide')}</h3>
            <div className="grid gap-2 sm:grid-cols-4 lg:grid-cols-8">
              {seq.poses.map((p) => (
                <button key={p} onClick={() => setSelected({ kind: 'pose', key: p })} aria-pressed={selected.kind === 'pose' && selected.key === p}
                  className={`rounded-2xl border p-1.5 text-center transition ${selected.kind === 'pose' && selected.key === p ? 'border-forest-600 bg-forest-50 ring-2 ring-forest-300' : 'border-forest-100 bg-white hover:border-forest-300'}`}>
                  <YogaFigure shape={p} className="w-full" />
                  <div className="truncate px-1 pb-1 text-[11px] font-extrabold text-forest-800">{POSES[p].sa}</div>
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div>
                <div className="label flex items-center gap-1.5"><Wind size={13} /> {t('yoga.pranayama')}</div>
                <div className="flex flex-wrap gap-2">{seq.pranayama.map((k) => (
                  <button key={k} onClick={() => setSelected({ kind: 'pr', key: k })} className={`chip !px-4 !py-2 text-sm transition hover:bg-forest-100 ${selected.kind === 'pr' && selected.key === k ? '!bg-forest-700 !text-white' : ''}`}>{PRANAYAMA[k].sa}</button>))}</div>
              </div>
              <div>
                <div className="label flex items-center gap-1.5"><Clock size={13} /> {t('yoga.meditation')}</div>
                <div className="flex flex-wrap gap-2">{seq.meditation.map((k) => (
                  <button key={k} onClick={() => setSelected({ kind: 'med', key: k })} className={`chip !px-4 !py-2 text-sm transition hover:bg-forest-100 ${selected.kind === 'med' && selected.key === k ? '!bg-forest-700 !text-white' : ''}`}>{MEDITATIONS[k].sa}</button>))}</div>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-forest-100 bg-gradient-to-br from-white to-forest-50 p-5 sm:p-7">
              {selItem && <PracticePanel key={selected.kind + selected.key} item={selItem} shape={selShape} />}
            </div>
          </Card>

          {/* -------------------------------------------------------- articles */}
          <Card id="articles" icon={BookOpen} title={t('articles.title')}>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {articles.slice(0, 6).map((a) => (
                <button key={a.id} onClick={() => setOpenArticle(a)} className="group flex flex-col rounded-3xl border border-forest-100 bg-white p-5 text-left transition hover:-translate-y-1 hover:shadow-soft">
                  <span className="chip self-start">{t(`cat.${a.category}`)}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-forest-900">{a.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-forest-800/75">{a.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-extrabold text-forest-700">{t('articles.read')} <ArrowRight size={15} className="transition group-hover:translate-x-1" /> <span className="ml-auto text-xs font-bold text-forest-400">{a.read_min} {t('articles.min')}</span></span>
                </button>
              ))}
            </div>
            {!articles.length && <p className="text-sm text-forest-500">—</p>}
          </Card>

          {/* alternatives + feedback */}
          <div className="grid gap-6 lg:grid-cols-2">
            {data.alternatives.length > 0 && (
              <section className="card card-pad">
                <h2 className="mb-4 font-display text-2xl font-semibold text-forest-900">{t('res.alternatives')}</h2>
                <ul className="space-y-2">{data.alternatives.map((a) => (
                  <li key={a.id}><Link to={`/remedy/${a.id}`} className="flex items-center justify-between gap-3 rounded-2xl border border-forest-100 bg-white px-4 py-3 hover:bg-forest-50">
                    <span><b className="text-forest-900">{a.condition}</b><span className="block text-xs text-forest-600">{a.medicine}</span></span><ArrowRight size={16} className="shrink-0 text-forest-500" /></Link></li>))}</ul>
              </section>
            )}
            <section data-no-read className="card card-pad">
              <h2 className="mb-1 font-display text-2xl font-semibold text-forest-900">{t('fb.title')}</h2>
              {fbDone ? <p className="mt-3 rounded-2xl bg-forest-50 p-4 font-semibold text-forest-700">🌿 {t('fb.thanks')}</p> : (
                <form onSubmit={sendFeedback} className="mt-3 space-y-3">
                  <div className="flex gap-1" role="radiogroup" aria-label={t('fb.title')}>{[1, 2, 3, 4, 5].map((n) => (
                    <button type="button" key={n} onClick={() => setRating(n)} role="radio" aria-checked={rating === n} aria-label={`${n}`}><Star size={30} className={n <= rating ? 'fill-saffron-400 text-saffron-500' : 'text-forest-200'} /></button>))}</div>
                  <textarea className="field" rows={3} placeholder={t('fb.placeholder')} value={comment} onChange={(e) => setComment(e.target.value)} maxLength={500} />
                  <button className="btn-primary" disabled={!rating}><Send size={15} /> {t('fb.send')}</button>
                </form>)}
            </section>
          </div>

          <p className="rounded-3xl border border-saffron-300 bg-saffron-300/15 p-5 text-sm text-forest-900"><b>⚠ {t('disclaimer.title')}:</b> {t('disclaimer')}</p>
        </div>
      </div>
      {openArticle && <ArticleModal article={openArticle} onClose={() => setOpenArticle(null)} />}
    </>
  )
}
