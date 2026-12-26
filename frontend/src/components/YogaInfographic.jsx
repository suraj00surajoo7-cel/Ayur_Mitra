import { useMemo, useRef } from 'react'
import { Download } from 'lucide-react'
import { buildFigure, fitFigure, COLORS } from '../data/figure'
import { SHAPES } from '../data/poseShapes'
import { POSES } from '../data/yoga'
import { FigureShapes } from './YogaFigure'
import { useSettings } from '../context/SettingsContext'

/**
 * The shareable "Yoga Poses for <condition>" infographic:
 * cream paper texture · bold sans title with a leaf icon · 2-column grid of 8 flat
 * vector poses (mauve yoga wear) · Sanskrit name in bold black with the English name
 * underneath in a lighter weight · footer "Practice daily for <benefit> 💛".
 * It is one self-contained SVG so it can be downloaded as a crisp PNG or SVG.
 */
const W = 800, COL = 340, CELL_H = 276, HEAD = 128, FOOT = 96
const FONT = '"Nunito Sans","Noto Sans Kannada","Noto Sans Tamil","Noto Sans Telugu",Arial,Helvetica,sans-serif'

export default function YogaInfographic({ title, poseKeys, footer, englishNames }) {
  const { t } = useSettings()
  const ref = useRef(null)
  const rows = Math.ceil(poseKeys.length / 2)
  const H = HEAD + rows * CELL_H + FOOT

  const cells = useMemo(() => poseKeys.map((k) => {
    const fig = buildFigure(SHAPES[k])
    return { k, prims: fig.prims, transform: fitFigure(fig, { w: COL, h: 196, pad: 8, maxScale: 2.3 }).transform }
  }), [poseKeys])

  const serialise = () => {
    const clone = ref.current.cloneNode(true)
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    clone.setAttribute('width', W * 2); clone.setAttribute('height', H * 2)
    return new XMLSerializer().serializeToString(clone)
  }
  const fileName = `yoga-poses-${title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`
  const downloadPng = () => {
    const url = URL.createObjectURL(new Blob([serialise()], { type: 'image/svg+xml;charset=utf-8' }))
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2
      c.getContext('2d').drawImage(img, 0, 0)
      c.toBlob((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = fileName + '.png'; a.click() })
      URL.revokeObjectURL(url)
    }
    img.src = url
  }
  const downloadSvg = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([serialise()], { type: 'image/svg+xml' })); a.download = fileName + '.svg'; a.click()
  }

  return (
    <div>
      <div className="no-print mb-3 flex flex-wrap justify-end gap-2">
        <button onClick={downloadPng} className="btn-ghost"><Download size={16} /> {t('yoga.downloadPng')}</button>
        <button onClick={downloadSvg} className="btn-ghost"><Download size={16} /> SVG</button>
      </div>
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="mx-auto block w-full max-w-[820px] rounded-3xl shadow-soft" role="img" aria-label={title} fontFamily={FONT}>
        <defs>
          {/* subtle paper grain */}
          <filter id="paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n" />
            <feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .36  0 0 0 0 .2  0 0 0 .09 0" />
          </filter>
        </defs>
        <rect width={W} height={H} fill="#f6ecd5" />
        <rect width={W} height={H} filter="url(#paper)" />
        <rect x="14" y="14" width={W - 28} height={H - 28} rx="22" fill="none" stroke="#d9c7a0" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />

        {/* title with leaf icon (leaf sits just left of the estimated text width) */}
        {(() => {
          const fs = title.length > 34 ? 34 : 42
          const est = Math.min(title.length * fs * 0.56, W - 130)
          const cx = W / 2 + 22
          return (
            <g>
              <text x={cx} y="72" textAnchor="middle" fontSize={fs} fontWeight="800" fill="#2b2118" letterSpacing="-0.5">{title}</text>
              <g transform={`translate(${cx - est / 2 - 42} 34) scale(.95)`}>
                <path d="M16 2C5 10 2 22 8 36c2 4 5 7 8 8 3-1 6-4 8-8C30 22 27 10 16 2z" fill="#6f9a64" />
                <path d="M16 12v30" stroke="#f6ecd5" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M16 24l-6-5M16 31l7-6" stroke="#f6ecd5" strokeWidth="2" strokeLinecap="round" />
              </g>
            </g>
          )
        })()}
        <path d={`M${W / 2 - 60} 98h120`} stroke="#c9a85a" strokeWidth="3" strokeLinecap="round" />

        {/* 2-column grid */}
        {cells.map((c, i) => {
          const col = i % 2, row = Math.floor(i / 2)
          const x = col === 0 ? (W - 2 * COL) / 3 : (W - 2 * COL) / 3 * 2 + COL
          const y = HEAD + row * CELL_H
          const p = POSES[c.k]
          return (
            <g key={c.k + i} transform={`translate(${x} ${y})`}>
              <rect width={COL} height="196" rx="20" fill="#fbf5e6" stroke="#eadfc2" />
              <rect x="40" y="184" width={COL - 80} height="5" rx="2.5" fill={COLORS.mat} />
              <g transform={c.transform}><FigureShapes prims={c.prims} /></g>
              <text x={COL / 2} y="226" textAnchor="middle" fontSize="21" fontWeight="800" fill="#111">{p.sa}</text>
              <text x={COL / 2} y="250" textAnchor="middle" fontSize="15.5" fontWeight="400" fill="#7d725f">{englishNames?.[i] ?? p.en}</text>
            </g>
          )
        })}

        {/* footer */}
        <text x={W / 2} y={H - 40} textAnchor="middle" fontSize="18" fill="#6c604d" fontStyle="italic">{footer} 💛</text>
      </svg>
    </div>
  )
}
