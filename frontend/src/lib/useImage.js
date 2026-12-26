import { useEffect, useState } from 'react'

/**
 * Looks for a user-supplied picture in the top-level `images/` folder
 * (served at /images/<name>.<ext>). Tries each extension in turn and returns the first
 * URL that loads, or null so the caller can show its built-in artwork instead.
 */
const EXTS = ['jpg', 'jpeg', 'png', 'webp']
const found = new Map()

export function useFirstImage(base, exts = EXTS) {
  const [url, setUrl] = useState(found.get(base) ?? null)
  useEffect(() => {
    if (found.has(base)) { setUrl(found.get(base)); return }
    let alive = true
    const tryAt = (i) => {
      if (i >= exts.length) { found.set(base, null); return }
      const u = `/images/${base}.${exts[i]}`
      const img = new Image()
      img.onload = () => { found.set(base, u); alive && setUrl(u) }
      img.onerror = () => tryAt(i + 1)
      img.src = u
    }
    tryAt(0)
    return () => { alive = false }
  }, [base]) // eslint-disable-line react-hooks/exhaustive-deps
  return url
}
