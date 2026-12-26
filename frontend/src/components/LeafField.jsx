import { useMemo } from 'react'

/**
 * Falling & swirling leaves for the login page.
 * Two nested elements per leaf: the outer one falls (keyframes `leaf-fall`, driven by
 * Tailwind's animate-leaf-fall) and the inner SVG swirls/flips (`leaf-swirl`). Sizes,
 * speeds, delays and colours are randomised once with a seeded generator so every
 * render looks identical (no flicker on re-render). Hidden for reduced-motion users.
 */
const COLORS = ['#7fae6e', '#96b98c', '#527d49', '#bfd5b8', '#d6a93c', '#e8ac3e', '#6f9a64', '#c9825f']
const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

const LEAF_A = 'M12 1C5 7 3 15 7 24c1.6 3.4 4 6 5 7 1-1 3.4-3.6 5-7 4-9 2-17-5-23z'
const LEAF_B = 'M2 22C6 8 18 2 30 3c-1 12-8 22-22 24z'

export default function LeafField({ count = 24 }) {
  const leaves = useMemo(() => {
    const r = rng(42)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: r() * 100,
      size: 18 + r() * 34,
      fall: 11 + r() * 12,
      swirl: 4 + r() * 4,
      delay: -r() * 22,
      drift: (r() - 0.5) * 220,
      color: COLORS[Math.floor(r() * COLORS.length)],
      shape: r() > 0.45 ? LEAF_A : LEAF_B,
      blur: r() > 0.8 ? 1.5 : 0,
      opacity: 0.55 + r() * 0.4,
    }))
  }, [count])

  return (
    <div className="leaf-layer pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {leaves.map((l) => (
        <span key={l.id} className="absolute top-0 animate-leaf-fall"
          style={{ left: `${l.left}%`, animationDuration: `${l.fall}s`, animationDelay: `${l.delay}s`, '--drift': `${l.drift}px`, opacity: l.opacity, filter: l.blur ? `blur(${l.blur}px)` : undefined }}>
          <svg viewBox="0 0 32 32" width={l.size} height={l.size} className="animate-leaf-swirl"
            style={{ animationDuration: `${l.swirl}s`, animationDelay: `${l.delay}s` }}>
            <path d={l.shape} fill={l.color} />
            <path d="M12 6v22" stroke="rgba(255,255,255,.35)" strokeWidth="1" fill="none" />
          </svg>
        </span>
      ))}
    </div>
  )
}
