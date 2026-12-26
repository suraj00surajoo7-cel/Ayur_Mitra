import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { api } from '../lib/api'
import { useSettings } from '../context/SettingsContext'

/** Browse all 100 conditions, filter by body system or free text. */
export default function Conditions() {
  const { t } = useSettings()
  const [list, setList] = useState([])
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  useEffect(() => { api('/api/conditions').then((r) => setList(r.conditions)).catch(() => {}) }, [])
  const cats = useMemo(() => [...new Set(list.map((c) => c.category))], [list])
  const shown = list.filter((c) => (cat === 'all' || c.category === cat) && (!q || (c.condition + c.keywords.join(' ') + c.medicine).toLowerCase().includes(q.toLowerCase())))
  return (
    <div className="container-page py-12">
      <div className="mb-8 text-center"><div className="eyebrow">{t('browse.eyebrow')}</div><h1 className="h-display mt-2 text-5xl">{t('browse.title')}</h1></div>
      <div className="relative mx-auto mb-6 max-w-xl"><Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-forest-400" /><input className="field !rounded-full !pl-12" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('browse.filter')} /></div>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {['all', ...cats].map((c) => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-4 py-1.5 text-sm font-bold transition ${cat === c ? 'border-forest-700 bg-forest-700 text-white' : 'border-forest-200 bg-white/70 text-forest-700 hover:bg-forest-50'}`}>{c === 'all' ? t('browse.all') : t(`cat.${c}`)}</button>))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <Link key={c.id} to={`/remedy/${c.id}`} className="card card-pad group transition hover:-translate-y-1">
            <div className="flex items-start justify-between gap-2"><span className="chip">{t(`cat.${c.category}`)}</span><span className="text-xs font-extrabold text-forest-400">#{c.id}</span></div>
            <h2 className="mt-3 font-display text-2xl font-semibold leading-tight text-forest-900">{c.condition}</h2>
            <p className="mt-1 text-sm text-forest-700">{c.medicine}</p>
            <div className="mt-3 text-xs font-bold text-saffron-600">{c.dosha}</div>
          </Link>))}
      </div>
      {!shown.length && <p className="py-16 text-center text-forest-500">—</p>}
    </div>
  )
}
