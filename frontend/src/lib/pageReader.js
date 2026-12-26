/**
 * Collects the readable text of a page area, in reading order, as blocks
 * ([{ el, text }]) - headings, paragraphs, list items, table cells, chips, article cards ...
 * Text that is hidden, inside <svg>/<script>, or marked data-no-read is skipped.
 * Because it reads the live DOM *after* the page translator ran, the voice always speaks
 * exactly what the user sees, in the selected language.
 */
const EXCLUDE = 'script,style,noscript,textarea,input,select,svg,[data-no-read],[aria-hidden="true"]'
const LETTER = /\p{L}/u
const blockCache = new WeakMap()

function blockOf(el) {
  let cur = el
  while (cur && cur.parentElement) {
    let d = blockCache.get(cur)
    if (d === undefined) { d = getComputedStyle(cur).display; blockCache.set(cur, d) }
    if (!d.startsWith('inline') && d !== 'contents') return cur
    cur = cur.parentElement
  }
  return el
}

const ATOMIC = /^inline-(flex|block|grid|table)$/
/** The chip / badge (inline-flex, inline-block ...) a text node sits in, below its block - items are read as a comma list. */
function unitOf(node, block) {
  let el = node.parentElement
  while (el && el !== block) {
    let d = blockCache.get(el)
    if (d === undefined) { d = getComputedStyle(el).display; blockCache.set(el, d) }
    if (ATOMIC.test(d)) return el
    el = el.parentElement
  }
  return null
}

const visible = (el) => !!(el.getClientRects().length) && getComputedStyle(el).visibility !== 'hidden'

/** Symbols that should not be spoken. */
const clean = (s) => s
  .replace(/[\u2193\u2191\u2192\u2190\u00b7\u2022|\u2605\u2606\u2713\u2714\u26a0\ufe0f]/g, ' ')
  .replace(/[\u201c\u201d]/g, '')
  .replace(/\s+/g, ' ').trim()

export function collectReadable(root) {
  if (!root) return []
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const pe = n.parentElement
      if (!pe || !n.nodeValue.trim() || pe.closest(EXCLUDE)) return NodeFilter.FILTER_REJECT
      return NodeFilter.FILTER_ACCEPT
    },
  })
  const blocks = []
  const index = new Map()
  while (tw.nextNode()) {
    const n = tw.currentNode
    const el = blockOf(n.parentElement)
    if (!visible(el)) continue
    let b = index.get(el)
    if (!b) { b = { el, parts: [] }; index.set(el, b); blocks.push(b) }
    b.parts.push({ t: n.nodeValue, unit: unitOf(n, el) })
  }
  return blocks
    .map((b) => {
      let joined = ''
      b.parts.forEach((p, i) => {
        const prev = b.parts[i - 1]
        const sep = !prev ? '' : (prev.unit !== p.unit && (prev.unit || p.unit)) ? ', ' : ' '
        joined += sep + p.t
      })
      let text = clean(joined).replace(/,\s*,/g, ',')
      if (text && !/[.!?\u0964:;,]$/.test(text)) text += '.'            // a pause after every block
      return { el: b.el, text }
    })
    .filter((b) => LETTER.test(b.text))
}

/* ---------- highlight the block that is being read ---------- */
let current = null
export function highlightBlock(el) {
  clearHighlight()
  if (!el) return
  current = el
  el.classList.add('reading-now')
  try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }) } catch { /* */ }
}
export function clearHighlight() {
  if (current) current.classList.remove('reading-now')
  current = null
}
