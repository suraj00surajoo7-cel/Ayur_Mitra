import { useFirstImage } from '../lib/useImage'

/** Uses images/logo.(png|svg|webp|jpg) when you upload one, otherwise the built-in leaf mark. */
export default function Logo({ className = 'h-9 w-9' }) {
  const custom = useFirstImage('logo', ['png', 'svg', 'webp', 'jpg', 'jpeg'])
  if (custom) return <img src={custom} alt="AyurMitra" className={`${className} object-contain`} />
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#1f3d2b" />
      <path d="M32 11c11 8 15 19 9 31-3 6-9 10-9 10s-6-4-9-10c-6-12-2-23 9-31z" fill="#7fae6e" />
      <path d="M32 18v32M32 30l-7-6M32 38l8-7" stroke="#1f3d2b" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="54" r="4" fill="#e0a030" />
    </svg>
  )
}
