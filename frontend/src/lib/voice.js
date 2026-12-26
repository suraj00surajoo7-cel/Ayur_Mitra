/**
 * Voice layer: speech-to-text (search by voice) and text-to-speech (assistant).
 *
 * RECOGNITION – tries, in order:
 *   1. On-device Web Speech API  (`processLocally = true`) – works fully OFFLINE when the
 *      browser has the language pack (Chrome/Edge 139+: the pack downloads once, then runs locally).
 *   2. Standard Web Speech API   – the browser's own recogniser (Chrome sends audio to its
 *      speech service, so this needs internet; this is how Kannada/Tamil/Telugu work on most PCs).
 *   3. Server fallback           – record a few seconds with MediaRecorder and POST to /api/transcribe
 *      (Google Cloud Speech) when the server is configured for it.
 *
 * SYNTHESIS – tries, in order:
 *   1. Server neural voice (/tts → edge-tts) with the chosen male/female voice & tone (needs internet)
 *   2. Browser speechSynthesis with the best matching installed voice (works offline if the OS has the voice)
 */

export const LOCALES = { en: 'en-IN', kn: 'kn-IN', ta: 'ta-IN', te: 'te-IN', hi: 'hi-IN' }

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null
export const speechRecognitionSupported = () => !!SR || (typeof MediaRecorder !== 'undefined')

/** Probe whether this browser can recognise `locale` on-device (offline). */
export async function onDeviceStatus(locale) {
  try {
    // skip under automation (headless Chromium has no speech service and the probe can crash it)
    if (SR && typeof SR.available === 'function' && !navigator.webdriver) {
      const r = await SR.available({ langs: [locale], processLocally: true })
      return r // 'available' | 'downloadable' | 'downloading' | 'unavailable'
    }
  } catch { /* older browser */ }
  return 'unavailable'
}

/**
 * Start listening. Returns { stop() }.
 * callbacks: onStart(mode), onInterim(text), onResult(text), onError(code), onEnd()
 */
export function startListening(lang, cb) {
  const locale = LOCALES[lang] || 'en-IN'
  let stopped = false
  let rec = null
  let recorder = null

  const finish = () => { if (!stopped) { stopped = true; cb.onEnd && cb.onEnd() } }

  const serverFallback = async () => {
    if (typeof MediaRecorder === 'undefined' || !navigator.mediaDevices) { cb.onError && cb.onError('unsupported'); return finish() }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const chunks = []
      recorder = new MediaRecorder(stream, { mimeType: 'audio/webm;codecs=opus' })
      recorder.ondataavailable = (e) => chunks.push(e.data)
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop())
        try {
          const fd = new FormData()
          fd.append('audio', new Blob(chunks, { type: 'audio/webm' }), 'speech.webm')
          fd.append('lang', locale)
          const res = await fetch('/api/transcribe', { method: 'POST', body: fd })
          const data = await res.json()
          if (data.transcript) cb.onResult && cb.onResult(data.transcript)
          else cb.onError && cb.onError(res.ok ? 'no-speech' : 'server-stt-unavailable')
        } catch { cb.onError && cb.onError('network') }
        finish()
      }
      cb.onStart && cb.onStart('server')
      recorder.start()
      setTimeout(() => recorder && recorder.state === 'recording' && recorder.stop(), 6000)
    } catch { cb.onError && cb.onError('not-allowed'); finish() }
  }

  const browser = async (local) => {
    rec = new SR()
    rec.lang = locale
    rec.interimResults = true
    rec.maxAlternatives = 1
    rec.continuous = false
    if (local) rec.processLocally = true
    let got = false
    rec.onstart = () => cb.onStart && cb.onStart(local ? 'on-device' : 'online')
    rec.onresult = (e) => {
      let text = ''
      for (let i = e.resultIndex; i < e.results.length; i++) text += e.results[i][0].transcript
      if (e.results[e.results.length - 1].isFinal) { got = true; cb.onResult && cb.onResult(text.trim()) }
      else cb.onInterim && cb.onInterim(text)
    }
    rec.onerror = (e) => {
      // on-device failed (no pack / unsupported language) -> retry online, then server
      if (local && (e.error === 'language-not-supported' || e.error === 'service-not-allowed')) { rec = null; return browser(false) }
      if (!local && (e.error === 'language-not-supported' || e.error === 'network')) { rec = null; return serverFallback() }
      if (e.error !== 'aborted' && e.error !== 'no-speech') cb.onError && cb.onError(e.error)
      else if (e.error === 'no-speech') cb.onError && cb.onError('no-speech')
    }
    rec.onend = () => { if (!got && !stopped && rec) { /* silence */ } if (rec) finish() }
    try { rec.start() } catch { cb.onError && cb.onError('busy'); finish() }
  }

  ;(async () => {
    if (!SR) return serverFallback()
    const status = await onDeviceStatus(locale)
    if (status === 'available') return browser(true)
    return browser(false)
  })()

  return {
    stop() {
      stopped = true
      try { rec && rec.stop() } catch { /* */ }
      try { recorder && recorder.state === 'recording' && recorder.stop() } catch { /* */ }
      cb.onEnd && cb.onEnd()
    },
  }
}

/* ------------------------------------------------------------------ speaking */

const FEMALE = /female|woman|zira|heera|neerja|swara|kalpana|sapna|pallavi|shruti|lekha|veena|samantha|priya|aditi|tessa|karen|google (?:uk english female|us english)/i
const MALE = /\bmale\b|\bman\b|ravi|prabhat|madhur|hemant|valluvar|mohan|gagan|david|mark|rishi|daniel|google uk english male/i

export function pickVoice(lang, gender) {
  if (typeof speechSynthesis === 'undefined') return null
  const voices = speechSynthesis.getVoices()
  const inLang = voices.filter((v) => v.lang.toLowerCase().startsWith(lang))
  if (!inLang.length) return null
  const want = gender === 'male' ? MALE : FEMALE
  const other = gender === 'male' ? FEMALE : MALE
  return inLang.find((v) => want.test(v.name)) || inLang.find((v) => !other.test(v.name)) || inLang[0]
}

const TONES = { calm: { rate: 0.88, pitch: 0.9 }, normal: { rate: 1, pitch: 1 }, bright: { rate: 1.08, pitch: 1.12 } }
let currentAudio = null

let seqToken = 0                       // bumping it cancels a running speakSequence()

export function stopSpeaking() {
  seqToken++
  try { currentAudio && currentAudio.pause() } catch { /* */ }
  currentAudio = null
  try { typeof speechSynthesis !== 'undefined' && speechSynthesis.cancel() } catch { /* */ }
}

/** Split long text into sentence chunks (browsers cut off long utterances). */
const chunk = (text, max = 220) => {
  const parts = text.replace(/\s+/g, ' ').split(/(?<=[.!?।])\s+/)
  const out = []
  let cur = ''
  parts.forEach((p) => { if ((cur + ' ' + p).length > max && cur) { out.push(cur); cur = p } else cur = (cur ? cur + ' ' : '') + p })
  if (cur) out.push(cur)
  return out
}

/**
 * Speak `text`. Resolves with { engine: 'server'|'browser'|'none', voiceMissing?: boolean }.
 * `onEnd` fires when speech finishes (or is stopped).
 */
export async function speak(text, { lang = 'en', gender = 'female', tone = 'normal', onEnd } = {}) {
  stopSpeaking()
  if (!text) return { engine: 'none' }

  // 1) server neural voice
  if (typeof navigator === 'undefined' || navigator.onLine !== false) {
    try {
      const ctl = new AbortController()
      const timer = setTimeout(() => ctl.abort(), 15000)
      const res = await fetch('/tts', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl.signal,
        body: JSON.stringify({ text, lang, gender, tone }),
      })
      clearTimeout(timer)
      if (res.ok) {
        const url = URL.createObjectURL(await res.blob())
        const audio = new Audio(url)
        currentAudio = audio
        audio.onended = () => { URL.revokeObjectURL(url); onEnd && onEnd() }
        audio.onerror = () => { onEnd && onEnd() }
        await audio.play()
        return { engine: 'server' }
      }
    } catch { /* fall through to the browser voice */ }
  }

  // 2) browser speechSynthesis (offline capable)
  if (typeof speechSynthesis === 'undefined') { onEnd && onEnd(); return { engine: 'none' } }
  if (!speechSynthesis.getVoices().length) await new Promise((r) => { speechSynthesis.onvoiceschanged = r; setTimeout(r, 600) })
  const voice = pickVoice(lang, gender)
  const t = TONES[tone] || TONES.normal
  const pieces = chunk(text)
  pieces.forEach((p, i) => {
    const u = new SpeechSynthesisUtterance(p)
    u.lang = LOCALES[lang] || 'en-IN'
    if (voice) u.voice = voice
    u.rate = t.rate
    // male voices get a slightly lower pitch when the OS has no true male voice
    u.pitch = Math.max(0.1, t.pitch * (gender === 'male' && voice && !MALE.test(voice.name) ? 0.8 : 1))
    if (i === pieces.length - 1) { u.onend = () => onEnd && onEnd(); u.onerror = () => onEnd && onEnd() }
    speechSynthesis.speak(u)
  })
  return { engine: 'browser', voiceMissing: !voice }
}


/* ------------------------------------------------------------ whole-page reading */

/** Split text into pieces the TTS engines handle reliably (sentence aware, max ~`max` characters). */
export function splitForSpeech(text, max = 300) {
  const clean = (text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return []
  const sentences = clean.split(/(?<=[.!?\u0964\u0965;:])\s+/)
  const out = []
  let cur = ''
  const push = (piece) => {
    if (!piece) return
    if ((cur + ' ' + piece).trim().length > max && cur) { out.push(cur); cur = piece } else cur = (cur ? cur + ' ' : '') + piece
  }
  sentences.forEach((sen) => {
    if (sen.length <= max) return push(sen)
    // very long sentence: break at commas, then at spaces
    sen.split(/(?<=,)\s+/).forEach((seg) => {
      if (seg.length <= max) return push(seg)
      let rest = seg
      while (rest.length > max) {
        let cut = rest.lastIndexOf(' ', max)
        if (cut < max / 2) cut = max
        push(rest.slice(0, cut).trim()); rest = rest.slice(cut).trim()
      }
      push(rest)
    })
  })
  if (cur) out.push(cur)
  return out
}

/**
 * Read a list of pieces [{ text }] one after the other, without gaps:
 * the next two pieces are fetched from the server while the current one plays.
 * Falls back to the browser's own voice for any piece the server cannot voice.
 * Options: lang, gender, tone, onPiece(index), onEnd(). Cancel with stopSpeaking().
 */
export function speakSequence(pieces, { lang = 'en', gender = 'female', tone = 'normal', onPiece, onEnd } = {}) {
  stopSpeaking()
  const token = seqToken
  const alive = () => token === seqToken
  let serverOk = typeof navigator === 'undefined' || navigator.onLine !== false
  let fails = 0
  const cache = new Map()

  const fetchAudio = async (text) => {
    const ctl = new AbortController()
    const timer = setTimeout(() => ctl.abort(), 30000)
    try {
      const res = await fetch('/tts', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl.signal,
        body: JSON.stringify({ text, lang, gender, tone }),
      })
      if (!res.ok) return null
      return URL.createObjectURL(await res.blob())
    } catch { return null } finally { clearTimeout(timer) }
  }
  const get = (i) => {
    if (i >= pieces.length) return null
    if (!cache.has(i)) cache.set(i, fetchAudio(pieces[i].text))
    return cache.get(i)
  }
  const playUrl = (url) => new Promise((resolve) => {
    const a = new Audio(url)
    currentAudio = a
    const done = () => { URL.revokeObjectURL(url); resolve() }
    a.onended = done; a.onerror = done
    a.play().catch(done)
  })
  const playBrowser = async (text) => {
    if (typeof speechSynthesis === 'undefined') return
    if (!speechSynthesis.getVoices().length) await new Promise((r) => { speechSynthesis.onvoiceschanged = r; setTimeout(r, 600) })
    const voice = pickVoice(lang, gender)
    const t = TONES[tone] || TONES.normal
    await new Promise((resolve) => {
      const u = new SpeechSynthesisUtterance(text)
      u.lang = LOCALES[lang] || 'en-IN'
      if (voice) u.voice = voice
      u.rate = t.rate
      u.pitch = Math.max(0.1, t.pitch * (gender === 'male' && voice && !MALE.test(voice.name) ? 0.8 : 1))
      u.onend = resolve; u.onerror = resolve
      speechSynthesis.speak(u)
    })
  }

  ;(async () => {
    for (let i = 0; i < pieces.length; i++) {
      if (!alive()) return
      onPiece && onPiece(i)
      let url = null
      if (serverOk) {
        url = await get(i)
        if (url) fails = 0
        else if (++fails >= 2) serverOk = false
      }
      if (!alive()) { if (url) URL.revokeObjectURL(url); return }
      if (serverOk) { get(i + 1); get(i + 2) }                      // prefetch
      if (url) await playUrl(url)
      else await playBrowser(pieces[i].text)
    }
    cache.forEach((p) => p.then((u) => u && URL.revokeObjectURL(u)).catch(() => {}))
    if (alive()) { currentAudio = null; onEnd && onEnd() }
  })()

  return { stop: stopSpeaking }
}
