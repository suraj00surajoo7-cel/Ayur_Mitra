import { memo, useMemo } from 'react'
import { buildFigure, fitFigure, COLORS } from '../data/figure'
import { SHAPES } from '../data/poseShapes'

/** Renders the primitives produced by the figure engine as SVG elements. */
export const FigureShapes = ({ prims }) => prims.map((p, i) => {
  if (p.k === 'circle') return <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill={p.c} opacity={p.o} />
  if (p.k === 'ell') return <ellipse key={i} cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} fill={p.c} opacity={p.o} transform={p.rot ? `rotate(${p.rot} ${p.cx} ${p.cy})` : undefined} />
  if (p.k === 'fill') return <path key={i} d={p.d} fill={p.c} opacity={p.o} />
  return <path key={i} d={p.d} fill="none" stroke={p.c} strokeWidth={p.w} opacity={p.o} strokeLinecap="round" strokeLinejoin="round" />
})

/** A single pose illustration (female figure in mauve yoga wear on a mat). */
function YogaFigure({ shape, w = 190, h = 128, maxScale = 1.35, className = '', mat = true, title }) {
  const { prims, transform } = useMemo(() => {
    const fig = buildFigure(SHAPES[shape] || SHAPES.tadasana)
    return { prims: fig.prims, transform: fitFigure(fig, { w, h, pad: 8, maxScale }).transform }
  }, [shape, w, h, maxScale])
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} role="img" aria-label={title}>
      {title && <title>{title}</title>}
      {mat && <rect x={w * 0.1} y={h - 9} width={w * 0.8} height="4.5" rx="2.25" fill={COLORS.mat} />}
      <g transform={transform}><FigureShapes prims={prims} /></g>
    </svg>
  )
}
export default memo(YogaFigure)
