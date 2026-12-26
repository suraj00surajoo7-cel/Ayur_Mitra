import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Eye, EyeOff, LayoutDashboard, Loader2, LogOut, MessageSquare, Pencil, Plus, Search, Star, Trash2, Users } from 'lucide-react'
import { Bars, Donut, DOSHA_COLORS, Trend } from '../components/charts'
import { api } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'

const Stat = ({ icon: Icon, label, value }) => (
  <div className="card card-pad"><div className="mb-2 grid h-10 w-10 place-items-center rounded-2xl bg-forest-100 text-forest-700"><Icon size={20} /></div>
    <div className="font-display text-4xl font-bold text-forest-800">{value}</div><div className="text-xs font-extrabold uppercase tracking-wider text-forest-500">{label}</div></div>)
const Panel = ({ title, children, className = '' }) => <section className={`card card-pad ${className}`}><h2 className="mb-3 font-display text-2xl font-semibold text-forest-900">{title}</h2>{children}</section>

const CATS = ['general', 'digestive', 'liver', 'respiratory', 'metabolic', 'heart', 'joints', 'mind', 'neuro', 'skin', 'hair', 'urinary', 'womens', 'mens', 'ent', 'immunity']
const blank = { title: '', category: 'general', summary: '', body: '', read_min: 4, published: true }

/** Admin management panel: overview analytics, users, articles (CRUD) and feedback logs. */
export default function Admin() {
  const { adminLogout } = useAuth()
  const { t } = useSettings()
  const nav = useNavigate()
  const [d, setD] = useState(null)
  const [tab, setTab] = useState('overview')
  const [err, setErr] = useState('')
  const [edit, setEdit] = useState(null)
  const [saving, setSaving] = useState(false)

  const load = useCallback(() => api('/api/admin/overview').then(setD).catch((e) => setErr(e.message)), [])
  useEffect(() => { load() }, [load])
  if (err) return <div className="container-page py-20 text-center text-clay-600">{err}</div>
  if (!d) return <div className="grid h-[60vh] place-items-center text-forest-600"><Loader2 className="animate-spin" size={32} /></div>

  const s = d.stats
  const saveArticle = async (e) => {
    e.preventDefault(); setSaving(true); setErr('')
    try {
      if (edit.id) await api(`/api/admin/articles/${edit.id}`, { method: 'PUT', body: edit })
      else await api('/api/admin/articles', { method: 'POST', body: edit })
      setEdit(null); await load()
    } catch (x) { setErr(x.message) } finally { setSaving(false) }
  }
  const del = async (url) => { if (window.confirm(t('admin.confirm'))) { await api(url, { method: 'DELETE' }); load() } }

  const tabs = [['overview', LayoutDashboard, t('admin.overview')], ['users', Users, t('admin.users')], ['articles', BookOpen, t('admin.articles')], ['feedback', MessageSquare, t('admin.feedback')]]

  return (
    <div className="container-page py-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><div className="eyebrow">{t('admin.eyebrow')}</div><h1 className="h-display mt-1 text-4xl sm:text-5xl">{t('admin.title')}</h1></div>
        <button className="btn-ghost" onClick={async () => { await adminLogout(); nav('/admin/login') }}><LogOut size={16} /> {t('nav.logout')}</button>
      </header>
      <div className="mb-6 flex gap-1 overflow-x-auto rounded-full border border-forest-100 bg-white/80 p-1 thin-scroll">
        {tabs.map(([k, Icon, label]) => (
          <button key={k} onClick={() => setTab(k)} className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold transition ${tab === k ? 'bg-forest-700 text-white' : 'text-forest-700 hover:bg-forest-50'}`}><Icon size={16} />{label}</button>))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            <Stat icon={Users} label={t('admin.users')} value={s.users} />
            <Stat icon={Search} label={t('dash.searches')} value={s.searches} />
            <Stat icon={LayoutDashboard} label={t('dash.logins')} value={s.logins} />
            <Stat icon={BookOpen} label={t('admin.articles')} value={s.articles} />
            <Stat icon={Star} label={t('admin.avg')} value={s.avg_rating ?? '—'} />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <Panel title={t('admin.timeline')} className="lg:col-span-2"><Trend data={d.timeline} /></Panel>
            <Panel title={t('dash.byDosha')}><Donut unit="" data={d.doshas} colors={DOSHA_COLORS} height={230} /></Panel>
            <Panel title={t('admin.popular')} className="lg:col-span-2"><Bars layout="vertical" data={d.top.map((x) => ({ name: x.condition.replace(/\s*\(.*?\)/, ''), value: x.value }))} height={320} /></Panel>
            <Panel title={t('dash.byCategory')}><Donut unit="" data={d.categories} height={300} /></Panel>
            <Panel title={t('admin.logins')} className="lg:col-span-3"><div className="max-h-72 overflow-auto thin-scroll"><table className="w-full text-left text-sm"><tbody>{d.logins.map((l, i) => <tr key={i} className="border-b border-forest-50"><td className="py-2">{l.email}</td><td className="text-forest-600">{l.login_at}</td></tr>)}</tbody></table></div></Panel>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <Panel title={`${t('admin.users')} (${d.users.length})`}>
          <div className="overflow-x-auto thin-scroll"><table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-forest-100 text-xs font-extrabold uppercase tracking-wider text-forest-500"><th className="py-2">Email</th><th>{t('auth.name')}</th><th>{t('admin.registered')}</th><th>{t('dash.logins')}</th><th>{t('dash.searches')}</th><th>{t('dash.last')}</th><th /></tr></thead>
            <tbody>{d.users.map((u) => (
              <tr key={u.email} className="border-b border-forest-50"><td className="py-3 font-bold">{u.email}</td><td>{u.name || '—'}</td><td className="text-forest-600">{u.registered_at}</td><td>{u.logins}</td><td>{u.searches}</td><td className="text-forest-600">{u.last_login}</td>
                <td><button onClick={() => del(`/api/admin/users/${encodeURIComponent(u.email)}`)} className="rounded-full p-2 text-clay-500 hover:bg-clay-300/30" aria-label="Delete"><Trash2 size={16} /></button></td></tr>))}</tbody>
          </table></div>
        </Panel>
      )}

      {tab === 'articles' && (
        <div className="space-y-6">
          {edit ? (
            <Panel title={edit.id ? t('admin.editArticle') : t('admin.newArticle')}>
              <form onSubmit={saveArticle} className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2"><label className="label">{t('admin.f.title')}</label><input required className="field" value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} /></div>
                <div><label className="label">{t('admin.f.category')}</label><select className="field" value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })}>{CATS.map((c) => <option key={c} value={c}>{c === 'general' ? t('admin.general') : t(`cat.${c}`)}</option>)}</select></div>
                <div><label className="label">{t('admin.f.read')}</label><input type="number" min="1" max="60" className="field" value={edit.read_min} onChange={(e) => setEdit({ ...edit, read_min: e.target.value })} /></div>
                <div className="md:col-span-2"><label className="label">{t('admin.f.summary')}</label><input className="field" value={edit.summary} onChange={(e) => setEdit({ ...edit, summary: e.target.value })} /></div>
                <div className="md:col-span-2"><label className="label">{t('admin.f.body')}</label><textarea required rows={10} className="field" value={edit.body} onChange={(e) => setEdit({ ...edit, body: e.target.value })} /><p className="mt-1 text-xs text-forest-500">{t('admin.f.hint')}</p></div>
                <label className="flex items-center gap-2 text-sm font-bold text-forest-700"><input type="checkbox" checked={edit.published} onChange={(e) => setEdit({ ...edit, published: e.target.checked })} /> {t('admin.f.published')}</label>
                <div className="flex justify-end gap-2 md:col-span-2"><button type="button" className="btn-ghost" onClick={() => setEdit(null)}>{t('admin.cancel')}</button><button className="btn-primary" disabled={saving}>{saving ? '…' : t('admin.save')}</button></div>
              </form>
            </Panel>
          ) : (
            <Panel title={`${t('admin.articles')} (${d.articles.length})`}>
              <button className="btn-primary mb-4" onClick={() => setEdit({ ...blank })}><Plus size={16} /> {t('admin.newArticle')}</button>
              <ul className="divide-y divide-forest-100">{d.articles.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center gap-3 py-3">
                  <div className="min-w-0 flex-1"><div className="truncate font-bold text-forest-900">{a.title}</div><div className="text-xs text-forest-500">{a.category === 'general' ? t('admin.general') : t(`cat.${a.category}`)} · {a.read_min} min · {a.created_at}</div></div>
                  <span className="chip">{a.published ? <Eye size={12} /> : <EyeOff size={12} />} {a.published ? t('admin.live') : t('admin.draft')}</span>
                  <button className="rounded-full p-2 text-forest-700 hover:bg-forest-100" onClick={() => setEdit({ ...a, published: !!a.published })} aria-label="Edit"><Pencil size={16} /></button>
                  <button className="rounded-full p-2 text-clay-500 hover:bg-clay-300/30" onClick={() => del(`/api/admin/articles/${a.id}`)} aria-label="Delete"><Trash2 size={16} /></button>
                </li>))}</ul>
            </Panel>
          )}
        </div>
      )}

      {tab === 'feedback' && (
        <Panel title={`${t('admin.feedback')} (${d.feedback.length})`}>
          {!d.feedback.length && <p className="text-forest-500">{t('admin.noFeedback')}</p>}
          <ul className="space-y-3">{d.feedback.map((f) => (
            <li key={f.id} className="flex flex-wrap items-start gap-3 rounded-2xl border border-forest-100 bg-white p-4">
              <div className="flex shrink-0">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={16} className={n <= f.rating ? 'fill-saffron-400 text-saffron-500' : 'text-forest-200'} />)}</div>
              <div className="min-w-0 flex-1"><div className="text-sm font-bold text-forest-900">{f.condition || '—'} <span className="font-normal text-forest-500">· {f.user} · {f.created_at}</span></div>{f.comment && <p className="mt-1 text-sm text-forest-800/85">{f.comment}</p>}</div>
              <button className="rounded-full p-2 text-clay-500 hover:bg-clay-300/30" onClick={() => del(`/api/admin/feedback/${f.id}`)} aria-label="Delete"><Trash2 size={16} /></button>
            </li>))}</ul>
        </Panel>
      )}
    </div>
  )
}
