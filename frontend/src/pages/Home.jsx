import { Link } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, Brain, Flower2, Languages, Leaf, Mic, Scale, Search, Sparkles, Wind } from 'lucide-react'
import BuddhaScene from '../components/BuddhaScene'
import LeafField from '../components/LeafField'
import YogaFigure from '../components/YogaFigure'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'
import { DOSHAS } from '../data/herbs'
import { useMediaQuery } from '../lib/useMediaQuery'

const Section = ({ id, eyebrow, title, children, className = '' }) => (
  <section id={id} className={`container-page scroll-mt-20 py-16 sm:py-24 ${className}`}>
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="h-display mt-3 text-4xl sm:text-5xl">{title}</h2>
    </div>
    {children}
  </section>
)

export default function Home() {
  const { t } = useSettings()
  const { user } = useAuth()
  const start = user ? '/landing' : '/login'
  const narrow = useMediaQuery('(max-width: 767px)')

  const steps = [
    { icon: Search, k: 's1' }, { icon: Brain, k: 's2' }, { icon: Scale, k: 's3' }, { icon: Flower2, k: 's4' },
  ]
  const features = [
    { icon: Mic, k: 'voice' }, { icon: Languages, k: 'lang' }, { icon: BookOpenCheck, k: 'explain' }, { icon: Wind, k: 'yoga' },
  ]

  return (
    <>
      {/* ------------------------------------------------ hero: Buddha + nature */}
      <div className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <BuddhaScene compact={narrow} />
        <LeafField count={22} />
        <div className="container-page relative z-10 pb-20 pt-28 text-center"><div className="lg:mr-auto lg:max-w-[700px]">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[.2em] text-saffron-300 backdrop-blur">
            <Leaf size={14} /> {t('hero.eyebrow')}
          </div>
          <h1 className="mx-auto max-w-3xl font-display text-5xl font-semibold leading-[1.05] text-white drop-shadow-lg sm:text-6xl lg:text-7xl">{t('hero.title')}</h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-cream-100 drop-shadow sm:text-lg">{t('hero.subtitle')}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link to={start} className="btn-gold !px-8 !py-4 text-base shadow-lg">{user ? t('hero.ctaIn') : t('hero.cta')} <ArrowRight size={18} /></Link>
            <a href="#how" className="btn border border-white/40 bg-white/15 !px-6 !py-4 text-white backdrop-blur hover:bg-white/25">{t('hero.cta2')}</a>
          </div>
          <a href="#about" className="mt-12 inline-block text-xs font-bold uppercase tracking-[.25em] text-cream-100/80 hover:text-white">↓ {t('hero.scroll')}</a>
        </div></div>
      </div>

      {/* ------------------------------------------------------------- about */}
      <Section id="about" eyebrow={t('about.eyebrow')} title={t('about.title')}>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-5 text-lg leading-relaxed text-forest-900/85">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              {[['100+', t('stats.conditions')], ['4', t('stats.languages')], ['15', t('stats.systems')]].map(([n, l]) => (
                <div key={l} className="card p-4 text-center"><div className="font-display text-4xl font-bold text-forest-700">{n}</div><div className="text-xs font-extrabold uppercase tracking-wider text-forest-500">{l}</div></div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map(({ icon: Icon, k }) => (
              <div key={k} className="card card-pad transition hover:-translate-y-1">
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-forest-100 text-forest-700"><Icon size={22} /></div>
                <h3 className="font-display text-2xl font-semibold text-forest-900">{t(`feat.${k}.t`)}</h3>
                <p className="mt-1 text-sm text-forest-800/75">{t(`feat.${k}.d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------- how it works */}
      <div className="bg-gradient-to-b from-forest-50/0 via-forest-100/60 to-forest-50/0">
        <Section id="how" eyebrow={t('how.eyebrow')} title={t('how.title')}>
          <ol className="relative grid gap-6 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-9 hidden h-0.5 bg-gradient-to-r from-transparent via-forest-300 to-transparent md:block" aria-hidden="true" />
            {steps.map(({ icon: Icon, k }, i) => (
              <li key={k} className="relative text-center">
                <div className="relative mx-auto mb-4 grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border-4 border-cream-100 bg-forest-700 text-white shadow-soft">
                  <Icon size={28} />
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-saffron-400 text-sm font-extrabold text-forest-950">{i + 1}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-forest-900">{t(`how.${k}.t`)}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm text-forest-800/75">{t(`how.${k}.d`)}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {Object.entries(DOSHAS).map(([name, d]) => (
              <div key={name} className="card card-pad overflow-hidden" style={{ borderTop: `5px solid ${d.color}` }}>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-3xl font-semibold" style={{ color: d.color }}>{t(`dosha.${name}`)}</h3>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-forest-500">{t(`dosha.${name}.el`)}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-forest-800/80">{t(`dosha.${name}.d`)}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center"><Link to="/body-type" className="btn-primary"><Sparkles size={16} /> {t('how.quiz')}</Link></div>
        </Section>
      </div>

      {/* -------------------------------------------------------- yoga teaser */}
      <section className="container-page pb-6">
        <div className="card overflow-hidden bg-gradient-to-br from-forest-800 to-forest-900 text-white">
          <div className="grid items-center gap-6 p-8 sm:p-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="eyebrow !text-saffron-300">{t('teaser.eyebrow')}</div>
              <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">{t('teaser.title')}</h2>
              <p className="mt-4 max-w-lg text-forest-100">{t('teaser.d')}</p>
              <Link to="/results?q=indigestion" className="btn-gold mt-6">{t('teaser.cta')}</Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['bhujangasana', 'ardhamatsyendrasana', 'setubandhasana', 'vrikshasana'].map((k) => (
                <div key={k} className="rounded-2xl bg-cream-100 p-1"><YogaFigure shape={k} className="w-full" /></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ final call to action */}
      <section className="container-page py-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-700 to-forest-900 px-6 py-14 text-center text-white shadow-soft">
          <LeafField count={10} />
          <div className="relative z-10">
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">{t('home.cta.title')}</h2>
            <p className="mx-auto mt-3 max-w-xl text-forest-100">{t('home.cta.d')}</p>
            <Link to={start} className="btn-gold mt-7 !px-8 !py-4 text-base">{user ? t('hero.ctaIn') : t('hero.cta')} <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
