import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, CalendarClock, Flame, History, Loader2, Search } from 'lucide-react'
import { Bars, Donut, DOSHA_COLORS, Trend } from '../components/charts'
import { api } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'
import { store } from '../lib/storage'

const Stat = ({ icon: Icon, label, value, sub }) => (
  <div className="card card-pad">
    <div className="mb-3 grid h-10 w-10 place-items-center rounded-2xl bg-forest-100 text-forest-700"><Icon size={20} /></div>
    <div className="font-display text-4xl font-bold text-forest-800">{value}</div>
    <div className="text-xs font-extrabold uppercase tracking-wider text-forest-500">{label}</div>
    {sub && <div className="mt-1 truncate text-xs text-forest-600">{sub}</div>}
  </div>
)
const Panel = ({ title, children, className = '' }) => <section className={`card card-pad ${className}`}><h2 className="mb-3 font-display text-2xl font-semibold text-forest-900">{title}</h2>{children}</section>

/** Personal dashboard: usage metrics, recommendation history and charts of what the user searched. */
export default function Dashboard() {
  const { user } = useAuth()
  const { t } = useSettings()
  const [d, setD] = useState(null)
  const [err, setErr] = useState('')
  useEffect(() => { api('/api/dashboard').then(setD).catch((e) => setErr(e.message)) }, [])
  if (err) return <div className="container-page py-20 text-center text-clay-600">{err}</div>
  if (!d) return <div className="grid h-[60vh] place-items-center text-forest-600"><Loader2 className="animate-spin" size={32} /></div>

  const prakriti = store.get('am.prakriti')
  const mainDosha = d.doshas[0]?.name
  const catName = (n) => { const slug = Object.keys(CAT_FALLBACK).find((k) => CAT_FALLBACK[k] === n); return slug ? t(`cat.${slug}`) : n }

  return (
    <div className="container-page py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><div className="eyebrow">{t('dash.eyebrow')}</div><h1 className="h-display mt-1 text-4xl sm:text-5xl">{t('dash.hello')}, {user.name || user.email.split('@')[0]} 🌿</h1></div>
        {prakriti && <span className="chip !px-4 !py-2 text-sm">{t('dash.prakriti')}: <b>{prakriti.split('-').map((x) => t(`dosha.${x}`)).join(' – ')}</b></span>}
      </header>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat icon={Search} label={t('dash.searches')} value={d.total} />
        <Stat icon={Activity} label={t('dash.logins')} value={d.logins} />
        <Stat icon={Flame} label={t('dash.focus')} value={mainDosha ? t(`dosha.${mainDosha}`) : '—'} sub={d.top[0]?.condition} />
        <Stat icon={CalendarClock} label={t('dash.last')} value={<span className="text-xl">{d.last_login.split(' ')[0]}</span>} sub={d.last_login.split(' ').slice(1).join(' ')} />
      </div>

      {d.total === 0 ? (
        <div className="card card-pad mt-8 text-center"><p className="text-forest-700">{t('dash.empty')}</p><Link to="/" className="btn-primary mt-4">{t('nav.home')}</Link></div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Panel title={t('dash.byCategory')}><Donut data={d.categories.map((c) => ({ ...c, name: catName(c.name) }))} unit="" center={{ value: d.total, label: t('dash.searches') }} /></Panel>
          <Panel title={t('dash.byDosha')}><Donut data={d.doshas.map((c) => ({ ...c, name: t(`dosha.${c.name}`), key: c.name }))} unit="" colors={Object.fromEntries(d.doshas.map((c) => [t(`dosha.${c.name}`), DOSHA_COLORS[c.name]]))} /></Panel>
          <Panel title={t('dash.medicines')}><Donut data={d.medicines} unit="" /></Panel>
          <Panel title={t('dash.timeline')} className="lg:col-span-2"><Trend data={d.timeline} /></Panel>
          <Panel title={t('dash.top')}><Bars layout="vertical" data={d.top.slice(0, 6).map((x) => ({ name: x.condition.replace(/\s*\(.*?\)/, ''), value: x.value }))} height={260} /></Panel>
          <Panel title={t('dash.history')} className="lg:col-span-3">
            <div className="overflow-x-auto thin-scroll"><table className="w-full min-w-[640px] text-left text-sm">
              <thead><tr className="border-b border-forest-100 text-xs font-extrabold uppercase tracking-wider text-forest-500"><th className="py-2">{t('dash.when')}</th><th>{t('dash.query')}</th><th>{t('dash.condition')}</th><th>{t('res.medicine')}</th><th>Dosha</th></tr></thead>
              <tbody>{d.history.map((h, i) => (
                <tr key={i} className="border-b border-forest-50"><td className="py-2.5 pr-3 text-forest-600">{h.at}</td><td className="pr-3">{h.query}</td>
                  <td className="pr-3 font-bold">{h.id ? <Link className="text-forest-700 underline" to={`/remedy/${h.id}`}>{h.condition}</Link> : h.condition}</td><td className="pr-3">{h.medicine}</td><td><span className="chip !py-0.5">{h.dosha}</span></td></tr>))}</tbody>
            </table></div>
          </Panel>
        </div>
      )}
    </div>
  )
}

// backend returns category display names; map them back to slugs so the chart labels follow the UI language
const CAT_FALLBACK = {
  digestive: 'Digestive Health', liver: 'Liver & Detox', respiratory: 'Respiratory Health', metabolic: 'Metabolism & Weight', heart: 'Heart & Circulation',
  joints: 'Joints, Bones & Muscles', mind: 'Mind, Sleep & Stress', neuro: 'Head & Nervous System', skin: 'Skin Care', hair: 'Hair Care', urinary: 'Urinary & Kidney',
  womens: "Women's Health", mens: "Men's Health", ent: 'Eyes, Ears, Throat & Mouth', immunity: 'Immunity & Fever',
}
