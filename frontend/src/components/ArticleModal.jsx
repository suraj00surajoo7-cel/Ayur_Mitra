import { useEffect, useMemo } from 'react'
import { Clock, X } from 'lucide-react'
import { useTranslated } from '../lib/translate'
import { useSettings } from '../context/SettingsContext'

export default function ArticleModal({ article, onClose }) {
  const { t } = useSettings()
  const paras = useMemo(() => article.body.split(/\n\s*\n/), [article])
  const texts = useMemo(() => [article.title, ...paras], [article, paras])
  const { out, loading } = useTranslated(texts)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-forest-950/60 p-4 backdrop-blur-sm animate-fade-in" onMouseDown={onClose} role="dialog" aria-modal="true">
      <article onMouseDown={(e) => e.stopPropagation()} className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-cream-50 p-7 shadow-2xl thin-scroll sm:p-10">
        <button onClick={onClose} className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-forest-100 text-forest-800 hover:bg-forest-200" aria-label="Close"><X size={18} /></button>
        <div className="eyebrow">{t(`cat.${article.category}`)}</div>
        <h3 className="h-display mt-2 pr-8 text-3xl sm:text-4xl">{out[0]}</h3>
        <div className="mt-2 flex items-center gap-2 text-xs font-bold text-forest-500"><Clock size={13} /> {article.read_min} {t('articles.min')} {loading && '· …'}</div>
        <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-forest-900/90">{out.slice(1).map((p, i) => <p key={i}>{p}</p>)}</div>
      </article>
    </div>
  )
}
