import { Link } from 'react-router-dom'
import { BarChart3, ClipboardList, Flower2, ListChecks } from 'lucide-react'
import LeafField from '../components/LeafField'
import SearchPanel from '../components/SearchPanel'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'
import { useFirstImage } from '../lib/useImage'

/**
 * Landing page (shown after login): the prominent search bar for symptoms / diseases with the
 * language dropdown, voice-assistant selector and voice-search button, plus quick links.
 * Background: images/landing-bg.jpg if you upload one, otherwise a calm built-in gradient.
 */
export default function Landing() {
  const { user } = useAuth()
  const { t } = useSettings()
  const photo = useFirstImage('landing-bg')
  const dark = !!photo
  const name = user?.name || user?.email || ''

  const cards = [
    { to: '/yoga-planner', icon: Flower2, k: 'yoga', title: t('nav.yoga') },
    { to: '/body-type', icon: ClipboardList, k: 'quiz', title: t('nav.bodyType') },
    { to: '/conditions', icon: ListChecks, k: 'cond', title: t('nav.conditions') },
    { to: '/dashboard', icon: BarChart3, k: 'dash', title: t('nav.dashboard') },
  ]

  return (
    <div className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden">
      {photo ? (
        <>
          <img src={photo} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/30 to-black/60" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-100 via-cream-50 to-cream-100" />
          <div className="absolute -left-24 top-10 -z-10 h-80 w-80 animate-breathe rounded-full bg-saffron-300/25 blur-3xl" />
          <div className="absolute -right-24 bottom-10 -z-10 h-96 w-96 animate-breathe rounded-full bg-forest-300/30 blur-3xl" />
        </>
      )}
      <LeafField count={10} />

      <div className="container-page relative z-10 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className={`mx-auto inline-flex max-w-full items-center gap-2 truncate rounded-full border px-4 py-1.5 text-xs font-extrabold uppercase tracking-[.18em] ${dark ? 'border-white/30 bg-white/10 text-saffron-300 backdrop-blur' : 'border-forest-200 bg-white/70 text-saffron-600'}`}>
            🌿 {t('landing.hello', { name })}
          </div>
          <h1 className={`mt-5 font-display text-4xl font-semibold leading-tight sm:text-6xl ${dark ? 'text-white drop-shadow-lg' : 'text-forest-900'}`}>{t('landing.title')}</h1>
          <p className={`mx-auto mt-3 max-w-xl text-base sm:text-lg ${dark ? 'text-cream-100' : 'text-forest-800/80'}`}>{t('landing.sub')}</p>
          <div className="mt-9"><SearchPanel dark={dark} /></div>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className={`mb-4 text-center text-xs font-extrabold uppercase tracking-[.25em] ${dark ? 'text-cream-100/80' : 'text-forest-500'}`}>{t('landing.explore')}</div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ to, icon: Icon, k, title }) => (
              <Link key={k} to={to} className="card card-pad group transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-forest-100 text-forest-700 transition group-hover:bg-forest-700 group-hover:text-white"><Icon size={22} /></div>
                <h3 className="font-display text-2xl font-semibold text-forest-900">{title}</h3>
                <p className="mt-1 text-sm text-forest-800/75">{t(`landing.card.${k}`)}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
