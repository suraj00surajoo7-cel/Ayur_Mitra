// Renders every pose into one contact sheet (dev tool):  node scripts/pose-sheet.mjs out.html
import { writeFileSync } from 'node:fs'
import { buildFigure, fitFigure, COLORS } from '../src/data/figure.js'
import { SHAPES } from '../src/data/poseShapes.js'

const W = 190, H = 128
const cell = (name) => {
  const fig = buildFigure(SHAPES[name])
  const { transform } = fitFigure(fig, { w: W, h: H, pad: 6 })
  const body = fig.prims.map((p) => {
    const o = p.o != null ? ` opacity="${p.o}"` : ''
    if (p.k === 'circle') return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" fill="${p.c}"${o}/>`
    if (p.k === 'ell') return `<ellipse cx="${p.cx}" cy="${p.cy}" rx="${p.rx}" ry="${p.ry}" fill="${p.c}"${o} transform="rotate(${p.rot} ${p.cx} ${p.cy})"/>`
    if (p.k === 'fill') return `<path d="${p.d}" fill="${p.c}"${o}/>`
    return `<path d="${p.d}" fill="none" stroke="${p.c}" stroke-width="${p.w}"${o} stroke-linecap="round" stroke-linejoin="round"/>`
  }).join('')
  return `<div style="display:inline-block;margin:4px;background:#f6efdc;border-radius:8px;text-align:center;font:12px sans-serif">
  <svg width="${W*2.2}" height="${H*2.2}" viewBox="0 0 ${W} ${H}"><rect x="20" y="${H-7}" width="${W-40}" height="4" rx="2" fill="${COLORS.mat}"/><g transform="${transform}">${body}</g></svg><div>${name}</div></div>`
}
const names = process.argv[3] ? process.argv[3].split(',') : Object.keys(SHAPES)
writeFileSync(process.argv[2], `<body style="background:#fff;margin:0">${names.map(cell).join('')}</body>`)
