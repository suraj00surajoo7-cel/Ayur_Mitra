/**
 * Page-wide translator.
 *
 * Whatever page is on screen (search results, remedies, yoga, articles, dashboard ...), every
 * visible English text node and the placeholder / title / aria-label / alt attributes are
 * translated into the language chosen in the selector. Nothing has to be wired up per component:
 *
 *   1. Curated UI strings (src/i18n/*.js) are matched first - instant, offline, exact.
 *   2. Everything else (dataset text, medicine / herb / compound names, articles ...) goes to
 *      POST /api/translate in batches. The server caches each sentence in SQLite, and this module
 *      keeps an in-memory cache too, so every sentence is fetched at most once.
 *
 * Only text-node values and attributes are changed - never the element structure - so React keeps
 * working. A MutationObserver translates anything React renders later (route changes, modals, ...).
 * Switching back to English restores the original text.
 */
import { api } from './api'
import { translations } from '../i18n'

const ATTRS = ['placeholder', 'title', 'aria-label', 'alt']
const SKIP = 'script,style,noscript,textarea,code,pre,option,[data-no-translate],[translate="no"]'
const BATCH = 40          // strings per request
const PARALLEL = 2        // requests in flight at once

// leading / trailing symbols that are kept as they are: digits, arrows, bullets, quotes, punctuation
const EDGE = '[\\s\\d%.,:;!?\\u2193\\u2191\\u2192\\u2190\\u00b7\\u2022|\\u2026\\u201c\\u201d"\'\\u2018\\u2019\\u2013\\u2014\\-+\\u00d7*/]'
const SPLIT = new RegExp(`^(${EDGE}*)([\\s\\S]*?)(${EDGE}*)$`)
const LATIN = /[A-Za-z]/g
const NON_LATIN = /[^\u0000-\u024F\u2000-\u2BFF\s\d]/g       // letters of another script (Telugu, Hindi ...)

let lang = 'en'
let started = false
let observer = null
let timer = null
let inflight = 0

const textRecs = new WeakMap()          // text node  -> { orig, out, lang }
const attrRecs = new WeakMap()          // element    -> Map(attr -> { orig, out, lang })
const memo = new Map()                  // `${lang}|${core}` -> translation
const failed = new Set()                // keys the server could not translate (kept in English)
const asked = new Set()                 // keys already requested
const waiting = new Set()               // nodes / [el, attr] waiting for the network
const dirtyNodes = new Set()
const dirtyAttrEls = new Set()
const listeners = new Set()

const emit = () => listeners.forEach((f) => f())
export const subscribe = (f) => { listeners.add(f); return () => listeners.delete(f) }
export const isTranslating = () => inflight > 0 || waiting.size > 0
export const translationFailed = () => lang !== 'en' && failed.size > 0

// ---------------------------------------------------------------- curated glossary
const glossaryCache = {}
function glossary(code) {
  if (glossaryCache[code]) return glossaryCache[code]
  const map = new Map()
  const en = translations.en, tl = translations[code]
  if (tl) {
    Object.keys(en).forEach((k) => {
      const src = en[k], dst = tl[k]
      if (typeof src === 'string' && typeof dst === 'string' && dst !== src && !src.includes('{')) {
        map.set(src.trim(), dst.trim())
        map.set(src.trim().toLowerCase(), dst.trim())
      }
    })
  }
  return (glossaryCache[code] = map)
}

// ---------------------------------------------------------------- helpers
function parts(source) {
  const m = SPLIT.exec(source)
  if (!m) return null
  const lead = m[1], trail = m[3]
  const core = m[2].replace(/\s+/g, ' ').trim()
  const latin = (core.match(LATIN) || []).length
  if (latin < 2) return null
  if ((core.match(NON_LATIN) || []).length > latin) return null          // already mostly translated
  if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(core) || /^https?:\/\//i.test(core)) return null
  return { lead, core, trail }
}

function lookup(core) {
  const g = glossary(lang)
  const hit = g.get(core) ?? g.get(core.toLowerCase())
  if (hit) return hit
  const key = lang + '|' + core
  if (memo.has(key)) return memo.get(key)
  if (failed.has(key)) return core
  return undefined                       // needs the network
}

function assemble(p, out) {
  let trail = p.trail
  if (/[.!?]/.test(trail)) out = out.replace(/[.\u0964!?]+$/, '')    // do not double the full stop
  return p.lead + out + trail
}

// ---------------------------------------------------------------- visiting nodes
function visitText(node, need) {
  const cur = node.nodeValue
  if (!cur) return
  const rec = textRecs.get(node)
  const ours = rec && cur === rec.out
  if (ours && rec.lang === lang) return
  const source = ours ? rec.orig : cur
  const p = lang === 'en' ? null : parts(source)
  if (!p) {
    if (ours) { node.nodeValue = rec.orig; textRecs.delete(node) }
    return
  }
  const out = lookup(p.core)
  if (out === undefined) { need.add(p.core); waiting.add(node); return }
  waiting.delete(node)
  const val = assemble(p, out)
  if (val !== cur) node.nodeValue = val
  textRecs.set(node, { orig: source, out: val, lang })
}

function visitAttrs(el, need) {
  if (!el.getAttribute) return
  ATTRS.forEach((name) => {
    if (!el.hasAttribute(name)) return
    const cur = el.getAttribute(name)
    let m = attrRecs.get(el)
    const rec = m && m.get(name)
    const ours = rec && cur === rec.out
    if (ours && rec.lang === lang) return
    const source = ours ? rec.orig : cur
    const p = lang === 'en' ? null : parts(source)
    if (!p) {
      if (ours) { el.setAttribute(name, rec.orig); m.delete(name) }
      return
    }
    const out = lookup(p.core)
    if (out === undefined) { need.add(p.core); waiting.add([el, name]); return }
    const val = assemble(p, out)
    if (val !== cur) el.setAttribute(name, val)
    if (!m) { m = new Map(); attrRecs.set(el, m) }
    m.set(name, { orig: source, out: val, lang })
  })
}

function walk(root, need) {
  if (!root) return
  if (root.nodeType === 3) {
    if (!root.parentElement || !root.parentElement.closest(SKIP)) visitText(root, need)
    return
  }
  if (root.nodeType !== 1 || root.closest(SKIP)) return
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const pe = n.parentElement
      return pe && !pe.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    },
  })
  const nodes = []
  while (tw.nextNode()) nodes.push(tw.currentNode)
  nodes.forEach((n) => visitText(n, need))
  const sel = ATTRS.map((a) => `[${a}]`).join(',')
  if (root.matches(sel)) visitAttrs(root, need)
  root.querySelectorAll(sel).forEach((el) => { if (!el.closest(SKIP)) visitAttrs(el, need) })
}

// ---------------------------------------------------------------- network
async function fetchBatch(batch, L) {
  inflight++; emit()
  try {
    const r = await api('/api/translate', { method: 'POST', body: { texts: batch, lang: L } })
    if (L !== lang) return
    batch.forEach((c, i) => {
      const out = r.translated && r.translations && r.translations[i]
      if (out && out.trim() && out !== c) memo.set(L + '|' + c, out)
      else failed.add(L + '|' + c)
    })
  } catch {
    if (L === lang) batch.forEach((c) => failed.add(L + '|' + c))
  } finally {
    inflight--
  }
}

async function request(need) {
  const L = lang
  const list = [...need].filter((c) => { const k = L + '|' + c; return !memo.has(k) && !failed.has(k) && !asked.has(k) })
  list.forEach((c) => asked.add(L + '|' + c))
  const batches = []
  for (let i = 0; i < list.length; i += BATCH) batches.push(list.slice(i, i + BATCH))
  let next = 0
  const worker = async () => {
    while (next < batches.length) {
      const b = batches[next++]
      await fetchBatch(b, L)
      if (L === lang) rescanWaiting()
    }
  }
  await Promise.all(Array.from({ length: Math.min(PARALLEL, batches.length) }, worker))
  emit()
}

function rescanWaiting() {
  const need = new Set()
  ;[...waiting].forEach((w) => {
    if (Array.isArray(w)) { waiting.delete(w); if (w[0].isConnected) visitAttrs(w[0], need) }
    else { waiting.delete(w); if (w.isConnected) visitText(w, need) }
  })
  if (need.size) request(need)
  if (observer) observer.takeRecords()
  emit()
}

// ---------------------------------------------------------------- scheduling
function run() {
  timer = null
  const need = new Set()
  const nodes = [...dirtyNodes]; dirtyNodes.clear()
  const els = [...dirtyAttrEls]; dirtyAttrEls.clear()
  nodes.forEach((n) => { if (n.isConnected) walk(n, need) })
  els.forEach((e) => { if (e.isConnected && !e.closest(SKIP)) visitAttrs(e, need) })
  if (need.size) request(need)
  if (observer) observer.takeRecords()        // drop the mutations we caused ourselves
  emit()
}

function schedule(delay = 120) {
  if (timer) return
  timer = setTimeout(run, delay)
}

function fullScan() {
  dirtyNodes.add(document.body)
  if (timer) clearTimeout(timer)
  run()
}

export function startPageTranslator() {
  if (started || typeof document === 'undefined') return
  started = true
  observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'childList') r.addedNodes.forEach((n) => dirtyNodes.add(n))
      else if (r.type === 'characterData') dirtyNodes.add(r.target)
      else if (r.type === 'attributes') dirtyAttrEls.add(r.target)
    }
    if (lang !== 'en' || dirtyNodes.size || dirtyAttrEls.size) schedule()
  })
  observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS })
  fullScan()
}

export function stopPageTranslator() {
  if (observer) observer.disconnect()
  observer = null; started = false
}

/** Switch the page language. Restores English text first when going back to English. */
export function setPageLanguage(code) {
  const next = (code || 'en').split('-')[0]
  if (next === lang && started) return
  lang = next
  failed.clear(); asked.clear(); waiting.clear()
  if (started) fullScan()
}

/** Retry strings the server could not translate earlier (e.g. after the network came back). */
export function retryTranslation() { failed.clear(); asked.clear(); if (started) fullScan() }

/** Resolves when every pending translation has been applied (or after `timeout` ms). */
export function whenTranslated(timeout = 25000) {
  return new Promise((resolve) => {
    const t0 = Date.now()
    const check = () => {
      if (!timer && !isTranslating() && !dirtyNodes.size) return resolve(true)
      if (Date.now() - t0 > timeout) return resolve(false)
      setTimeout(check, 150)
    }
    check()
  })
}
